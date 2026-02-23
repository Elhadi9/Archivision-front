"use client";

import AnimateIn from "./AnimateIn";

type AnimationVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "fade"
  | "zoom-in"
  | "zoom-out";

interface StaggerChildrenProps {
  children: React.ReactNode[];
  variant?: AnimationVariant;
  staggerDelay?: number;
  baseDelay?: number;
  duration?: number;
  className?: string;
  childClassName?: string;
}

export default function StaggerChildren({
  children,
  variant = "fade-up",
  staggerDelay = 100,
  baseDelay = 0,
  duration = 600,
  className = "",
  childClassName = "",
}: StaggerChildrenProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <AnimateIn
          key={index}
          variant={variant}
          delay={baseDelay + index * staggerDelay}
          duration={duration}
          className={childClassName}
        >
          {child}
        </AnimateIn>
      ))}
    </div>
  );
}
