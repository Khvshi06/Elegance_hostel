import { useMutation } from "@tanstack/react-query";
import { UserPlus, X, Upload, File } from "lucide-react";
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
  const [files, setFiles] = useState<{
    studentPhoto: File | null;
    aadharFront: File | null;
    aadharBack: File | null;
    parentAadhar: File | null;
    universityId: File | null;
  }>({
    studentPhoto: null,
    aadharFront: null,
    aadharBack: null,
    parentAadhar: null,
    universityId: null,
  });
  
  const { toast } = useToast();

  const form = useForm<InsertRegistration>({
    resolver: zodResolver(insertRegistrationSchema),
    defaultValues: {
      studentName: "",
      mobileNumber: "",
      permanentAddress: "",
      correspondenceAddress: "",
      fatherName: "",
      fatherMobile: "",
      fatherEmail: "",
      motherName: "",
      motherMobile: "",
      motherEmail: "",
      roomNumber: "",
      university: "",
      course: "",
      year: "",
      studentid: "",
      studentPhoto: "",
      aadharFront: "",
      aadharBack: "",
      parentAadhar: "",
      universityId: "",
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch("/api/registrations", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        throw new Error("Registration failed");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your registration has been submitted successfully! We'll contact you soon.",
      });
      form.reset();
      setTermsAccepted(false);
      setFiles({
        studentPhoto: null,
        aadharFront: null,
        aadharBack: null,
        parentAadhar: null,
        universityId: null,
      });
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

  const handleFileChange = (fileType: keyof typeof files, file: File | null) => {
    setFiles(prev => ({ ...prev, [fileType]: file }));
  };

  const onSubmit = (data: InsertRegistration) => {
    if (!termsAccepted) {
      toast({
        title: "Error",
        description: "Please accept the terms and conditions",
        variant: "destructive",
      });
      return;
    }

    // Check required files
    if (!files.studentPhoto || !files.aadharFront || !files.aadharBack || !files.parentAadhar || !files.universityId) {
      toast({
        title: "Error",
        description: "Please upload all required documents",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    
    // Add form data
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    
    // Add files
    Object.entries(files).forEach(([key, file]) => {
      if (file) formData.append(key, file);
    });

    registrationMutation.mutate(formData);
  };

  const FileUploadField = ({ 
    label, 
    fileType, 
    required = false 
  }: { 
    label: string; 
    fileType: keyof typeof files; 
    required?: boolean;
  }) => (
    <div>
      <Label htmlFor={fileType} className="flex items-center gap-2">
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      <div className="mt-1 flex items-center gap-2">
        <Input
          id={fileType}
          type="file"
          accept="image/*,.pdf"
          onChange={(e) => handleFileChange(fileType, e.target.files?.[0] || null)}
          className="hidden"
          data-testid={`file-${fileType}`}
        />
        <Label
          htmlFor={fileType}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
        >
          <Upload size={16} />
          Choose File
        </Label>
        {files[fileType] && (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <File size={16} />
            {files[fileType]?.name}
          </div>
        )}
      </div>
      <p className="text-xs text-gray-500 mt-1">Upload 1 supported file. Max 10 MB.</p>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="registration-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Student Registration
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-elegance-navy">Student Information</h3>
              
              <div>
                <Label htmlFor="studentName">Name of Student *</Label>
                <Input
                  id="studentName"
                  {...form.register("studentName")}
                  placeholder="Enter full name"
                  data-testid="input-student-name"
                />
                {form.formState.errors.studentName && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.studentName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="mobileNumber">Mobile Number *</Label>
                <Input
                  id="mobileNumber"
                  {...form.register("mobileNumber")}
                  placeholder="Enter mobile number"
                  data-testid="input-mobile"
                />
                {form.formState.errors.mobileNumber && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.mobileNumber.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="permanentAddress">Permanent Address *</Label>
                <Textarea
                  id="permanentAddress"
                  {...form.register("permanentAddress")}
                  placeholder="Enter permanent address"
                  rows={3}
                  data-testid="input-permanent-address"
                />
                {form.formState.errors.permanentAddress && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.permanentAddress.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="correspondenceAddress">Correspondence Address (If different)</Label>
                <Textarea
                  id="correspondenceAddress"
                  {...form.register("correspondenceAddress")}
                  placeholder="Enter correspondence address if different"
                  rows={3}
                  data-testid="input-correspondence-address"
                />
              </div>
            </div>

            {/* Parent Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-elegance-navy">Parent Information</h3>
              
              <div>
                <Label htmlFor="fatherName">Father's Name *</Label>
                <Input
                  id="fatherName"
                  {...form.register("fatherName")}
                  placeholder="Enter father's name"
                  data-testid="input-father-name"
                />
                {form.formState.errors.fatherName && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.fatherName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="fatherMobile">Father's Mobile *</Label>
                <Input
                  id="fatherMobile"
                  {...form.register("fatherMobile")}
                  placeholder="Enter father's mobile"
                  data-testid="input-father-mobile"
                />
                {form.formState.errors.fatherMobile && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.fatherMobile.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="fatherEmail">Father's Email ID *</Label>
                <Input
                  id="fatherEmail"
                  type="email"
                  {...form.register("fatherEmail")}
                  placeholder="Enter father's email"
                  data-testid="input-father-email"
                />
                {form.formState.errors.fatherEmail && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.fatherEmail.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="motherName">Mother's Name *</Label>
                <Input
                  id="motherName"
                  {...form.register("motherName")}
                  placeholder="Enter mother's name"
                  data-testid="input-mother-name"
                />
                {form.formState.errors.motherName && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.motherName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="motherMobile">Mother's Mobile *</Label>
                <Input
                  id="motherMobile"
                  {...form.register("motherMobile")}
                  placeholder="Enter mother's mobile"
                  data-testid="input-mother-mobile"
                />
                {form.formState.errors.motherMobile && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.motherMobile.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="motherEmail">Mother's Email ID *</Label>
                <Input
                  id="motherEmail"
                  type="email"
                  {...form.register("motherEmail")}
                  placeholder="Enter mother's email"
                  data-testid="input-mother-email"
                />
                {form.formState.errors.motherEmail && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.motherEmail.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Academic & Room Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-elegance-navy">Academic Information</h3>
              
              <div>
                <Label htmlFor="university">University/College *</Label>
                <Select onValueChange={(value) => form.setValue("university", value)} defaultValue="">
                  <SelectTrigger data-testid="select-university">
                    <SelectValue placeholder="Select University" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manipal-university-jaipur">Manipal University Jaipur</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.university && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.university.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="course">Course/Program *</Label>
                <Input
                  id="course"
                  {...form.register("course")}
                  placeholder="e.g., B.Tech Computer Science"
                  data-testid="input-course"
                />
                {form.formState.errors.course && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.course.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="year">Year of Study *</Label>
                <Select onValueChange={(value) => form.setValue("year", value)} defaultValue="">
                  <SelectTrigger data-testid="select-year">
                    <SelectValue placeholder="Select Year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1st">1st Year</SelectItem>
                    <SelectItem value="2nd">2nd Year</SelectItem>
                    <SelectItem value="3rd">3rd Year</SelectItem>
                    <SelectItem value="4th">4th Year</SelectItem>
                    <SelectItem value="postgraduate">Postgraduate</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.year && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.year.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="studentid">Student ID (Optional)</Label>
                <Input
                  id="studentid"
                  {...form.register("studentid")}
                  placeholder="Enter student ID"
                  data-testid="input-student-id"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-elegance-navy">Room Information</h3>
              
              <div>
                <Label htmlFor="roomNumber">Room Number *</Label>
                <Input
                  id="roomNumber"
                  {...form.register("roomNumber")}
                  placeholder="Enter preferred room number"
                  data-testid="input-room-number"
                />
                {form.formState.errors.roomNumber && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.roomNumber.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Document Uploads */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-elegance-navy">Document Uploads</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileUploadField label="Student's Photo" fileType="studentPhoto" required />
              <FileUploadField label="Student Aadhar Card-Front Page" fileType="aadharFront" required />
              <FileUploadField label="Student Aadhar Card-Back Page" fileType="aadharBack" required />
              <FileUploadField label="Parent Aadhar Card" fileType="parentAadhar" required />
              <FileUploadField label="University ID card/Admission Letter" fileType="universityId" required />
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={termsAccepted}
              onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
              data-testid="checkbox-terms"
            />
            <Label htmlFor="terms" className="text-sm">
              I accept the terms and conditions and privacy policy *
            </Label>
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={registrationMutation.isPending}
            data-testid="submit-registration"
          >
            {registrationMutation.isPending ? "Submitting..." : "Submit Registration"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}