"use client";
import { useEffect, useRef } from "react";

interface TiltProps {
  children: React.ReactNode;
  className?: string;
  maxDeg?: number;
  zDepth?: number;
}

export default function Tilt({ children, className, maxDeg = 12, zDepth = 12 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform 0.08s ease";
      el.style.transform = `perspective(1000px) rotateY(${x * maxDeg * 2}deg) rotateX(${-y * maxDeg * 2}deg) translateZ(${zDepth}px)`;
    };

    const onLeave = () => {
      el.style.transition = "transform 0.6s cubic-bezier(.23,1,.32,1)";
      el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [maxDeg, zDepth]);

  return (
    <div ref={ref} className={`glass ${className ?? ""}`} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
