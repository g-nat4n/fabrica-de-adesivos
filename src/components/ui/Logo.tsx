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
        width={48}
        height={48}
        className={`rounded-full object-cover ring-2 ring-vinyl ${className}`}
        priority
      />
    );
  }

  return (
    <div className={`flex min-w-0 max-w-[70vw] items-center gap-2 sm:gap-3 ${className}`}>
      <Image
        src="/images/logo/logo.jpg"
        alt="Fábrica do Adesivo CWB"
        width={48}
        height={48}
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-vinyl shadow-[2px_3px_0_rgba(14,14,14,0.85)] sm:h-12 sm:w-12"
        priority
      />
      <div className="min-w-0 leading-none">
        <p className={`display truncate text-[13px] uppercase tracking-[0.02em] sm:text-[15px] md:text-[17px] ${text}`}>
          Fábrica do Adesivo
        </p>
        <p className={`mt-1 truncate text-[9px] font-extrabold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em] ${sub}`}>
          CWB · Comunicação visual
        </p>
      </div>
    </div>
  );
}
