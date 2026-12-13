"use client";
import { useEffect, useRef } from "react";

export default function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const update = () => {
      const H = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${H > 0 ? window.scrollY / H : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full origin-left"
      style={{
        background: "linear-gradient(to right, var(--a), var(--b))",
        transform: "scaleX(0)",
      }}
    />
  );
}
