"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import { motion } from "framer-motion"
import { FadeIn } from "@/components/ui-animations"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
    // Show success message
    alert("Message sent successfully!")
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <FadeIn direction="left">
        <Card className="border-none shadow-xl bg-slate-800 border border-blue-500/10 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600"></div>
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="border-blue-500/20 bg-slate-900/50 text-white focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">
                    Your Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="border-blue-500/20 bg-slate-900/50 text-white focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-300">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  required
                  className="border-blue-500/20 bg-slate-900/50 text-white focus:border-blue-400 focus:ring-blue-400/20"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows={5}
                  required
                  className="border-blue-500/20 bg-slate-900/50 text-white focus:border-blue-400 focus:ring-blue-400/20"
                />
              </div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 shadow-lg shadow-blue-500/20">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn direction="right" className="text-white space-y-8">
        <div>
          <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
          <p className="text-slate-300 mb-8">
            Have questions or want to discuss a potential collaboration? Reach out to us using any of the methods below.
          </p>
        </div>

        <div className="space-y-6">
          <motion.div className="flex items-start space-x-4" whileHover={{ x: 10, transition: { duration: 0.2 } }}>
            <div className="bg-blue-500/20 p-3 rounded-full border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
              <MapPin className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-lg">Our Location</h4>
              <p className="text-slate-300">123 Innovation Drive, Tech City, CA 94103</p>
            </div>
          </motion.div>

          <motion.div className="flex items-start space-x-4" whileHover={{ x: 10, transition: { duration: 0.2 } }}>
            <div className="bg-blue-500/20 p-3 rounded-full border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
              <Phone className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-lg">Phone Number</h4>
              <p className="text-slate-300">+1 (555) 123-4567</p>
            </div>
          </motion.div>

          <motion.div className="flex items-start space-x-4" whileHover={{ x: 10, transition: { duration: 0.2 } }}>
            <div className="bg-blue-500/20 p-3 rounded-full border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
              <Mail className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-lg">Email Address</h4>
              <p className="text-slate-300">info@airobotics.tech</p>
            </div>
          </motion.div>
        </div>

        <div className="pt-8">
          <h4 className="font-medium text-lg mb-4">Business Hours</h4>
          <div className="space-y-2 text-slate-300">
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
