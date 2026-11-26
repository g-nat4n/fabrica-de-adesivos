"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale" | "peel";
};

export default function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hidden = {
    up: "translate-y-8 opacity-0",
    left: "max-md:translate-y-8 md:-translate-x-6 opacity-0",
    right: "max-md:translate-y-8 md:translate-x-6 opacity-0",
    scale: "scale-95 opacity-0",
    peel: "-translate-y-6 -rotate-3 scale-95 opacity-0",
  }[direction];

  const shown = {
    up: "translate-y-0 opacity-100",
    left: "translate-x-0 translate-y-0 opacity-100",
    right: "translate-x-0 translate-y-0 opacity-100",
    scale: "scale-100 opacity-100",
    peel: "translate-y-0 rotate-0 scale-100 opacity-100",
  }[direction];

  return (
    <div
      ref={ref}
      className={`max-w-full transition duration-700 ease-out will-change-transform ${
        visible ? shown : hidden
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
