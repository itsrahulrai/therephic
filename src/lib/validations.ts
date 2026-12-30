import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  shortDescription: z.string(),
  fullDescription: z.string(),
  icon: z.string(),
  image: z.string().optional(),
  benefits: z.array(z.string()),
  process: z.array(
    z.object({
      step: z.number(),
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
    })
  ),
  faqs: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
  category: z.enum([
    "pain-relief",
    "posture-correction",
    "sports-injury",
    "mobility-restoration",
    "rehabilitation",
  ]),
});

export const teamMemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  specialization: z.array(z.string()),
  qualification: z.string(),
  certifications: z.array(z.string()).optional(),
  experience: z.string(),
  image: z.string().optional(),
  bio: z.string(),
});

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  content: z.string(),
  rating: z.number().min(1).max(5),
  image: z.string().optional(),
  service: z.string().optional(),
});

export const clinicInfoSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  address: z.object({
    street: z.string(),
    area: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string(),
    full: z.string(),
  }),
  phone: z.string(),
  email: z.string().email(),
  hours: z.object({
    weekdays: z.string(),
    saturday: z.string(),
    sunday: z.string(),
    wednesday: z.string().optional(),
  }),
  mapEmbedUrl: z.string().url(),
  social: z.object({
    facebook: z.string().url().optional(),
    instagram: z.string().url().optional(),
    twitter: z.string().url().optional(),
    linkedin: z.string().url().optional(),
  }),
});

export const bookingFormSchema = z.object({
  patientName: z.string().min(2, "Name must be at least 2 characters"),
  patientEmail: z.string().email("Please enter a valid email address"),
  patientPhone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[\d\s\-\+\(\)]{10,}$/, "Please enter a valid phone number"),
  notes: z.string().optional(),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[\d\s\-\+\(\)]{10,}$/, "Please enter a valid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
export type TeamMemberInput = z.infer<typeof teamMemberSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type ClinicInfoInput = z.infer<typeof clinicInfoSchema>;
export type BookingFormInput = z.infer<typeof bookingFormSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;