import type { ReactNode } from "react";

type StickerProps = {
  children: ReactNode;
  className?: string;
  rotate?: number;
  color?: "vinyl" | "cyan" | "magenta" | "lime" | "white" | "ink";
  float?: boolean;
};

const colors = {
  vinyl: "bg-vinyl text-ink",
  cyan: "bg-cyan text-ink",
  magenta: "bg-magenta text-white",
  lime: "bg-lime text-ink",
  white: "bg-white text-ink",
  ink: "bg-ink text-vinyl",
};

export default function Sticker({
  children,
  className = "",
  rotate = -2,
  color = "vinyl",
  float = false,
}: StickerProps) {
  return (
    <span
      className={`sticker sticker-peel inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] ${colors[color]} ${float ? "anim-float" : ""} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
