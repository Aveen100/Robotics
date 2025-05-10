import ClientFadeIn from "@/components/client/client-fade-in"
import { Card } from "@/components/ui/card"

const features = [
  {
    title: "Advanced AI Integration",
    description:
      "Seamlessly integrate our AI systems with your existing infrastructure for immediate productivity gains.",
    benefits: ["30% reduction in operational costs", "50% faster decision-making", "Automated data processing"],
    image: "/placeholder.svg?height=300&width=400",
    color: "from-blue-600 to-purple-600",
  },
  {
    title: "Precision Robotics",
    description: "High-precision robotic systems designed for manufacturing, healthcare, and specialized industries.",
    benefits: ["99.8% accuracy in task execution", "24/7 operational capability", "Adaptive learning algorithms"],
    image: "/placeholder.svg?height=300&width=400",
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Predictive Analytics",
    description: "Forecast trends and identify opportunities with our advanced predictive analytics platform.",
    benefits: ["85% prediction accuracy", "Real-time data visualization", "Custom reporting dashboards"],
    image: "/placeholder.svg?height=300&width=400",
    color: "from-blue-600 to-indigo-600",
  },
]

export default async function KeyFeaturesBenefitsSection() {
  // Simulate data fetching delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
      <div className="container mx-auto">
        <ClientFadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Key{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Features</span>{" "}
              & Benefits
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              Our AI and robotics solutions provide tangible benefits that drive efficiency, innovation, and growth for
              your business.
            </p>
          </div>
        </ClientFadeIn>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
            >
              <ClientFadeIn direction={index % 2 === 0 ? "left" : "right"} className="w-full md:w-1/2">
                <div className="relative">
                  <Card className="overflow-hidden border-none bg-slate-700/50">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end">
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                          <p className="text-slate-300">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </ClientFadeIn>

              <ClientFadeIn direction={index % 2 === 0 ? "right" : "left"} className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-white mb-4">Key Benefits</h3>
                <ul className="space-y-4">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mr-3 mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-blue-400"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-lg text-slate-300">{benefit}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button className="px-6 py-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/20 transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </ClientFadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
