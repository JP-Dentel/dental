"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "scale" | "left" | "right" | "pop";
  mirror?: boolean;
}

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
  mirror = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-revealed");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed");
          if (!mirror) observer.disconnect();
        } else if (mirror && entry.intersectionRatio === 0) {
          el.classList.remove("is-revealed");
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mirror]);

  return (
    <div
      ref={ref}
      style={
        delayMs > 0
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={`jp-reveal jp-reveal--${variant} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
