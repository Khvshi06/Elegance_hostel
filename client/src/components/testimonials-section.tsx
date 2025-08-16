import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertTestimonialSchema } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { Testimonial, InsertTestimonial } from "@shared/schema";

export default function TestimonialsSection() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: testimonials = [], isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const form = useForm<InsertTestimonial>({
    resolver: zodResolver(insertTestimonialSchema),
    defaultValues: {
      name: "",
      course: "",
      content: "",
      rating: "5",
      avatar: "",
    },
  });

  const addTestimonialMutation = useMutation({
    mutationFn: async (data: InsertTestimonial) => {
      return await apiRequest("POST", "/api/testimonials", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      toast({
        title: "Success",
        description: "Testimonial added successfully!",
      });
      form.reset();
      setIsAddModalOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add testimonial",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertTestimonial) => {
    addTestimonialMutation.mutate(data);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-white" data-testid="testimonials-loading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-elegance-navy mb-4" data-testid="testimonials-title">
            What Our Students Say
          </h2>
          <p className="text-xl text-elegance-gray" data-testid="testimonials-description">
            Real experiences from our residents
          </p>
        </div>

        <div className="relative">
          {/* Testimonials Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-full hover:bg-gray-50"
            data-testid="testimonials-prev"
          >
            <ChevronLeft className="text-elegance-navy" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg rounded-full hover:bg-gray-50"
            data-testid="testimonials-next"
          >
            <ChevronRight className="text-elegance-navy" />
          </Button>

          {/* Testimonials Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide"
            data-testid="testimonials-container"
          >
            <div className="flex space-x-6 pb-4" style={{ width: "max-content" }}>
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  className="flex-shrink-0 w-96 bg-slate-50 rounded-xl p-8 shadow-lg"
                  data-testid={`testimonial-${index}`}
                >
                  <div className="text-center">
                    <img 
                      src={testimonial.avatar || `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150`}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                      data-testid={`testimonial-avatar-${index}`}
                    />
                    <h4 className="font-semibold text-elegance-navy mb-2" data-testid={`testimonial-name-${index}`}>
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-elegance-gray mb-4" data-testid={`testimonial-course-${index}`}>
                      {testimonial.course}
                    </p>
                    <div className="flex justify-center mb-4">
                      <div className="flex text-yellow-400" data-testid={`testimonial-rating-${index}`}>
                        {[...Array(parseInt(testimonial.rating))].map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <p className="text-elegance-gray italic" data-testid={`testimonial-content-${index}`}>
                      "{testimonial.content}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Add Testimonial Button */}
          <div className="text-center mt-8">
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
                  data-testid="add-testimonial-button"
                >
                  <Plus className="mr-2" size={16} />
                  Add Testimonial
                </Button>
              </DialogTrigger>
              <DialogContent data-testid="add-testimonial-modal">
                <DialogHeader>
                  <DialogTitle>Add New Testimonial</DialogTitle>
                </DialogHeader>
                
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="testimonial-name">Student Name</Label>
                    <Input
                      id="testimonial-name"
                      {...form.register("name")}
                      placeholder="Enter student name"
                      data-testid="testimonial-name-input"
                    />
                    {form.formState.errors.name && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="testimonial-course">Course/Program</Label>
                    <Input
                      id="testimonial-course"
                      {...form.register("course")}
                      placeholder="e.g., B.Tech (Computer Science)"
                      data-testid="testimonial-course-input"
                    />
                    {form.formState.errors.course && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.course.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="testimonial-content">Testimonial</Label>
                    <Textarea
                      id="testimonial-content"
                      rows={4}
                      {...form.register("content")}
                      placeholder="Enter testimonial content..."
                      data-testid="testimonial-content-input"
                    />
                    {form.formState.errors.content && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.content.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="testimonial-rating">Rating</Label>
                    <Select onValueChange={(value) => form.setValue("rating", value)} defaultValue="5">
                      <SelectTrigger data-testid="testimonial-rating-select">
                        <SelectValue placeholder="Select Rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Stars</SelectItem>
                        <SelectItem value="4">4 Stars</SelectItem>
                        <SelectItem value="3">3 Stars</SelectItem>
                        <SelectItem value="2">2 Stars</SelectItem>
                        <SelectItem value="1">1 Star</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.rating && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.rating.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="testimonial-avatar">Avatar URL (Optional)</Label>
                    <Input
                      id="testimonial-avatar"
                      {...form.register("avatar")}
                      placeholder="https://example.com/avatar.jpg"
                      data-testid="testimonial-avatar-input"
                    />
                    {form.formState.errors.avatar && (
                      <p className="text-red-500 text-sm mt-1">{form.formState.errors.avatar.message}</p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={addTestimonialMutation.isPending}
                    data-testid="submit-testimonial"
                  >
                    {addTestimonialMutation.isPending ? "Adding..." : "Add Testimonial"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
}
