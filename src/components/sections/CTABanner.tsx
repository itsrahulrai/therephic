"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Button from "@/components/ui/Button";

interface CTABannerProps {
  variant?: "accent" | "primary";
}

export default function CTABanner({ variant = "accent" }: CTABannerProps) {
  const isAccent = variant === "accent";

  return (
    <section className={`py-20 lg:py-28 ${isAccent ? "bg-accent" : "bg-primary"}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to Start Your Recovery Journey?
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            Take the first step towards a pain-free, active life. 
            Book your consultation today and let us help you heal.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book">
              <Button
                variant="primary"
                size="lg"
                className={`bg-white ${
                  isAccent ? "text-accent hover:bg-gray-100" : "text-primary hover:bg-gray-100"
                } shadow-xl`}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}