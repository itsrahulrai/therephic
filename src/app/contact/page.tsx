"use client";

import { motion } from "framer-motion";
import StaggerGroup, { staggerItemVariants } from "@/components/motion/StaggerGroup";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import ContactForm from "@/components/forms/ContactForm";
import InfoCards, { contactInfoCards } from "@/components/sections/InfoCards";
import MapSection from "@/components/sections/MapSection";

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Contact <span className="text-blue-200">Us</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              We are here to help. Get in touch with us today.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InfoCards items={contactInfoCards} columns={4} />
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <ScrollReveal direction="left">
              <div>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/5 text-primary mb-4">
                  Get in Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Send Us a Message
                </h2>
                <p className="text-gray-600 mb-8">
                  Have a question or want to book an appointment? Fill out the form and we will get back to you.
                </p>
                <StaggerGroup>
                  <ContactForm />
                </StaggerGroup>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:pt-16">
              <div className="space-y-8">
                <MapSection />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}