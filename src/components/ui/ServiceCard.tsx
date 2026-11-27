"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  images?: readonly string[];
  index: number;
  frameClass: string;
};

export default function ServiceCard({
  title,
  description,
  image,
  images,
  index,
  frameClass,
}: ServiceCardProps) {
  const gallery = useMemo(() => {
    const list = images && images.length > 0 ? [...images] : [image];
    return list;
  }, [image, images]);

  const [active, setActive] = useState(0);
  const hasCarousel = gallery.length > 1;

  useEffect(() => {
    if (!hasCarousel) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % gallery.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [gallery.length, hasCarousel]);

  return (
    <article
      className={`group relative min-h-[380px] overflow-hidden border-[5px] bg-ink transition duration-500 hover:-translate-y-2 hover:shadow-sticker-hover ${frameClass}`}
      style={{ transform: `rotate(${index % 2 === 0 ? -0.6 : 0.6}deg)` }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-out"
          style={{
            width: `${gallery.length * 100}%`,
            transform: `translateX(-${(active * 100) / gallery.length}%)`,
          }}
        >
          {gallery.map((src, photoIndex) => (
            <div
              key={`${src}-${photoIndex}`}
              className="relative h-full shrink-0"
              style={{ width: `${100 / gallery.length}%` }}
            >
              <Image
                src={src}
                alt={`${title} — foto ${photoIndex + 1}`}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
                priority={index < 2 && photoIndex === 0}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent transition group-hover:from-ink/95" />

      <div className="absolute left-4 top-4">
        <span className="inline-block bg-ink px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-vinyl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {hasCarousel ? (
        <div className="absolute right-4 top-4 flex min-w-[72px] flex-col items-end gap-1.5">
          <span className="bg-ink/70 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
            {String(active + 1).padStart(2, "0")}/{String(gallery.length).padStart(2, "0")}
          </span>
          <div className="h-[3px] w-16 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-vinyl transition-all duration-700 ease-out"
              style={{ width: `${((active + 1) / gallery.length) * 100}%` }}
            />
          </div>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition duration-500 group-hover:translate-y-0">
        <h3 className="display text-3xl text-white">{title}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{description}</p>
      </div>
    </article>
  );
}
