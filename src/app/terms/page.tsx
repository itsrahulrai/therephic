import { Metadata } from "next";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { Fragment } from "react";
import { FileText, Shield, Clock, Calendar, CheckCircle, AlertTriangle, Mail, Phone, Gavel, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | THEREPHIC Physiotherapy Centre",
  description: "Terms and conditions for using THEREPHIC Physiotherapy Centre services and website.",
};

type SectionIconName =
  | "FileText"
  | "Shield"
  | "Clock"
  | "Calendar"
  | "CheckCircle"
  | "AlertTriangle"
  | "Mail"
  | "Phone"
  | "Gavel"
  | "User";

function getIcon(iconName: SectionIconName) {
  switch (iconName) {
    case "FileText":
      return FileText;
    case "Shield":
      return Shield;
    case "Clock":
      return Clock;
    case "Calendar":
      return Calendar;
    case "CheckCircle":
      return CheckCircle;
    case "AlertTriangle":
      return AlertTriangle;
    case "Mail":
      return Mail;
    case "Phone":
      return Phone;
    case "Gavel":
      return Gavel;
    case "User":
      return User;
    default:
      return FileText;
  }
}

const sections = [
  {
    title: "1. Acceptance of Terms",
    icon: "FileText" as SectionIconName,
    content: [
      "By accessing and using the services of THEREPHIC Physiotherapy Centre (\"we\", \"us\", \"our\") — whether through our website, mobile application, or in-person at our clinic — you agree to be bound by these Terms of Service (\"Terms\"). If you do not agree with any part of these Terms, please do not use our services.",
    ],
  },
  {
    title: "2. Services Provided",
    icon: "Shield" as SectionIconName,
    content: [
      "THEREPHIC provides professional physiotherapy services including but not limited to:",
      "• Pain relief and management therapy",
      "• Posture correction and ergonomic assessment",
      "• Sports injury rehabilitation",
      "• Stroke and neurological rehabilitation",
      "• Post-surgical and post-fracture rehabilitation",
      "• Cupping therapy, dry needling, and manual therapy",
      "• Mobility restoration and geriatric care",
      "Services are provided by licensed physiotherapists. Specific treatment plans are determined after clinical assessment.",
    ],
  },
  {
    title: "3. Appointments & Booking",
    icon: "Calendar" as SectionIconName,
    content: [
      "• Appointments can be booked online, by phone, or in person.",
      "• We require at least 24 hours' notice for cancellations or rescheduling.",
      "• Late cancellations (<24 hours) or no-shows may incur a fee of ₹500.",
      "• We reserve the right to reschedule appointments due to clinician availability or emergencies.",
      "• Appointment confirmation via email/SMS is not a guarantee — final confirmation is subject to clinician availability.",
    ],
  },
  {
    title: "4. Patient Responsibilities",
    icon: "User" as SectionIconName,
    content: [
      "As a patient, you agree to:",
      "• Provide accurate and complete medical history and information",
      "• Follow the treatment plan prescribed by your physiotherapist",
      "• Inform us of any changes in your health condition or medications",
      "• Attend scheduled appointments on time",
      "• Respect our staff, other patients, and clinic property",
      "• Pay for services rendered in a timely manner",
    ],
  },
  {
    title: "5. Fees & Payment",
    icon: "Clock" as SectionIconName,
    content: [
      "• Fees for services are as displayed on our website or communicated at the time of booking.",
      "• Payment is due at the time of service unless prior arrangements are made.",
      "• We accept cash, UPI, credit/debit cards, and insurance (where applicable).",
      "• Insurance claims are processed as a courtesy; you are ultimately responsible for any unpaid balances.",
      "• Fees are subject to change with prior notice.",
    ],
  },
  {
    title: "6. Health & Safety",
    icon: "AlertTriangle" as SectionIconName,
    content: [
      "• You must disclose any contagious conditions, recent surgeries, or medical implants before treatment.",
      "• Treatment may involve physical contact, exercise, and manual therapy techniques.",
      "• Some treatments may cause temporary soreness or discomfort — this is normal and usually resolves within 24–48 hours.",
      "• If you experience unusual pain or adverse reactions, inform your therapist immediately.",
      "• We reserve the right to refuse or discontinue treatment if it poses a safety risk.",
    ],
  },
  {
    title: "7. Medical Records & Confidentiality",
    icon: "FileText" as SectionIconName,
    content: [
      "• Your medical records are confidential and protected under applicable privacy laws.",
      "• Records are retained as required by law (typically 7–10 years).",
      "• You may request access to your records in writing.",
      "• Information may be shared with other healthcare providers involved in your care with your consent.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    icon: "Gavel" as SectionIconName,
    content: [
      "• THEREPHIC and its staff exercise reasonable care and skill in providing services.",
      "• Physiotherapy outcomes vary by individual; we do not guarantee specific results.",
      "• We are not liable for pre-existing conditions, failure to follow medical advice, or outcomes beyond our control.",
      "• Our total liability shall not exceed the fees paid for the relevant service.",
      "• This limitation does not apply to liability arising from negligence causing death or personal injury.",
    ],
  },
  {
    title: "9. Intellectual Property",
    icon: "Shield" as SectionIconName,
    content: [
      "All content on our website (text, images, logos, designs, videos) is the property of THEREPHIC Physiotherapy Centre or used with permission. You may not reproduce, distribute, or create derivative works without written permission.",
    ],
  },
  {
    title: "10. Termination",
    icon: "CheckCircle" as SectionIconName,
    content: [
      "We may terminate or suspend your access to our services immediately, without prior notice, for breach of these Terms, including but not limited to:",
      "• Abusive or threatening behavior towards staff or patients",
      "• Non-payment of fees",
      "• Providing false medical information",
      "• Violation of clinic policies",
    ],
  },
  {
    title: "11. Governing Law & Dispute Resolution",
    icon: "Gavel" as SectionIconName,
    content: [
      "These Terms are governed by the laws of India. Any disputes arising from these Terms or our services shall be resolved through:",
      "• Good-faith negotiation between the parties",
      "• If unresolved, mediation in Delhi",
      "• If mediation fails, binding arbitration in Delhi under the Arbitration and Conciliation Act, 1996",
      "• Courts in Delhi shall have exclusive jurisdiction",
    ],
  },
  {
    title: "12. Changes to Terms",
    icon: "FileText" as SectionIconName,
    content: [
      "We may modify these Terms at any time. Updated Terms will be posted on this page with a revised effective date. Continued use of our services after changes constitutes acceptance of the new Terms.",
    ],
  },
  {
    title: "13. Contact Information",
    icon: "Mail" as SectionIconName,
    content: [
      "For questions about these Terms, contact us at:",
      "• Email: info@therephic.com",
      "• Phone: +91 9870350011",
      "• Address: H-40, Ground Floor, Gali No. 05, Main Market, Shakarpur, Delhi – 110092",
    ],
  },
];

export default function TermsPage() {
  return (
    <PageTransition>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Terms of <span className="text-blue-200">Service</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Terms and conditions for using THEREPHIC Physiotherapy Centre services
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