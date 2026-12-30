"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { staggerItemVariants } from "@/components/motion/StaggerGroup";
import { teamMembers } from "@/lib/data/team";

interface TeamGridProps {
  limit?: number;
}

export default function TeamGrid({ limit }: TeamGridProps) {
  const members = limit ? teamMembers.slice(0, limit) : teamMembers;

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/5 text-primary mb-4">
              Our Specialist
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Meet Our Lead Physiotherapist
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Qualified, certified care focused on lasting recovery
            </p>
          </div>
        </ScrollReveal>

        <StaggerGroup>
          <div
            className={
              members.length === 1
                ? "flex justify-center"
                : "grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            }
          >
            {members.map((member) => (
              <motion.div
                key={member.id}
                variants={staggerItemVariants}
                className={`bg-surface/70 rounded-3xl p-8 ring-1 ring-gray-200/80 shadow-xs text-center ${
                  members.length === 1 ? "max-w-xl w-full" : ""
                }`}
              >
                <div
                  className={`relative mx-auto mb-5 rounded-2xl overflow-hidden bg-white ring-1 ring-gray-200/70 ${
                    members.length === 1 ? "w-48 h-48 sm:w-56 sm:h-56" : "w-44 h-44"
                  }`}
                >
                  {member.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.image}
                      alt={`${member.name} (${member.qualification})`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-bold text-primary/20 text-6xl">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  {member.name}{" "}
                  <span className="block sm:inline text-base sm:text-lg font-semibold text-primary mt-1 sm:mt-0">
                    ({member.qualification})
                  </span>
                </h3>
                <p className="text-sm font-medium text-gray-600 mt-1">
                  {member.role}
                </p>

                {/* Layman Specializations */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {member.specialization.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-primary/8 text-primary ring-1 ring-primary/15"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Certifications & Memberships */}
                {member.certifications && member.certifications.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-gray-200/80 text-left">
                    <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                      <Award className="h-4 w-4 text-primary" />
                      Certifications &amp; Membership
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {member.certifications.map((cert) => (
                        <li
                          key={cert}
                          className="flex items-start gap-2 bg-white rounded-xl px-3 py-2 ring-1 ring-gray-200/70 text-xs font-medium text-gray-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
