import Image from "next/image";

type LogoProps = {
  className?: string;
  variant?: "full" | "mark";
  tone?: "dark" | "light";
};

export default function Logo({ className = "", variant = "full", tone = "dark" }: LogoProps) {
  const text = tone === "light" ? "text-white" : "text-ink";
  const sub = tone === "light" ? "text-white/65" : "text-muted";

  if (variant === "mark") {
    return (
      <Image
        src="/images/logo/logo.jpg"
        alt="Fábrica do Adesivo CWB"
        width={52}
        height={52}
        className={`rounded-full object-cover ring-2 ring-vinyl ${className}`}
        priority
      />
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/images/logo/logo.jpg"
        alt="Fábrica do Adesivo CWB"
        width={52}
        height={52}
        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-vinyl shadow-[2px_3px_0_rgba(14,14,14,0.85)]"
        priority
      />
      <div className="leading-none">
        <p className={`display text-[15px] uppercase tracking-[0.02em] md:text-[17px] ${text}`}>
          Fábrica do Adesivo
        </p>
        <p className={`mt-1 text-[10px] font-extrabold uppercase tracking-[0.22em] ${sub}`}>
          CWB · Comunicação visual
        </p>
      </div>
    </div>
  );
}
