"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";

interface InfoCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
  action?: { label: string; href: string };
}

interface InfoCardsProps {
  items: InfoCard[];
  columns?: 2 | 3 | 4;
}

export default function InfoCards({ items, columns = 4 }: InfoCardsProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  };

  return (
    <div className={`grid sm:grid-cols-2 ${gridCols[columns]} gap-6`}>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <ScrollReveal key={item.title} delay={index * 0.1}>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {item.content}
              </p>
              {item.action && (
                <a
                  href={item.action.href}
                  className="inline-flex items-center text-sm text-primary font-medium mt-3 hover:text-primary-light transition-colors"
                >
                  {item.action.label}
                </a>
              )}
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}

export const contactInfoCards: InfoCard[] = [
  {
    icon: MapPin,
    title: "Our Address",
    content: "H-40, Ground Floor, Gali No. 05, Main Market, Shakarpur, Delhi - 110092",
    action: {
      label: "Get Directions",
      href: "https://www.google.com/maps/place/Therephic/@28.6301087,77.2808388,17z",
    },
  },
{
    icon: Phone,
    title: "Phone",
    content: "+91 9870350011",
    action: { label: "Call Now", href: "tel:+919870350011" },
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@therephic.com",
    action: { label: "Send Email", href: "mailto:info@therephic.com" },
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Mon–Sun: 8:00 AM - 8:00 PM\nWednesday: Closed",
  },
];