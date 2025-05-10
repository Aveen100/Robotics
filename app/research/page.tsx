import { Suspense } from "react"
import { Microscope, Lightbulb, BookOpen, Atom, Brain, Cpu } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"

// Loading component
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <div className="animate-pulse w-12 h-12 rounded-full bg-blue-500/50"></div>
  </div>
)

export default function ResearchPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-24">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <ClientFadeIn>
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Our{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Research
                </span>{" "}
                Initiatives
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                Exploring the frontiers of AI and robotics to develop groundbreaking technologies that will shape the
                future.
              </p>
            </div>
          </ClientFadeIn>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Research{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Areas</span>
            </h2>
          </ClientFadeIn>

          <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="h-10 w-10 text-blue-400" />,
                title: "Neural Networks & Deep Learning",
                description:
                  "Advancing the capabilities of neural networks for more efficient and accurate AI systems.",
              },
              {
                icon: <Cpu className="h-10 w-10 text-blue-400" />,
                title: "Quantum Computing for AI",
                description:
                  "Exploring quantum algorithms to revolutionize machine learning and AI processing capabilities.",
              },
              {
                icon: <Microscope className="h-10 w-10 text-blue-400" />,
                title: "Biomimetic Robotics",
                description:
                  "Developing robots inspired by biological systems for enhanced adaptability and efficiency.",
              },
              {
                icon: <Lightbulb className="h-10 w-10 text-blue-400" />,
                title: "Explainable AI",
                description: "Creating transparent AI systems that can explain their decision-making processes.",
              },
              {
                icon: <BookOpen className="h-10 w-10 text-blue-400" />,
                title: "Human-Robot Interaction",
                description: "Researching intuitive interfaces for seamless collaboration between humans and robots.",
              },
              {
                icon: <Atom className="h-10 w-10 text-blue-400" />,
                title: "Nano-Robotics",
                description: "Pioneering microscopic robotic systems for medical and industrial applications.",
              },
            ].map((area, index) => (
              <ClientStaggerChild key={index}>
                <Card className="border-none h-full bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
                  <CardHeader className="flex flex-col items-center space-y-2 pb-2">
                    <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20">{area.icon}</div>
                    <CardTitle className="text-xl font-bold text-white text-center">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-slate-400">
                    <p>{area.description}</p>
                  </CardContent>
                </Card>
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div>
      </section>

      {/* Publications Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Recent{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Publications
                </span>
              </h2>
            </ClientFadeIn>

            <ClientStaggeredChildren className="space-y-8">
              {[
                {
                  title: "Advancements in Self-Learning Neural Networks for Autonomous Systems",
                  authors: "Dr. Sarah Chen, Michael Rodriguez, et al.",
                  journal: "Journal of Artificial Intelligence Research",
                  year: "2025",
                  abstract:
                    "This paper presents a novel approach to self-learning neural networks that enables autonomous systems to adapt to new environments without human intervention.",
                },
                {
                  title: "Quantum-Enhanced Machine Learning for Real-Time Decision Making",
                  authors: "Aisha Patel, Dr. David Kim, et al.",
                  journal: "Quantum Computing Applications",
                  year: "2024",
                  abstract:
                    "We demonstrate how quantum computing can significantly accelerate machine learning algorithms for real-time decision making in complex environments.",
                },
                {
                  title: "Biomimetic Locomotion in Hexapod Robots: A Comprehensive Study",
                  authors: "Michael Rodriguez, Dr. James Wilson, et al.",
                  journal: "Robotics and Autonomous Systems",
                  year: "2024",
                  abstract:
                    "This study explores how mimicking insect locomotion patterns can improve the efficiency and adaptability of hexapod robots in uneven terrain.",
                },
                {
                  title: "Transparent Decision-Making in Medical AI Systems",
                  authors: "Dr. Sarah Chen, Dr. Emily Johnson, et al.",
                  journal: "AI in Healthcare",
                  year: "2023",
                  abstract:
                    "We present a framework for explainable AI in medical diagnosis systems that provides clear reasoning for its recommendations to healthcare professionals.",
                },
              ].map((publication, index) => (
                <ClientStaggerChild key={index}>
                  <Card className="border-none bg-slate-800/50 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{publication.title}</h3>
                      <p className="text-blue-400 mb-2">{publication.authors}</p>
                      <p className="text-sm text-slate-400 mb-4">
                        {publication.journal} • {publication.year}
                      </p>
                      <p className="text-slate-300">{publication.abstract}</p>
                      <div className="mt-4">
                        <a
                          href="#"
                          className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium flex items-center"
                        >
                          Read full paper
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 ml-1"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </ClientStaggerChild>
              ))}
            </ClientStaggeredChildren>
          </div>
        </section>
      </Suspense>

      {/* Research Labs Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Our{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Research Labs
                </span>
              </h2>
            </ClientFadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  name: "Advanced Neural Systems Lab",
                  location: "San Francisco, CA",
                  focus: "Deep learning, neural networks, and cognitive computing",
                  image: "/placeholder.svg?height=300&width=500",
                },
                {
                  name: "Quantum AI Research Center",
                  location: "Boston, MA",
                  focus: "Quantum computing applications for artificial intelligence",
                  image: "/placeholder.svg?height=300&width=500",
                },
              ].map((lab, index) => (
                <ClientFadeIn key={index} direction={index % 2 === 0 ? "left" : "right"}>
                  <Card className="border-none overflow-hidden bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
                    <div className="aspect-video relative">
                      <img
                        src={lab.image || "/placeholder.svg"}
                        alt={lab.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end">
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-white mb-1">{lab.name}</h3>
                          <p className="text-blue-400 mb-2">{lab.location}</p>
                          <p className="text-slate-300">{lab.focus}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </ClientFadeIn>
              ))}
            </div>
          </div>
        </section>
      </Suspense>

      {/* Collaboration CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto text-center">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Interested in{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Collaborating
              </span>
              ?
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
              We're always looking for research partners, academic institutions, and industry collaborators to push the
              boundaries of AI and robotics.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-medium shadow-lg transition-all duration-300"
            >
              Contact Our Research Team
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </ClientFadeIn>
        </div>
      </section>
    </main>
  )
}
