import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { enquirySchema } from "@/lib/validation";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal = ({ isOpen, onClose }: EnquiryModalProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    school: "",
    phoneNumber: "",
    requestingPhoneCall: false,
    isFirstTimeSchool: false,
    selectedProgrammes: [] as string[],
    potentialDates: "",
    yearLevelStudents: "",
    additionalNotes: ""
  });

  const programmes = [
    "Comprehensive (3 presentations across 2 years)",
    "Standard (2 presentations across 1 year)", 
    "Foundations (1 presentation)",
    "Unsure"
  ];

  const handleProgrammeToggle = (programme: string) => {
    setFormData(prev => ({
      ...prev,
      selectedProgrammes: prev.selectedProgrammes.includes(programme)
        ? prev.selectedProgrammes.filter(p => p !== programme)
        : [...prev.selectedProgrammes, programme]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setValidationErrors({});
    
    try {
      // Validate form data with zod
      const validationResult = enquirySchema.safeParse({
        name: formData.name.trim(),
        email: formData.email.trim(),
        school: formData.school.trim(),
        programmes: formData.selectedProgrammes,
        preferredDates: formData.potentialDates.trim() || undefined,
        numberOfStudents: formData.yearLevelStudents.trim() || undefined,
        additionalNotes: formData.additionalNotes.trim() || undefined,
        requestPhoneCall: formData.requestingPhoneCall,
        isFirstTimeSchool: formData.isFirstTimeSchool,
      });
      
      if (!validationResult.success) {
        const errors: Record<string, string> = {};
        validationResult.error.errors.forEach((error) => {
          if (error.path.length > 0) {
            errors[error.path[0] as string] = error.message;
          }
        });
        setValidationErrors(errors);
        toast({
          title: "Please check your form",
          description: "Some fields need to be corrected before submitting.",
          variant: "destructive",
        });
        return;
      }
      
      // Add timeout and retry logic for school networks
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
      
      const { data: result, error } = await supabase.functions.invoke('send-enquiry-email', {
        body: {
          ...formData,
          submissionTime: new Date().toISOString(),
          userAgent: navigator.userAgent
        }
      });
      
      clearTimeout(timeoutId);

      if (error) {
        throw error;
      }

      if (result?.success) {
        toast({
          title: "Enquiry Submitted Successfully!",
          description: "Thank you for your enquiry. James will be in touch with you shortly.",
        });
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          school: "",
          phoneNumber: "",
          requestingPhoneCall: false,
          isFirstTimeSchool: false,
          selectedProgrammes: [],
          potentialDates: "",
          yearLevelStudents: "",
          additionalNotes: ""
        });
        setValidationErrors({});
        
        onClose();
      } else {
        throw new Error(result?.error || 'Failed to submit enquiry');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your enquiry. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold text-blue-800 mb-2">
                Enquiry Form
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Please fill in the fields below and we'll get back to you within 48 hours.
              </DialogDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
              Name *
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full"
              required
              aria-invalid={!!validationErrors.name}
              aria-describedby={validationErrors.name ? "name-error" : undefined}
            />
            {validationErrors.name && (
              <p id="name-error" className="text-sm text-destructive mt-1">
                {validationErrors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
              Email address *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full"
              required
              aria-invalid={!!validationErrors.email}
              aria-describedby={validationErrors.email ? "email-error" : undefined}
            />
            {validationErrors.email && (
              <p id="email-error" className="text-sm text-destructive mt-1">
                {validationErrors.email}
              </p>
            )}
          </div>

          {/* School Field */}
          <div className="space-y-2">
            <Label htmlFor="school" className="text-sm font-semibold text-gray-700">
              School *
            </Label>
            <Input
              id="school"
              type="text"
              value={formData.school}
              onChange={(e) => setFormData(prev => ({ ...prev, school: e.target.value }))}
              className="w-full"
              required
              aria-invalid={!!validationErrors.school}
              aria-describedby={validationErrors.school ? "school-error" : undefined}
            />
            {validationErrors.school && (
              <p id="school-error" className="text-sm text-destructive mt-1">
                {validationErrors.school}
              </p>
            )}
          </div>

          {/* First Time School Checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="firstTime"
              checked={formData.isFirstTimeSchool}
              onCheckedChange={(checked) => 
                setFormData(prev => ({ ...prev, isFirstTimeSchool: checked as boolean }))
              }
            />
            <Label htmlFor="firstTime" className="text-sm font-semibold text-gray-700">
              This is a first time school (eligible for introductory discount)
            </Label>
          </div>

          {/* Phone Number Field with Checkbox */}
          <div className="space-y-2">
            <Label htmlFor="phoneNumber" className="text-sm font-semibold text-gray-700">
              Phone number
            </Label>
            <div className="flex items-center space-x-4">
              <Input
                id="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                className="flex-1"
              />
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="requestingPhoneCall"
                  checked={formData.requestingPhoneCall}
                  onCheckedChange={(checked) => 
                    setFormData(prev => ({ ...prev, requestingPhoneCall: checked as boolean }))
                  }
                />
                <Label htmlFor="requestingPhoneCall" className="text-sm text-gray-700">
                  Requesting a phone call
                </Label>
              </div>
            </div>
          </div>


          {/* Programs Interested In */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-gray-700">
              Programmes interested in
            </Label>
            <div className="space-y-2" aria-invalid={!!validationErrors.programmes}>
              {programmes.map((programme) => (
                <div key={programme} className="flex items-center space-x-2">
                  <Checkbox
                    id={programme}
                    checked={formData.selectedProgrammes.includes(programme)}
                    onCheckedChange={() => handleProgrammeToggle(programme)}
                  />
                  <Label htmlFor={programme} className="text-sm text-gray-700 cursor-pointer">
                    {programme}
                  </Label>
                </div>
              ))}
            </div>
            {validationErrors.programmes && (
              <p className="text-sm text-destructive">
                {validationErrors.programmes}
              </p>
            )}
          </div>

          {/* Potential Dates and Times */}
          <div className="space-y-2">
            <Label htmlFor="potentialDates" className="text-sm font-semibold text-gray-700">
              Potential dates and times (let us know what works best for you)
            </Label>
            <Textarea
              id="potentialDates"
              value={formData.potentialDates}
              onChange={(e) => setFormData(prev => ({ ...prev, potentialDates: e.target.value }))}
              className="w-full min-h-[80px]"
              placeholder="Please share your preferred dates and times..."
            />
          </div>

          {/* Year Level and Estimated Number of Students */}
          <div className="space-y-2">
            <Label htmlFor="yearLevelAndStudents" className="text-sm font-semibold text-gray-700">
              Year level and estimated number of students
            </Label>
            <Textarea
              id="yearLevelStudents"
              value={formData.yearLevelStudents}
              onChange={(e) => setFormData(prev => ({ ...prev, yearLevelStudents: e.target.value }))}
              className="w-full min-h-[80px]"
              placeholder="e.g. Year 9 - 150 students, Year 10 - 120 students..."
            />
          </div>


          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-semibold text-gray-700">
              Additional notes or queries
            </Label>
            <Textarea
              id="notes"
              value={formData.additionalNotes}
              onChange={(e) => setFormData(prev => ({ ...prev, additionalNotes: e.target.value }))}
              className="w-full min-h-[100px]"
              placeholder="Please share any specific requirements, questions, or additional information..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-6">
            <Button
              type="submit"
              variant="hero"
              className="px-8 bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700"
              disabled={!formData.name || !formData.email || !formData.school || isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Enquiry'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};