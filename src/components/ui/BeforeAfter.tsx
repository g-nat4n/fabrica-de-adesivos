"use client";

import Image from "next/image";
import { useState } from "react";

type BeforeAfterProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export default function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel = "Antes",
  afterLabel = "Depois",
}: BeforeAfterProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="sticker relative aspect-[16/10] w-full overflow-hidden bg-ink">
      <Image src={afterSrc} alt={afterLabel} fill className="object-cover" sizes="100vw" />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={beforeSrc} alt={beforeLabel} fill className="object-cover" sizes="100vw" />
      </div>

      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-vinyl"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-vinyl text-xs font-black text-ink shadow-sticker">
          ↔
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="absolute inset-0 z-20 cursor-ew-resize opacity-0"
        aria-label="Comparar antes e depois"
      />

      <span className="absolute left-4 top-4 rounded-sm bg-ink/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 rounded-sm bg-vinyl px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        {afterLabel}
      </span>
    </div>
  );
}
