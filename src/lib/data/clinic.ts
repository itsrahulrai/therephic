import { ClinicInfo } from "@/types";

export const clinicInfo: ClinicInfo = {
  name: "THEREPHIC Physiotherapy Centre",
  tagline: "Healing Lives, Restoring Faith",
  address: {
    street: "H-40, Ground Floor, Gali No. 05",
    area: "Main Market, Shakarpur",
    city: "Delhi",
    state: "Delhi",
    pincode: "110092",
    full: "H-40, Ground Floor, Gali No. 05, Main Market, Shakarpur, Delhi - 110092",
  },
  phone: "+91 9870350011",
  email: "info@therephic.com",
  hours: {
    weekdays: "8:00 AM - 8:00 PM",
    saturday: "8:00 AM - 8:00 PM",
    sunday: "8:00 AM - 8:00 PM",
    wednesday: "Closed",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.988435369721!2d77.2808388!3d28.630108699999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd3acf6bcb23%3A0xfc550149792ae381!2sTherephic!5e0!3m2!1sen!2sin!4v1798607643378!5m2!1sen!2sin",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Therephic/@28.6301087,77.2808388,17z/data=!3m1!4b1!4m6!3m5!1s0x390cfd3acf6bcb23:0xfc550149792ae381!8m2!3d28.6301087!4d77.2808388!16s%2Fg%2F11zg9cwq1t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  social: {
    facebook: "https://facebook.com/therephic",
    instagram: "https://www.instagram.com/therephic.physio?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Book Appointment", href: "/book" },
];

export const valueProps = [
  {
    title: "Expert Care",
    description: "Our team of highly qualified physiotherapists brings years of clinical experience and specialized training.",
    icon: "Star",
  },
  {
    title: "Modern Facility",
    description: "State-of-the-art equipment and modern treatment techniques for optimal recovery outcomes.",
    icon: "Building2",
  },
  {
    title: "Personalized Treatment",
    description: "Every patient receives a customized treatment plan tailored to their specific condition and goals.",
    icon: "HeartHandshake",
  },
];

export const stats = [
  { value: "5000+", label: "Patients Treated" },
  { value: "5+", label: "Years of Experience" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "6", label: "Specialized Services" },
];