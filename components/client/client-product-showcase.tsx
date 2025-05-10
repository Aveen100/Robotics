"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"

const products = [
  {
    id: 1,
    name: "RoboAssist Pro",
    description: "An advanced robotic assistant for industrial automation with AI-powered decision making.",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Adaptive learning", "Precision control", "Multi-task capability"],
  },
  {
    id: 2,
    name: "NeuralVision X",
    description: "Computer vision system that provides real-time object detection and scene understanding.",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Real-time processing", "99.8% accuracy", "Edge deployment"],
  },
  {
    id: 3,
    name: "AutoNav System",
    description: "Autonomous navigation solution for vehicles and drones with advanced path planning.",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Dynamic obstacle avoidance", "GPS-free navigation", "Energy optimization"],
  },
  {
    id: 4,
    name: "AI Analytics Platform",
    description: "Enterprise-grade analytics platform powered by machine learning for business intelligence.",
    image: "/placeholder.svg?height=300&width=400",
    features: ["Predictive insights", "Natural language queries", "Custom dashboards"],
  },
]

export default function ClientProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextProduct = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % products.length)
  }

  const prevProduct = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  // Simplified variants
  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 500 : -500, // Reduced distance
        opacity: 0,
      }
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 500 : -500, // Reduced distance
        opacity: 0,
      }
    },
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-center">
        <button
          className="absolute left-0 z-10 md:left-8 bg-blue-500/10 p-2 rounded-full border border-blue-500/30"
          onClick={prevProduct}
        >
          <ChevronLeft className="h-6 w-6 text-blue-400" />
        </button>

        <div className="overflow-hidden w-full px-4 h-[500px] md:h-[550px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute w-full px-4"
            >
              <Card className="overflow-hidden border-none shadow-xl bg-slate-800 border border-blue-500/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900 p-6 flex items-center justify-center">
                    <img
                      src={products[activeIndex].image || "/placeholder.svg"}
                      alt={products[activeIndex].name}
                      className="max-h-[300px] object-contain"
                    />
                  </div>
                  <CardContent className="p-6 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-4 text-blue-400">{products[activeIndex].name}</h3>
                    <p className="text-slate-300 mb-6">{products[activeIndex].description}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-white">Key Features:</h4>
                      <ul className="list-disc list-inside text-slate-300">
                        {products[activeIndex].features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6">
                      <Button className="bg-blue-500 hover:bg-blue-600 self-start">Learn More</Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          className="absolute right-0 z-10 md:right-8 bg-blue-500/10 p-2 rounded-full border border-blue-500/30"
          onClick={nextProduct}
        >
          <ChevronRight className="h-6 w-6 text-blue-400" />
        </button>
      </div>

      <div className="flex justify-center mt-6 gap-2">
        {products.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${index === activeIndex ? "bg-blue-500" : "bg-slate-600"}`}
            onClick={() => {
              setDirection(index > activeIndex ? 1 : -1)
              setActiveIndex(index)
            }}
          />
        ))}
      </div>
    </div>
  )
}
