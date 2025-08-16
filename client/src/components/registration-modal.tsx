import { useMutation } from "@tanstack/react-query";
import { UserPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertRegistrationSchema } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import type { InsertRegistration } from "@shared/schema";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertRegistration>({
    resolver: zodResolver(insertRegistrationSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      emergencycontact: "",
      address: "",
      university: "",
      course: "",
      year: "",
      studentid: "",
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: InsertRegistration) => {
      return await apiRequest("POST", "/api/registrations", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your registration has been submitted successfully! We'll contact you soon.",
      });
      form.reset();
      setTermsAccepted(false);
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit registration",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRegistration) => {
    if (!termsAccepted) {
      toast({
        title: "Error",
        description: "Please accept the terms and conditions",
        variant: "destructive",
      });
      return;
    }
    registrationMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-screen overflow-y-auto" data-testid="registration-modal">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="text-2xl font-semibold text-elegance-navy">
              Student Registration
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="close-registration-modal">
              <X size={24} />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="registration-form">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="reg-firstname">First Name</Label>
              <Input
                id="reg-firstname"
                {...form.register("firstname")}
                className="mt-1"
                data-testid="reg-input-firstname"
              />
              {form.formState.errors.firstname && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstname.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-lastname">Last Name</Label>
              <Input
                id="reg-lastname"
                {...form.register("lastname")}
                className="mt-1"
                data-testid="reg-input-lastname"
              />
              {form.formState.errors.lastname && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastname.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="reg-email">Email Address</Label>
            <Input
              id="reg-email"
              type="email"
              {...form.register("email")}
              className="mt-1"
              data-testid="reg-input-email"
            />
            {form.formState.errors.email && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="reg-phone">Phone Number</Label>
              <Input
                id="reg-phone"
                type="tel"
                {...form.register("phone")}
                className="mt-1"
                data-testid="reg-input-phone"
              />
              {form.formState.errors.phone && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-emergencycontact">Emergency Contact</Label>
              <Input
                id="reg-emergencycontact"
                type="tel"
                {...form.register("emergencycontact")}
                className="mt-1"
                data-testid="reg-input-emergency"
              />
              {form.formState.errors.emergencycontact && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.emergencycontact.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="reg-address">Home Address</Label>
            <Textarea
              id="reg-address"
              rows={2}
              {...form.register("address")}
              className="mt-1"
              data-testid="reg-input-address"
            />
            {form.formState.errors.address && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.address.message}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="reg-university">University/College</Label>
              <Input
                id="reg-university"
                {...form.register("university")}
                className="mt-1"
                data-testid="reg-input-university"
              />
              {form.formState.errors.university && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.university.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-course">Course/Program</Label>
              <Input
                id="reg-course"
                {...form.register("course")}
                className="mt-1"
                data-testid="reg-input-course"
              />
              {form.formState.errors.course && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.course.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="reg-year">Academic Year</Label>
              <Select onValueChange={(value) => form.setValue("year", value)} data-testid="reg-select-year">
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1st">1st Year</SelectItem>
                  <SelectItem value="2nd">2nd Year</SelectItem>
                  <SelectItem value="3rd">3rd Year</SelectItem>
                  <SelectItem value="4th">4th Year</SelectItem>
                  <SelectItem value="postgrad">Post Graduate</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.year && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.year.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-studentid">Student ID</Label>
              <Input
                id="reg-studentid"
                {...form.register("studentid")}
                className="mt-1"
                data-testid="reg-input-studentid"
              />
              {form.formState.errors.studentid && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.studentid.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              data-testid="reg-checkbox-terms"
            />
            <Label htmlFor="terms" className="text-sm text-elegance-gray">
              I agree to the{" "}
              <button type="button" className="text-elegance-navy hover:underline">
                terms and conditions
              </button>
            </Label>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
            disabled={registrationMutation.isPending || !termsAccepted}
            data-testid="submit-registration"
          >
            <UserPlus className="mr-2" size={16} />
            {registrationMutation.isPending ? "Registering..." : "Complete Registration"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
