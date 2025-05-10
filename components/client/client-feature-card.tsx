"use client"

import type { ReactNode } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

export default function ClientFeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="h-full transition-transform duration-300 hover:-translate-y-2">
      <Card className="border-none h-full bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
        <CardHeader className="flex flex-col items-center space-y-2 pb-2">
          <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20">{icon}</div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </CardHeader>
        <CardContent className="text-center text-slate-400">
          <p>{description}</p>
        </CardContent>
      </Card>
    </div>
  )
}
