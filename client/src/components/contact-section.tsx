import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertQuerySchema } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { InsertQuery } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<InsertQuery>({
    resolver: zodResolver(insertQuerySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const queryMutation = useMutation({
    mutationFn: async (data: InsertQuery) => {
      return await apiRequest("POST", "/api/queries", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your message has been sent successfully! We'll get back to you soon.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertQuery) => {
    queryMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Near Dehmi Panchayat, Manipal University Jaipur Link road, Dehmikala, Jaipur, Rajasthan 303007"
    },
    {
      icon: Phone,
      title: "Phone",
      content: ["+91 9829033501", "+91 8905969068"]
    },
    {
      icon: Clock,
      title: "Available",
      content: "24/7 Customer Support"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-elegance-navy mb-4" data-testid="contact-title">
            Contact Us
          </h2>
          <p className="text-xl text-elegance-gray" data-testid="contact-description">
            Get in touch for any queries or information
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-elegance-navy mb-6" data-testid="contact-info-title">
              Get In Touch
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                    <div className="w-12 h-12 bg-elegance-navy bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="text-elegance-navy" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-elegance-navy mb-1" data-testid={`contact-info-title-${index}`}>
                        {info.title}
                      </h4>
                      {Array.isArray(info.content) ? (
                        info.content.map((item, i) => (
                          <p key={i} className="text-elegance-gray" data-testid={`contact-info-content-${index}-${i}`}>
                            {item}
                          </p>
                        ))
                      ) : (
                        <p className="text-elegance-gray" data-testid={`contact-info-content-${index}`}>
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map placeholder */}
            <div className="mt-8 bg-gray-200 rounded-lg h-64 flex items-center justify-center" data-testid="map-placeholder">
              <div className="text-center text-gray-500">
                <MapPin size={48} className="mx-auto mb-2" />
                <p>Interactive Map</p>
                <p className="text-sm">Google Maps integration</p>
              </div>
            </div>
          </div>

          {/* Query Form */}
          <div className="bg-slate-50 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-elegance-navy mb-6" data-testid="query-form-title">
              Send us a Message
            </h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="query-form">
              <div>
                <Label htmlFor="query-name">Full Name</Label>
                <Input
                  id="query-name"
                  {...form.register("name")}
                  className="mt-1"
                  data-testid="input-name"
                />
                {form.formState.errors.name && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="query-email">Email Address</Label>
                <Input
                  id="query-email"
                  type="email"
                  {...form.register("email")}
                  className="mt-1"
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="query-phone">Phone Number</Label>
                <Input
                  id="query-phone"
                  type="tel"
                  {...form.register("phone")}
                  className="mt-1"
                  data-testid="input-phone"
                />
                {form.formState.errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="query-subject">Subject</Label>
                <Input
                  id="query-subject"
                  {...form.register("subject")}
                  className="mt-1"
                  data-testid="input-subject"
                />
                {form.formState.errors.subject && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.subject.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="query-message">Message</Label>
                <Textarea
                  id="query-message"
                  rows={4}
                  {...form.register("message")}
                  className="mt-1"
                  data-testid="input-message"
                />
                {form.formState.errors.message && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.message.message}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
                disabled={queryMutation.isPending}
                data-testid="submit-query"
              >
                <Send className="mr-2" size={16} />
                {queryMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
