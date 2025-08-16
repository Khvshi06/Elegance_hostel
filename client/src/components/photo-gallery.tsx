import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { GalleryImage } from "@shared/schema";

export default function PhotoGallery() {
  const [filter, setFilter] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { data: galleryImages = [], isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  // Filter images based on category
  const filteredImages = galleryImages.filter(image => {
    if (filter === "all") return true;
    return image.category === filter;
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

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setZoomLevel(1);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
    setZoomLevel(1);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
    setZoomLevel(1);
  };

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3));
  };

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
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
    <>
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

          {/* Filter Section */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-elegance-navy" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48" data-testid="gallery-filter">
                  <SelectValue placeholder="Filter photos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Photos</SelectItem>
                  <SelectItem value="room">Rooms</SelectItem>
                  <SelectItem value="gym">Gym</SelectItem>
                  <SelectItem value="play_area">Play Area</SelectItem>
                  <SelectItem value="garden">Garden Space</SelectItem>
                  <SelectItem value="dining">Dining Area</SelectItem>
                  <SelectItem value="common">Common Areas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="relative">
            {/* Gallery Navigation */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white"
              onClick={scrollLeft}
              data-testid="gallery-scroll-left"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white"
              onClick={scrollRight}
              data-testid="gallery-scroll-right"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Gallery Container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
              style={{ scrollSnapType: "x mandatory" }}
              data-testid="gallery-container"
            >
              {filteredImages.map((image, index) => (
                <div 
                  key={image.id} 
                  className="relative flex-none w-80 h-60 cursor-pointer group"
                  style={{ scrollSnapAlign: "start" }}
                  onClick={() => openLightbox(index)}
                  data-testid={`gallery-image-${index}`}
                >
                  <img
                    src={image.filename}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="text-white" size={32} />
                    </div>
                  </div>
                  {image.category && (
                    <div className="absolute top-2 left-2 bg-elegance-navy text-white px-2 py-1 rounded text-xs">
                      {image.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <div className="text-center py-16" data-testid="gallery-empty">
                <p className="text-elegance-gray">No photos available for this category.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-7xl w-full h-[90vh] p-0 bg-black" data-testid="lightbox-modal">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-20 text-white hover:bg-white/20"
              onClick={closeLightbox}
              data-testid="lightbox-close"
            >
              <X size={24} />
            </Button>

            {/* Navigation Controls */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:bg-white/20"
              onClick={prevImage}
              data-testid="lightbox-prev"
            >
              <ChevronLeft size={32} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:bg-white/20"
              onClick={nextImage}
              data-testid="lightbox-next"
            >
              <ChevronRight size={32} />
            </Button>

            {/* Zoom Controls */}
            <div className="absolute top-4 left-4 z-20 flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={zoomOut}
                data-testid="lightbox-zoom-out"
              >
                <ZoomOut size={20} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={zoomIn}
                data-testid="lightbox-zoom-in"
              >
                <ZoomIn size={20} />
              </Button>
              <span className="text-white text-sm py-2 px-3 bg-black/50 rounded">
                {Math.round(zoomLevel * 100)}%
              </span>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 text-white bg-black/50 px-3 py-1 rounded">
              {currentImageIndex + 1} / {filteredImages.length}
            </div>

            {/* Main Image */}
            {filteredImages[currentImageIndex] && (
              <img
                src={filteredImages[currentImageIndex].filename}
                alt={filteredImages[currentImageIndex].alt}
                className="max-w-full max-h-full object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoomLevel})` }}
                data-testid="lightbox-image"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}