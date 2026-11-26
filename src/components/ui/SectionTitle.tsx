import type { ReactNode } from "react";
import Sticker from "./Sticker";

type SectionTitleProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  stickerColor?: "vinyl" | "cyan" | "magenta" | "lime" | "white" | "ink";
  light?: boolean;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  stickerColor = "vinyl",
  light = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-12 md:mb-16 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow ? (
        <div className={`mb-5 ${align === "center" ? "flex justify-center" : ""}`}>
          <Sticker color={stickerColor} rotate={align === "center" ? -1 : -3}>
            {eyebrow}
          </Sticker>
        </div>
      ) : null}
      <h2 className={`display text-[clamp(2rem,5vw,3.75rem)] ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed md:text-lg ${
            light ? "text-white/70" : "text-muted"
          } ${align === "center" ? "mx-auto max-w-2xl" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
