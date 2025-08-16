import { useState, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Plus, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { GalleryImage } from "@shared/schema";

export default function PhotoGallery() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [imageAlt, setImageAlt] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: galleryImages = [], isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/gallery/upload", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Success",
        description: "Photo uploaded successfully!",
      });
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setImageAlt("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to upload photo",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (imageId: string) => {
      await apiRequest("DELETE", `/api/gallery/${imageId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Success",
        description: "Photo deleted successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete photo",
        variant: "destructive",
      });
    },
  });

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  const handlePhotoUpload = () => {
    if (!uploadFile || !imageAlt.trim()) {
      toast({
        title: "Error",
        description: "Please select an image and provide alt text.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("image", uploadFile);
    formData.append("alt", imageAlt);

    uploadMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-slate-100" data-testid="gallery-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>Loading gallery...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 bg-slate-100" data-testid="photo-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-elegance-navy mb-4" data-testid="gallery-title">
            Gallery
          </h2>
          <p className="text-xl text-elegance-gray" data-testid="gallery-description">
            Explore our beautiful facilities
          </p>
        </div>

        <div className="relative">
          {/* Gallery Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-full hover:bg-gray-50"
            data-testid="gallery-prev"
          >
            <ChevronLeft className="text-elegance-navy" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-full hover:bg-gray-50"
            data-testid="gallery-next"
          >
            <ChevronRight className="text-elegance-navy" />
          </Button>

          {/* Gallery Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide"
            data-testid="gallery-container"
          >
            <div className="flex space-x-4 pb-4" style={{ width: "max-content" }}>
              {galleryImages.map((image, index) => (
                <div 
                  key={image.id} 
                  className="flex-shrink-0 w-80 h-60 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer relative group"
                  data-testid={`gallery-image-${index}`}
                >
                  <img 
                    src={image.url} 
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteMutation.mutate(image.id)}
                      data-testid={`delete-image-${image.id}`}
                    >
                      <X size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Add Photo Button */}
          <div className="text-center mt-8">
            <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
                  data-testid="add-photos-button"
                >
                  <Plus className="mr-2" size={16} />
                  Add More Photos
                </Button>
              </DialogTrigger>
              <DialogContent data-testid="upload-photo-modal">
                <DialogHeader>
                  <DialogTitle>Upload Photo</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="photo-file">Photo File</Label>
                    <Input
                      id="photo-file"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                      data-testid="photo-file-input"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="photo-alt">Alt Text / Description</Label>
                    <Input
                      id="photo-alt"
                      value={imageAlt}
                      onChange={(e) => setImageAlt(e.target.value)}
                      placeholder="Describe what's in the photo"
                      data-testid="photo-alt-input"
                    />
                  </div>
                  
                  <Button 
                    onClick={handlePhotoUpload}
                    disabled={uploadMutation.isPending}
                    className="w-full"
                    data-testid="submit-photo-upload"
                  >
                    <Upload className="mr-2" size={16} />
                    {uploadMutation.isPending ? "Uploading..." : "Upload Photo"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
}
