"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export default function ClientStaggerChild({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 5 }, // Reduced offset
      }}
      transition={{ duration: 0.2 }} // Reduced duration
      className={className}
    >
      {children}
    </motion.div>
  )
}
