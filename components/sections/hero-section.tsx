import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ClientHeroAnimation from "@/components/client/client-hero-animation"
import ClientFadeIn from "@/components/client/client-fade-in"
import StatsSection from "@/components/sections/stats-section"

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <ClientFadeIn direction="left" delay={0.2}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Innovating
              </span>{" "}
              the Future with AI & Robotics
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl">
              We build cutting-edge AI solutions and robotic systems that transform industries and shape tomorrow's
              technology landscape.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-600 shadow-lg">
                Explore Solutions <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-blue-500 hover:bg-blue-500/10">
                Contact Us
              </Button>
            </div>
          </ClientFadeIn>
        </div>

        <div className="flex-1 flex justify-center">
          <ClientFadeIn direction="right" delay={0.4}>
            <ClientHeroAnimation />
          </ClientFadeIn>
        </div>
      </div>

      {/* Stats Section */}
      <StatsSection />
    </section>
  )
}
