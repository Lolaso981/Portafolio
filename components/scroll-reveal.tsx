"use client";

import { useEffect, useRef, useState } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  scale?: number;
  duration?: number;
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  distance = 28,
  scale = 0.98,
  duration = 700,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -4% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} reveal-item ${isVisible ? "reveal-item-visible" : ""}`}
      style={{
        transitionDelay: `${delay}ms`,
        ["--reveal-distance" as string]: `${distance}px`,
        ["--reveal-scale" as string]: String(scale),
        ["--reveal-duration" as string]: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}