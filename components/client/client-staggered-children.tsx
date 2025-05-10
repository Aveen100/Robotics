"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export default function ClientStaggeredChildren({
  children,
  staggerDelay = 0.03, // Reduced delay
  className = "",
}: {
  children: ReactNode
  staggerDelay?: number
  className?: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }} // Increased margin to trigger earlier
      variants={{
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.05, // Minimal delay before starting
          },
        },
        hidden: {
          opacity: 0,
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
