"use client";

import Link from "next/link";
import { ArrowRight, Activity, Accessibility, Trophy, Heart, Shield, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGroup, { staggerItemVariants } from "@/components/motion/StaggerGroup";
import { motion } from "framer-motion";
import { services } from "@/lib/data/services";

const laymanConditions = [
  "Neck Pain",
  "Back Pain",
  "Paralysis Recovery",
  "Post-Operation Recovery",
  "Knee & Joint Pain",
  "Slip Disc & Sciatica",
  "Frozen Shoulder",
  "Sports Injuries",
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity, Accessibility, Trophy, Heart, Shield,
};

interface FeaturedServicesProps {
  featured?: boolean;
}

export default function ServiceGrid({ featured = false }: FeaturedServicesProps) {
  const displayServices = featured ? services.slice(0, 3) : services;

  return (
    <section className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            {featured && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/5 text-primary mb-4">
                What We Offer
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              {featured ? "Our Services" : "All Services"}
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive physiotherapy solutions tailored to your needs
            </p>
          </div>
        </ScrollReveal>

        {!featured && (
          <ScrollReveal delay={0.05}>
            <div className="mb-12 bg-white rounded-2xl p-6 ring-1 ring-gray-200/80 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary text-center mb-4">
                Specialized In
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {laymanConditions.map((condition) => (
                  <span
                    key={condition}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium bg-surface text-gray-800 ring-1 ring-gray-200/80"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    {condition}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        <StaggerGroup>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayServices.map((service) => {
              const Icon = iconMap[service.icon] || Activity;
              return (
                <Link key={service.id} href={`/services/${service.slug}`}>
                  <motion.div
                    variants={staggerItemVariants}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px -12px rgba(0,51,141,0.15)" }}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col"
                  >
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-5">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center text-primary font-medium text-sm group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </StaggerGroup>

        {featured && (
          <ScrollReveal>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center text-primary font-semibold hover:text-primary-light transition-colors group"
              >
                View All Services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}