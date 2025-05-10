"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function ClientFadeIn({
  children,
  delay = 0,
  direction = null,
  fullWidth = true,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | null;
  fullWidth?: boolean;
  className?: string;
}) {
  // Simplified direction mapping
  const getInitialProps = () => {
    if (!direction) return { opacity: 0 };

    const offset = 15; // Reduced from 20
    switch (direction) {
      case "up":
        return { opacity: 0, y: offset };
      case "down":
        return { opacity: 0, y: -offset };
      case "left":
        return { opacity: 0, x: offset };
      case "right":
        return { opacity: 0, x: -offset };
      default:
        return { opacity: 0 };
    }
  };

  return (
    // initial={getInitialProps()}
    <motion.div
      initial={{ x: 0, y: 0, opacity: 1 }}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }} // Increased margin to trigger earlier
      transition={{ duration: 0.3, delay: delay, ease: "easeOut" }} // Reduced duration
      className={`${fullWidth ? "w-full" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
