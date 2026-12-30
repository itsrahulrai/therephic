"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, CheckCircle, ChevronDown,
  Activity, Accessibility, Trophy, Heart, Shield, Calendar
} from "lucide-react";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CTABanner from "@/components/sections/CTABanner";
import { getServiceBySlug } from "@/lib/data/services";
import { useState } from "react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity, Accessibility, Trophy, Heart, Shield,
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <PageTransition>
        <div className="pt-40 pb-28 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Service Not Found</h1>
          <p className="mt-4 text-gray-600">The service you are looking for does not exist.</p>
          <Link href="/services" className="mt-6 inline-flex items-center text-primary font-semibold hover:text-primary-light">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
          </Link>
        </div>
      </PageTransition>
    );
  }

  const Icon = iconMap[service.icon] || Activity;

  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <Link
              href="/services"
              className="inline-flex items-center text-sm text-blue-200 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {service.title}
                </h1>
                <p className="mt-2 text-lg text-blue-100/80">
                  {service.shortDescription}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-16">
              <ScrollReveal>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {service.fullDescription}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary-light flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Process</h2>
                  <div className="space-y-6">
                    {service.process.map((step) => (
                      <div key={step.step} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                            {step.step}
                          </div>
                          {step.step < service.process.length && (
                            <div className="w-0.5 h-full bg-primary/20 mt-2" />
                          )}
                        </div>
                        <div className="pb-6">
                          <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                          <p className="text-gray-600 mt-1">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq, index) => (
                      <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <Card variant="elevated" padding="lg">
                  <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6">
                    {service.shortDescription}
                  </p>
                  <Link href="/book">
                    <Button variant="accent" fullWidth size="lg">
                      <Calendar className="mr-2 h-5 w-5" />
                      Book Appointment
                    </Button>
                  </Link>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner variant="primary" />
    </PageTransition>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors hover:bg-gray-50"
      >
        <span className="font-medium text-gray-900">{question}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-4 text-gray-600 leading-relaxed">
          {answer}
        </div>
      </motion.div>
    </div>
  );
}