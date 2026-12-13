"use client";
import { useEffect, useRef, useState } from "react";

const ROLES = [
  "Full-stack developer",
  "Agentic AI developer",
  "Next.js and FastAPI engineer",
];

export default function TypedRoles() {
  const [text, setText] = useState("");
  const idx   = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(ROLES[0]);
      return;
    }

    const tick = (op: "type" | "erase") => {
      const role = ROLES[idx.current];
      if (op === "type") {
        setText((prev) => {
          const next = role.slice(0, prev.length + 1);
          timer.current = next === role
            ? setTimeout(() => tick("erase"), 1800)
            : setTimeout(() => tick("type"),  70);
          return next;
        });
      } else {
        setText((prev) => {
          const next = prev.slice(0, prev.length - 1);
          if (next === "") {
            idx.current = (idx.current + 1) % ROLES.length;
            timer.current = setTimeout(() => tick("type"), 300);
          } else {
            timer.current = setTimeout(() => tick("erase"), 40);
          }
          return next;
        });
      }
    };

    timer.current = setTimeout(() => tick("type"), 600);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <p className="font-mono text-lg md:text-xl text-mute">
      {text}
      <span
        aria-hidden="true"
        className="inline-block w-[2px] ml-0.5 align-text-bottom"
        style={{ height: "1.1em", background: "var(--a)", animation: "terminalBlink 1s step-end infinite" }}
      />
    </p>
  );
}
