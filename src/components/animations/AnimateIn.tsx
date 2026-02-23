"use client";

import { useEffect, useRef, useState } from "react";

type AnimationVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "fade"
  | "zoom-in"
  | "zoom-out";

interface AnimateInProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  threshold?: number;
}

const variantStyles: Record<AnimationVariant, { from: string; to: string }> = {
  "fade-up": {
    from: "translate-y-8 opacity-0",
    to: "translate-y-0 opacity-100",
  },
  "fade-down": {
    from: "-translate-y-8 opacity-0",
    to: "translate-y-0 opacity-100",
  },
  "fade-left": {
    from: "translate-x-8 opacity-0",
    to: "translate-x-0 opacity-100",
  },
  "fade-right": {
    from: "-translate-x-8 opacity-0",
    to: "translate-x-0 opacity-100",
  },
  fade: {
    from: "opacity-0",
    to: "opacity-100",
  },
  "zoom-in": {
    from: "scale-95 opacity-0",
    to: "scale-100 opacity-100",
  },
  "zoom-out": {
    from: "scale-105 opacity-0",
    to: "scale-100 opacity-100",
  },
};

export default function AnimateIn({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 600,
  className = "",
  once = true,
  threshold = 0.15,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold]);

  const style = variantStyles[variant];

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${isVisible ? style.to : style.from} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
