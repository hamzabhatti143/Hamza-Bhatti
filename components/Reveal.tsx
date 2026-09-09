"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Tiny client wrapper that adds `is-visible` to itself once it scrolls into view.
// The heavy, static section markup stays in server components (no hydration); only
// this small observer hydrates. Child cards use the `.reveal-item` class (see
// globals.css) and stagger via a `--reveal-i` custom property. Reduced-motion users
// get the content shown immediately via CSS, so nothing depends on this running.
export default function Reveal({
  className = "",
  threshold = 0.12,
  children,
}: {
  className?: string;
  threshold?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={`reveal-group${visible ? " is-visible" : ""}${className ? " " + className : ""}`}>
      {children}
    </div>
  );
}
