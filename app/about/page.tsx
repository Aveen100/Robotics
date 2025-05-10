import { Suspense } from "react"
import { Award, Clock, Globe, TrendingUp, Users, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"

// Loading component
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <div className="animate-pulse w-12 h-12 rounded-full bg-blue-500/50"></div>
  </div>
)

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-24">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <ClientFadeIn>
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                About{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  AIRobotics
                </span>
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                We're a team of visionaries, engineers, and scientists dedicated to pushing the boundaries of what's
                possible with AI and robotics.
              </p>
            </div>
          </ClientFadeIn>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ClientFadeIn direction="left">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                  Our{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                    Story
                  </span>
                </h2>
                <div className="space-y-4 text-slate-300">
                  <p>
                    Founded in 2010 by a group of MIT and Stanford graduates, AIRobotics began with a simple mission: to
                    create intelligent machines that enhance human capabilities rather than replace them.
                  </p>
                  <p>
                    What started as a small research lab in San Francisco has grown into a global leader in AI and
                    robotics solutions, with offices in five countries and partnerships with Fortune 500 companies,
                    research institutions, and government agencies.
                  </p>
                  <p>
                    Throughout our journey, we've remained committed to our founding principles: ethical AI development,
                    human-centered design, and technology that serves humanity's greatest challenges.
                  </p>
                </div>
              </div>
            </ClientFadeIn>

            <ClientFadeIn direction="right">
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="AIRobotics headquarters"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end">
                  <div className="p-6">
                    <p className="text-white font-medium">AIRobotics Headquarters, San Francisco</p>
                  </div>
                </div>
              </div>
            </ClientFadeIn>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Our{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Journey
                </span>
              </h2>
            </ClientFadeIn>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-500/30"></div>

              <ClientStaggeredChildren className="space-y-24">
                {[
                  {
                    year: "2010",
                    title: "Company Founded",
                    description:
                      "AIRobotics was founded by a team of AI researchers and robotics engineers from MIT and Stanford.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                  {
                    year: "2013",
                    title: "First Major Product Launch",
                    description:
                      "Released our first commercial product, an AI-powered industrial automation system that increased manufacturing efficiency by 35%.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                  {
                    year: "2016",
                    title: "International Expansion",
                    description:
                      "Opened offices in Tokyo, London, and Singapore, establishing AIRobotics as a global technology leader.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                  {
                    year: "2019",
                    title: "Research Breakthrough",
                    description:
                      "Our team achieved a breakthrough in neural network efficiency, reducing computational requirements by 60%.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                  {
                    year: "2022",
                    title: "Major Acquisition",
                    description:
                      "Acquired QuantumAI, a leading quantum computing startup, to enhance our AI capabilities.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                  {
                    year: "2025",
                    title: "Today",
                    description:
                      "Continuing to push the boundaries of AI and robotics with over 500 employees worldwide and 200+ patents.",
                    image: "/placeholder.svg?height=300&width=400",
                  },
                ].map((milestone, index) => (
                  <ClientStaggerChild key={index}>
                    <div
                      className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center`}
                    >
                      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
                        <div className="relative">
                          <Card className="overflow-hidden border-none bg-slate-800 shadow-xl">
                            <CardContent className="p-0">
                              <img
                                src={milestone.image || "/placeholder.svg"}
                                alt={milestone.title}
                                className="w-full h-full object-cover"
                              />
                            </CardContent>
                          </Card>
                          <div className="absolute top-0 left-0 bg-blue-500 text-white text-lg font-bold px-4 py-2">
                            {milestone.year}
                          </div>
                        </div>
                      </div>

                      <div className="md:w-1/2 px-6">
                        <h3 className="text-2xl font-bold text-white mb-4">{milestone.title}</h3>
                        <p className="text-slate-300">{milestone.description}</p>
                      </div>
                    </div>
                  </ClientStaggerChild>
                ))}
              </ClientStaggeredChildren>
            </div>
          </div>
        </section>
      </Suspense>

      {/* Values Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Our{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Values</span>
            </h2>
          </ClientFadeIn>

          <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-10 w-10 text-blue-400" />,
                title: "Human-Centered",
                description: "We design technology that enhances human capabilities and improves lives.",
              },
              {
                icon: <Award className="h-10 w-10 text-blue-400" />,
                title: "Excellence",
                description: "We pursue excellence in everything we do, from research to product development.",
              },
              {
                icon: <Globe className="h-10 w-10 text-blue-400" />,
                title: "Global Impact",
                description: "We create solutions that address global challenges and benefit humanity.",
              },
              {
                icon: <TrendingUp className="h-10 w-10 text-blue-400" />,
                title: "Innovation",
                description: "We constantly push boundaries and challenge conventional thinking.",
              },
              {
                icon: <Clock className="h-10 w-10 text-blue-400" />,
                title: "Long-Term Vision",
                description: "We make decisions with the future in mind, not just short-term gains.",
              },
              {
                icon: <Zap className="h-10 w-10 text-blue-400" />,
                title: "Agility",
                description: "We adapt quickly to new challenges and opportunities in a rapidly changing world.",
              },
            ].map((value, index) => (
              <ClientStaggerChild key={index}>
                <Card className="border-none h-full bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">{value.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-slate-400">{value.description}</p>
                  </CardContent>
                </Card>
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div>
      </section>

      {/* Join Us CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto text-center">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Join Our{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Team</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
              We're always looking for talented individuals who share our passion for AI, robotics, and creating
              technology that makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-medium shadow-lg transition-all duration-300"
              >
                View Open Positions
              </a>
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 font-medium transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </ClientFadeIn>
        </div>
      </section>
    </main>
  )
}
