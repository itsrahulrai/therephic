export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image?: string;
  benefits: string[];
  process: ProcessStep[];
  faqs: FAQ[];
  category: ServiceCategory;
}

export type ServiceCategory =
  | "pain-relief"
  | "posture-correction"
  | "sports-injury"
  | "mobility-restoration"
  | "rehabilitation";

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  qualification: string;
  certifications?: string[];
  experience: string;
  image?: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
  service?: string;
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    wednesday?: string;
  };
  mapEmbedUrl: string;
  googleReviewsUrl?: string;
  social: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface BookingFormData {
  serviceId: string;
  providerId: string;
  date: Date;
  time: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  notes: string;
}

export interface BookingStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  active: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  fullWidth?: boolean;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "accent" | "success" | "warning";
  size?: "sm" | "md" | "lg";
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "alternate" | "dark";
  padding?: "sm" | "md" | "lg" | "xl";
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href: string }[];
  image?: string;
}

export interface ServiceCardProps {
  service: Service;
  variant?: "default" | "compact" | "featured";
  onClick?: () => void;
}

export interface TeamCardProps {
  member: TeamMember;
  variant?: "default" | "detailed";
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
  variant?: "default" | "minimal";
}