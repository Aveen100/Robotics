import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import AnimatedNavbar from "@/components/animated-navbar"
import { Suspense } from "react"
import Loading from "./loading"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AIRobotics - Advanced AI & Robotics Solutions",
  description: "Cutting-edge AI and robotics solutions for businesses and industries",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-900 text-slate-50 antialiased`}>
        <AnimatedNavbar />
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </body>
    </html>
  )
}
