"use client";

import ScrollReveal from "@/components/motion/ScrollReveal";
import PageTransition from "@/components/motion/PageTransition";
import TeamGrid from "@/components/sections/TeamGrid";
import CTABanner from "@/components/sections/CTABanner";
import { Heart, Target, Shield } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every patient with empathy and understanding, making your comfort our priority.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for the highest standards in physiotherapy care with evidence-based practices.",
  },
  {
    icon: Shield,
    title: "Trust",
    description: "Building lasting relationships through transparent communication and reliable care.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              About <span className="text-blue-200">THEREPHIC</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Our story, our values, and our commitment to your health
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-6">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/5 text-primary">
                  Our Story
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                  Healing Lives, Restoring Faith
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    THEREPHIC Physiotherapy Centre was founded with a simple mission: 
                    to provide exceptional physiotherapy care that transforms lives. 
                    What started as a small clinic in Shakarpur has grown into a 
                    trusted healthcare destination for thousands of patients.
                  </p>
                  <p>
                    Our team of experienced physiotherapists combines advanced clinical 
                    knowledge with genuine compassion. We believe in treating the whole 
                    person, not just the symptoms, and empowering our patients with 
                    the tools they need for lasting recovery.
                  </p>
                  <p>
                    From pain relief to sports rehabilitation, every treatment plan 
                    is tailored to your unique needs, ensuring the best possible 
                    outcomes for your health and well-being.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-surface rounded-3xl p-8 lg:p-12">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Our Core Values
                </h3>
                <div className="space-y-6">
                  {values.map((value) => {
                    const Icon = value.icon;
                    return (
                      <div key={value.title} className="flex gap-4">
                        <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{value.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{value.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <TeamGrid />
      <CTABanner variant="primary" />
    </PageTransition>
  );
}