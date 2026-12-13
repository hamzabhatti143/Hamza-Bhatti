"use client";
import { motion, useReducedMotion } from "framer-motion";
import ScrollBar from "@/components/ui/ScrollBar";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <>
      <ScrollBar />
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ transformOrigin: "top center", perspective: "1200px" }}
      >
        {children}
      </motion.div>
    </>
  );
}
