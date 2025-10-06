import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  
  email: z.string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  
  school: z.string()
    .trim()
    .min(1, { message: "School name is required" })
    .max(200, { message: "School name must be less than 200 characters" }),
  
  programmes: z.array(z.string())
    .min(1, { message: "Please select at least one program" }),
  
  preferredDates: z.string()
    .trim()
    .max(500, { message: "Preferred dates must be less than 500 characters" })
    .optional(),
  
  numberOfStudents: z.string()
    .trim()
    .max(50, { message: "Number of students must be less than 50 characters" })
    .optional(),
  
  additionalNotes: z.string()
    .trim()
    .max(1000, { message: "Additional notes must be less than 1000 characters" })
    .optional(),
  
  requestPhoneCall: z.boolean().optional(),
  isFirstTimeSchool: z.boolean().optional()
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;