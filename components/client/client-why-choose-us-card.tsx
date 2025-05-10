"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface WhyChooseUsCardProps {
  icon: ReactNode
  title: string
  description: string
}

export default function ClientWhyChooseUsCard({ icon, title, description }: WhyChooseUsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }} // Reduced movement
      className="bg-slate-800/50 p-8 rounded-xl border border-blue-500/10 hover:border-blue-500/30 shadow-lg transition-all duration-300"
    >
      <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </motion.div>
  )
}
