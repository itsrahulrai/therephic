import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  isScrolled?: boolean;
}

export default function Logo({ className, isScrolled = false }: LogoProps) {
  const textColor = isScrolled ? "#006b7d" : "#ffffff";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src="/logo.png"
        alt="THEREPHIC Physiotherapy Centre"
        className="h-14 lg:h-16 w-14 lg:w-16 rounded-full object-cover"
      />
      <div className="flex flex-col leading-tight font-[var(--font-montserrat)]">
        <span style={{ color: textColor, fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.1, fontStyle: "italic", textTransform: "uppercase" }}>
          THEREPHIC
        </span>
        <span style={{ color: textColor, fontSize: "0.75rem", fontWeight: 500, lineHeight: 1.1 }}>
          Healing Lives, Restoring Faith
        </span>
      </div>
    </div>
  );
}