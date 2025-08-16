import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Video } from "@shared/schema";

export default function VideoShowcase() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const { data: activeVideo } = useQuery<Video | null>({
    queryKey: ["/api/videos/active"],
  });

  const { data: allVideos } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  const handleVideoUpload = async () => {
    if (!uploadFile || !videoTitle.trim()) {
      toast({
        title: "Error",
        description: "Please select a video file and provide a title.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("video", uploadFile);
      formData.append("title", videoTitle);
      formData.append("description", videoDescription);

      await apiRequest("POST", "/api/videos/upload", formData);
      
      toast({
        title: "Success",
        description: "Video uploaded successfully!",
      });
      
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setVideoTitle("");
      setVideoDescription("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to upload video",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSetActiveVideo = async (videoId: string) => {
    try {
      await apiRequest("POST", `/api/videos/${videoId}/activate`, {});
      toast({
        title: "Success",
        description: "Video set as active!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to set active video",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="py-20 bg-slate-100" data-testid="video-showcase">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-elegance-navy mb-4" data-testid="video-title">
            Experience Elegance Hostel
          </h2>
          <p className="text-xl text-elegance-gray" data-testid="video-description">
            Take a virtual tour of our premium facilities
          </p>
        </div>
        
        <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gray-900 flex items-center justify-center" data-testid="video-container">
            {activeVideo ? (
              <div className="relative w-full h-full">
                <video 
                  controls 
                  className="w-full h-full object-cover"
                  data-testid="active-video"
                >
                  <source src={activeVideo.url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : (
              <div className="text-center text-white" data-testid="video-placeholder">
                <Dialog open={isVideoModalOpen} onOpenChange={setIsVideoModalOpen}>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer">
                      <div className="w-20 h-20 bg-elegance-gold rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-yellow-400 transition-colors">
                        <Play className="text-2xl text-elegance-navy" size={32} />
                      </div>
                      <p className="text-lg">No video available - Upload hostel tour video</p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl" data-testid="video-modal">
                    <DialogHeader>
                      <DialogTitle>Manage Videos</DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
                        <DialogTrigger asChild>
                          <Button className="w-full" data-testid="upload-video-button">
                            <Upload className="mr-2" size={16} />
                            Upload New Video
                          </Button>
                        </DialogTrigger>
                        <DialogContent data-testid="upload-modal">
                          <DialogHeader>
                            <DialogTitle>Upload Video</DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="video-file">Video File</Label>
                              <Input
                                id="video-file"
                                type="file"
                                accept="video/*"
                                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                                data-testid="video-file-input"
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="video-title">Title</Label>
                              <Input
                                id="video-title"
                                value={videoTitle}
                                onChange={(e) => setVideoTitle(e.target.value)}
                                placeholder="Enter video title"
                                data-testid="video-title-input"
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="video-desc">Description (Optional)</Label>
                              <Textarea
                                id="video-desc"
                                value={videoDescription}
                                onChange={(e) => setVideoDescription(e.target.value)}
                                placeholder="Enter video description"
                                data-testid="video-description-input"
                              />
                            </div>
                            
                            <Button 
                              onClick={handleVideoUpload}
                              disabled={isUploading}
                              className="w-full"
                              data-testid="submit-video-upload"
                            >
                              {isUploading ? "Uploading..." : "Upload Video"}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      {allVideos && allVideos.length > 0 && (
                        <div>
                          <h3 className="font-semibold mb-4">Available Videos</h3>
                          <div className="space-y-2 max-h-60 overflow-y-auto">
                            {allVideos.map((video) => (
                              <div 
                                key={video.id} 
                                className="flex items-center justify-between p-3 border rounded-lg"
                                data-testid={`video-item-${video.id}`}
                              >
                                <div className="flex-1">
                                  <p className="font-medium">{video.title}</p>
                                  {video.description && (
                                    <p className="text-sm text-gray-600">{video.description}</p>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  {video.active && (
                                    <CheckCircle className="text-green-500" size={16} />
                                  )}
                                  <Button
                                    size="sm"
                                    variant={video.active ? "secondary" : "default"}
                                    onClick={() => handleSetActiveVideo(video.id)}
                                    disabled={video.active}
                                    data-testid={`set-active-${video.id}`}
                                  >
                                    {video.active ? "Active" : "Set Active"}
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
