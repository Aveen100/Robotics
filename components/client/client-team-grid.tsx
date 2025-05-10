"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Twitter } from "lucide-react"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"

const teamMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief AI Officer",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Ph.D. in Machine Learning with 15+ years of experience in developing AI solutions for enterprise applications.",
  },
  {
    name: "Michael Rodriguez",
    role: "Head of Robotics",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Former NASA engineer specializing in autonomous systems and robotic design with multiple patents.",
  },
  {
    name: "Aisha Patel",
    role: "Lead Data Scientist",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Expert in neural networks and deep learning with a background in computational neuroscience.",
  },
  {
    name: "David Kim",
    role: "CTO",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Serial tech entrepreneur with extensive experience in scaling AI startups and product development.",
  },
]

export default function ClientTeamGrid() {
  return (
    <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {teamMembers.map((member, index) => (
        <ClientStaggerChild key={index}>
          <Card className="border-none shadow-lg overflow-hidden bg-slate-800 border border-blue-500/10">
            <div className="aspect-square overflow-hidden bg-slate-900 relative group">
              <img
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="text-white bg-blue-500/20 p-2 rounded-full border border-blue-400/30 hover:bg-blue-500/40 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="text-white bg-blue-500/20 p-2 rounded-full border border-blue-400/30 hover:bg-blue-500/40 transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="text-white bg-blue-500/20 p-2 rounded-full border border-blue-400/30 hover:bg-blue-500/40 transition-colors"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-blue-400 font-medium mb-3">{member.role}</p>
              <p className="text-slate-400 text-sm mb-4">{member.bio}</p>
            </CardContent>
          </Card>
        </ClientStaggerChild>
      ))}
    </ClientStaggeredChildren>
  )
}
