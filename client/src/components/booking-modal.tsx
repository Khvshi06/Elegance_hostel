<Button
  onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLSf2lE0E39qsAqr2jye-BCCMVvRTPFrMNlEQ6KwvcqGG57YoWw/viewform", "_blank")}
>
  Book Now
</Button>






/*import { useMutation } from "@tanstack/react-query";
import { CalendarCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingSchema } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { InsertBooking } from "@shared/schema";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const { toast } = useToast();

  const form = useForm<InsertBooking>({
    resolver: zodResolver(insertBookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      course: "",
      checkin: "",
      duration: "",
      roomtype: "",
      requirements: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: InsertBooking) => {
      return await apiRequest("POST", "/api/bookings", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your booking request has been submitted successfully! We'll contact you soon.",
      });
      form.reset();
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit booking request",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBooking) => {
    bookingMutation.mutate(data);
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-screen overflow-y-auto" data-testid="booking-modal">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="text-2xl font-semibold text-elegance-navy">
              Book Your Room
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="close-booking-modal">
              <X size={24} />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="booking-form">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="booking-name">Full Name</Label>
              <Input
                id="booking-name"
                {...form.register("name")}
                className="mt-1"
                data-testid="booking-input-name"
              />
              {form.formState.errors.name && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="booking-email">Email Address</Label>
              <Input
                id="booking-email"
                type="email"
                {...form.register("email")}
                className="mt-1"
                data-testid="booking-input-email"
              />
              {form.formState.errors.email && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="booking-phone">Phone Number</Label>
              <Input
                id="booking-phone"
                type="tel"
                {...form.register("phone")}
                className="mt-1"
                data-testid="booking-input-phone"
              />
              {form.formState.errors.phone && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="booking-course">Course/Program</Label>
              <Input
                id="booking-course"
                {...form.register("course")}
                className="mt-1"
                data-testid="booking-input-course"
              />
              {form.formState.errors.course && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.course.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="booking-checkin">Check-in Date</Label>
              <Input
                id="booking-checkin"
                type="date"
                min={today}
                {...form.register("checkin")}
                className="mt-1"
                data-testid="booking-input-checkin"
              />
              {form.formState.errors.checkin && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.checkin.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="booking-duration">Duration</Label>
              <Select onValueChange={(value) => form.setValue("duration", value)} data-testid="booking-select-duration">
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-month">1 Month</SelectItem>
                  <SelectItem value="3-months">3 Months</SelectItem>
                  <SelectItem value="6-months">6 Months</SelectItem>
                  <SelectItem value="1-year">1 Year</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.duration && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.duration.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="booking-roomtype">Room Type Preference</Label>
            <Select onValueChange={(value) => form.setValue("roomtype", value)} data-testid="booking-select-roomtype">
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select Room Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single">Single Occupancy</SelectItem>
                <SelectItem value="double">Double Sharing</SelectItem>
                <SelectItem value="triple">Triple Sharing</SelectItem>
                <SelectItem value="quad">Quad Sharing</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.roomtype && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.roomtype.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="booking-requirements">Special Requirements</Label>
            <Textarea
              id="booking-requirements"
              rows={3}
              {...form.register("requirements")}
              placeholder="Any special requests or requirements..."
              className="mt-1"
              data-testid="booking-input-requirements"
            />
            {form.formState.errors.requirements && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.requirements.message}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
            disabled={bookingMutation.isPending}
            data-testid="submit-booking"
          >
            <CalendarCheck className="mr-2" size={16} />
            {bookingMutation.isPending ? "Submitting..." : "Submit Booking Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
*/