import { Metadata } from "next";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { Fragment } from "react";
import { Shield, FileText, Lock, User, Mail, Database, ExternalLink, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | THEREPHIC Physiotherapy Centre",
  description: "Learn how THEREPHIC Physiotherapy Centre collects, uses, and protects your personal information.",
};

type SectionIconName = "Shield" | "FileText" | "Lock" | "User" | "Mail" | "Database" | "ExternalLink" | "Trash2";

function getIcon(iconName: SectionIconName) {
  switch (iconName) {
    case "Shield": return Shield;
    case "FileText": return FileText;
    case "Lock": return Lock;
    case "User": return User;
    case "Mail": return Mail;
    case "Database": return Database;
    case "ExternalLink": return ExternalLink;
    case "Trash2": return Trash2;
    default: return FileText;
  }
}

const sections = [
  {
    title: "1. Information We Collect",
    icon: "User" as SectionIconName,
    content: [
      "We collect information you provide directly to us, including:",
      "• Personal identification information (name, email, phone number, address)",
      "• Medical history and health information relevant to your treatment",
      "• Appointment booking details and preferences",
      "• Communication records (emails, messages, call logs)",
      "• Payment information for billing purposes",
    ],
  },
  {
    title: "2. How We Use Your Information",
    icon: "FileText" as SectionIconName,
    content: [
      "We use the information we collect for the following purposes:",
      "• To provide and manage physiotherapy services",
      "• To schedule, confirm, and remind you of appointments",
      "• To communicate with you about your treatment plan",
      "• To process payments and manage billing",
      "• To comply with legal and regulatory requirements",
      "• To improve our services and patient experience",
      "• To send you relevant health information (with your consent)",
    ],
  },
  {
    title: "3. Information Sharing & Disclosure",
    icon: "Shield" as SectionIconName,
    content: [
      "We do not sell your personal information. We may share your information only in these circumstances:",
      "• With your explicit consent",
      "• With healthcare providers involved in your treatment",
      "• With insurance companies for claims processing (with your authorization)",
      "• When required by law, regulation, or court order",
      "• To protect the safety and rights of patients, staff, or the public",
      "• With trusted service providers who assist in our operations (under strict confidentiality agreements)",
    ],
  },
  {
    title: "4. Data Security",
    icon: "Lock" as SectionIconName,
    content: [
      "We implement appropriate technical and organizational measures to protect your personal information:",
      "• Encryption of sensitive data in transit and at rest",
      "• Secure servers with restricted access",
      "• Regular security assessments and updates",
      "• Staff training on data privacy and confidentiality",
      "• Compliance with applicable healthcare privacy regulations",
      "While we strive to protect your information, no method of transmission over the Internet is 100% secure.",
    ],
  },
  {
    title: "5. Your Rights",
    icon: "Mail" as SectionIconName,
    content: [
      "You have the following rights regarding your personal information:",
      "• Access and obtain a copy of your health records",
      "• Request correction of inaccurate or incomplete information",
      "• Request deletion of your information (subject to legal retention requirements)",
      "• Restrict or object to certain processing activities",
      "• Data portability — receive your data in a structured format",
      "• Withdraw consent for marketing communications at any time",
      "• Lodge a complaint with the relevant data protection authority",
    ],
  },
  {
    title: "6. Data Retention",
    icon: "Database" as SectionIconName,
    content: [
      "We retain your personal information for as long as necessary to:",
      "• Provide ongoing care and treatment",
      "• Comply with legal and regulatory obligations (typically 7–10 years for medical records)",
      "• Resolve disputes and enforce agreements",
      "After the retention period, your information is securely destroyed or anonymized.",
    ],
  },
  {
    title: "7. Cookies & Tracking",
    icon: "ExternalLink" as SectionIconName,
    content: [
      "Our website may use cookies and similar technologies to:",
      "• Ensure the website functions properly (essential cookies)",
      "• Analyze website usage and improve performance (analytics cookies)",
      "• Remember your preferences and settings",
      "You can manage cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.",
    ],
  },
  {
    title: "8. Third-Party Links",
    icon: "ExternalLink" as SectionIconName,
    content: [
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review their privacy policies before providing any personal information.",
    ],
  },
  {
    title: "9. Children's Privacy",
    icon: "User" as SectionIconName,
    content: [
      "Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13 without parental consent. If you believe we have collected such information, please contact us immediately.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    icon: "FileText" as SectionIconName,
    content: [
      "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised effective date. We encourage you to review this policy periodically.",
    ],
  },
  {
    title: "11. Contact Us",
    icon: "Mail" as SectionIconName,
    content: [
      "If you have questions about this Privacy Policy or your data rights, contact us at:",
      "• Email: info@therephic.com",
      "• Phone: +91 9870350011",
      "• Address: H-40, Ground Floor, Gali No. 05, Main Market, Shakarpur, Delhi – 110092",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Privacy <span className="text-blue-200">Policy</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              How we collect, use, and protect your personal health information
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section, index) => (
            <Fragment key={section.title}>
              <ScrollReveal delay={index * 0.1}>
                <div className="mb-12 p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center flex-shrink-0">
                      {(() => {
                        const Icon = getIcon(section.icon);
                        return <Icon className="h-6 w-6 text-primary" />;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h2>
                      <div className="space-y-3 text-gray-600 leading-relaxed">
                        {section.content.map((line, i) => (
                          <p key={i} className={i === 0 ? "font-medium" : "pl-4"}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </Fragment>
          ))}

          <ScrollReveal delay={sections.length * 0.1}>
            <div className="bg-primary/5 rounded-2xl p-6 lg:p-8 text-center border border-primary/20">
              <p className="text-gray-600 mb-2">
                <strong>Effective Date:</strong> July 3, 2026
              </p>
              <p className="text-gray-600">
                <strong>Last Updated:</strong> July 3, 2026
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}