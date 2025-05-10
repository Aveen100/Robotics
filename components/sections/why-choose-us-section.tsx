import { Shield, Award, Zap, Users, Clock, Lightbulb } from "lucide-react"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"
import ClientWhyChooseUsCard from "@/components/client/client-why-choose-us-card"

const reasons = [
  {
    icon: <Shield className="h-10 w-10 text-blue-400" />,
    title: "Industry-Leading Security",
    description:
      "Our AI systems are built with enterprise-grade security protocols, ensuring your data and operations remain protected.",
  },
  {
    icon: <Award className="h-10 w-10 text-blue-400" />,
    title: "Award-Winning Technology",
    description:
      "Recognized globally for our innovative approach to AI and robotics, with multiple industry awards and patents.",
  },
  {
    icon: <Zap className="h-10 w-10 text-blue-400" />,
    title: "Unmatched Performance",
    description:
      "Our solutions deliver superior performance with 99.9% uptime and processing speeds that outperform competitors by 3x.",
  },
  {
    icon: <Users className="h-10 w-10 text-blue-400" />,
    title: "Expert Team",
    description:
      "A team of PhDs and industry veterans with decades of combined experience in AI, robotics, and enterprise solutions.",
  },
  {
    icon: <Clock className="h-10 w-10 text-blue-400" />,
    title: "24/7 Support",
    description:
      "Round-the-clock technical support and maintenance to ensure your systems are always operating at peak efficiency.",
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-blue-400" />,
    title: "Continuous Innovation",
    description:
      "We reinvest 30% of revenue into R&D, ensuring our clients always have access to cutting-edge technology.",
  },
]

export default async function WhyChooseUsSection() {
  // Simulate data fetching delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <ClientFadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Why{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Choose Us
              </span>
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              We combine cutting-edge technology with industry expertise to deliver AI and robotics solutions that
              transform businesses and drive innovation.
            </p>
          </div>
        </ClientFadeIn>

        <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <ClientStaggerChild key={index}>
              <ClientWhyChooseUsCard icon={reason.icon} title={reason.title} description={reason.description} />
            </ClientStaggerChild>
          ))}
        </ClientStaggeredChildren>

        <ClientFadeIn delay={0.4}>
          <div className="mt-16 text-center">
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-medium shadow-lg transition-all duration-300"
            >
              Schedule a Consultation
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </ClientFadeIn>
      </div>
    </section>
  )
}
