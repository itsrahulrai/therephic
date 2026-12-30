"use client";

import { motion } from "framer-motion";
import { Star, Building2, HeartHandshake } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";

const icons = {
  Star: Star,
  Building2: Building2,
  HeartHandshake: HeartHandshake,
};

const items = [
  {
    title: "Expert Care",
    description: "Our team of highly qualified physiotherapists brings years of clinical experience and specialized training to every patient.",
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

export default function ValueProps() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Why Choose <span className="text-primary">THEREPHIC</span>?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We are committed to providing the highest quality physiotherapy care
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}