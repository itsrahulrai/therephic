import ScrollReveal from "@/components/motion/ScrollReveal";
import { clinicInfo } from "@/lib/data/clinic";

export default function MapSection() {
  return (
    <ScrollReveal>
      <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <iframe
          src={clinicInfo.mapEmbedUrl}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="THEREPHIC Physiotherapy Centre Location"
          className="w-full"
        />
      </div>
    </ScrollReveal>
  );
}