"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export const FadeIn = ({
  children,
  delay = 0,
  direction = null,
  fullWidth = true,
  className = "",
}: {
  children: ReactNode
  delay?: number
  direction?: "up" | "down" | "left" | "right" | null
  fullWidth?: boolean
  className?: string
}) => {
  // Simplified direction mapping
  const getInitialProps = () => {
    if (!direction) return { opacity: 0 }

    const offset = 20 // Reduced from 40
    switch (direction) {
      case "up":
        return { opacity: 0, y: offset }
      case "down":
        return { opacity: 0, y: -offset }
      case "left":
        return { opacity: 0, x: offset }
      case "right":
        return { opacity: 0, x: -offset }
      default:
        return { opacity: 0 }
    }
  }

  return (
    <motion.div
      initial={getInitialProps()}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }} // Reduced duration
      className={`${fullWidth ? "w-full" : ""} ${className}`}
    >
      {children}
    </motion.div>
  )
}

export const ScaleIn = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  delay?: number
  className?: string
}) => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }} // Less dramatic scale
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }} // Reduced duration
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const NeonText = ({
  children,
  color = "blue",
  className = "",
}: {
  children: ReactNode
  color?: "blue" | "purple" | "pink"
  className?: string
}) => {
  const colorMap = {
    blue: "text-blue-500",
    purple: "text-purple-500",
    pink: "text-pink-500",
  }

  return <span className={`${colorMap[color]} ${className}`}>{children}</span>
}

export const NeonBox = ({
  children,
  color = "blue",
  className = "",
}: {
  children: ReactNode
  color?: "blue" | "purple" | "pink"
  className?: string
}) => {
  const colorMap = {
    blue: "border-blue-500 shadow-glow-blue",
    purple: "border-purple-500 shadow-glow-purple",
    pink: "border-pink-500 shadow-glow-pink",
  }

  return <div className={`border-2 rounded-lg p-4 ${colorMap[color]} ${className}`}>{children}</div>
}

export const NeonButton = ({
  children,
  color = "blue",
  className = "",
  ...props
}: {
  children: ReactNode
  color?: "blue" | "purple" | "pink"
  className?: string
  [key: string]: any
}) => {
  const colorMap = {
    blue: "bg-blue-500/10 text-blue-500 border-blue-500 hover:bg-blue-500/20 shadow-glow-blue",
    purple: "bg-purple-500/10 text-purple-500 border-purple-500 hover:bg-purple-500/20 shadow-glow-purple",
    pink: "bg-pink-500/10 text-pink-500 border-pink-500 hover:bg-pink-500/20 shadow-glow-pink",
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-4 py-2 rounded-md border-2 transition-all ${colorMap[color]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export const AnimatedCounter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  return (
    <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
      {value}
    </motion.span>
  )
}

export const AnimatedGradientText = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  return (
    <span className={`bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 ${className}`}>
      {children}
    </span>
  )
}

export const StaggeredChildren = ({
  children,
  staggerDelay = 0.05, // Reduced delay
  className = "",
}: {
  children: ReactNode
  staggerDelay?: number
  className?: string
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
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

export const StaggerChild = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  return (
    <motion.div
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 10 }, // Reduced offset
      }}
      transition={{ duration: 0.3 }} // Reduced duration
      className={className}
    >
      {children}
    </motion.div>
  )
}
