import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientProductShowcase from "@/components/client/client-product-showcase"

// Loading component
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <div className="animate-pulse w-12 h-12 rounded-full bg-blue-500/50"></div>
  </div>
)

export default function ProductsPage() {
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
                  Products
                </span>
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                Cutting-edge AI and robotics products designed to transform industries and drive innovation.
              </p>
            </div>
          </ClientFadeIn>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Featured{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Products</span>
            </h2>
          </ClientFadeIn>

          <Suspense fallback={<LoadingSection />}>
            <ClientProductShowcase />
          </Suspense>
        </div>
      </section>

      {/* Product Categories Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Product{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Categories
                </span>
              </h2>
            </ClientFadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Software",
                  description:
                    "Powerful AI software solutions for data analysis, decision-making, and process automation.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#ai-software",
                },
                {
                  title: "Robotics Systems",
                  description:
                    "Advanced robotic systems for manufacturing, logistics, healthcare, and specialized applications.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#robotics-systems",
                },
                {
                  title: "IoT Platforms",
                  description:
                    "Comprehensive IoT platforms that connect devices, collect data, and enable intelligent automation.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#iot-platforms",
                },
                {
                  title: "Computer Vision",
                  description:
                    "Visual perception systems that enable machines to interpret and understand the visual world.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#computer-vision",
                },
                {
                  title: "Natural Language Processing",
                  description:
                    "NLP solutions that allow computers to understand, interpret, and generate human language.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#nlp",
                },
                {
                  title: "Edge Computing",
                  description:
                    "Edge computing solutions that bring AI processing closer to data sources for faster insights.",
                  image: "/placeholder.svg?height=300&width=400",
                  link: "#edge-computing",
                },
              ].map((category, index) => (
                <ClientFadeIn key={index} delay={index * 0.1}>
                  <Card className="border-none overflow-hidden bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10 h-full">
                    <div className="aspect-video relative">
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={category.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end">
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                          <p className="text-slate-300">{category.description}</p>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 flex justify-center">
                      <Button className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        Explore {category.title}
                      </Button>
                    </CardContent>
                  </Card>
                </ClientFadeIn>
              ))}
            </div>
          </div>
        </section>
      </Suspense>

      {/* Product Comparison Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Product{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Comparison
                </span>
              </h2>
            </ClientFadeIn>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-700">
                    <th className="p-4 text-left text-white border-b border-slate-600">Feature</th>
                    <th className="p-4 text-center text-white border-b border-slate-600">Basic</th>
                    <th className="p-4 text-center text-white border-b border-slate-600">Professional</th>
                    <th className="p-4 text-center text-white border-b border-slate-600">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-white">AI Processing Power</td>
                    <td className="p-4 text-center text-slate-300">Standard</td>
                    <td className="p-4 text-center text-slate-300">Enhanced</td>
                    <td className="p-4 text-center text-slate-300">Maximum</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-white">Data Processing Capacity</td>
                    <td className="p-4 text-center text-slate-300">Up to 100GB/day</td>
                    <td className="p-4 text-center text-slate-300">Up to 1TB/day</td>
                    <td className="p-4 text-center text-slate-300">Unlimited</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-white">API Access</td>
                    <td className="p-4 text-center text-slate-300">Limited</td>
                    <td className="p-4 text-center text-slate-300">Full</td>
                    <td className="p-4 text-center text-slate-300">Full + Custom</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-white">Support</td>
                    <td className="p-4 text-center text-slate-300">Email</td>
                    <td className="p-4 text-center text-slate-300">Email + Phone</td>
                    <td className="p-4 text-center text-slate-300">24/7 Dedicated</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-white">Custom Integration</td>
                    <td className="p-4 text-center text-slate-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-red-500 mx-auto"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </td>
                    <td className="p-4 text-center text-slate-300">Limited</td>
                    <td className="p-4 text-center text-slate-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-green-500 mx-auto"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  tier: "Basic",
                  price: "$999",
                  period: "per month",
                  description: "Perfect for small businesses getting started with AI.",
                  features: [
                    "Standard AI processing",
                    "Up to 100GB data processing daily",
                    "Limited API access",
                    "Email support",
                    "Basic analytics dashboard",
                  ],
                  buttonText: "Get Started",
                  popular: false,
                },
                {
                  tier: "Professional",
                  price: "$2,499",
                  period: "per month",
                  description: "Ideal for growing businesses with advanced AI needs.",
                  features: [
                    "Enhanced AI processing",
                    "Up to 1TB data processing daily",
                    "Full API access",
                    "Email + Phone support",
                    "Advanced analytics dashboard",
                    "Limited custom integration",
                  ],
                  buttonText: "Get Professional",
                  popular: true,
                },
                {
                  tier: "Enterprise",
                  price: "Custom",
                  period: "pricing",
                  description: "For large organizations with complex requirements.",
                  features: [
                    "Maximum AI processing power",
                    "Unlimited data processing",
                    "Full API access with custom endpoints",
                    "24/7 dedicated support",
                    "Executive dashboard",
                    "Full custom integration",
                    "Dedicated account manager",
                  ],
                  buttonText: "Contact Sales",
                  popular: false,
                },
              ].map((plan, index) => (
                <ClientFadeIn key={index} delay={index * 0.1}>
                  <Card
                    className={`border-none h-full relative overflow-hidden ${
                      plan.popular ? "shadow-xl" : "shadow-lg"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg">
                          MOST POPULAR
                        </div>
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{plan.tier}</h3>
                      <div className="flex items-baseline mb-4">
                        <span className="text-3xl font-bold text-blue-400">{plan.price}</span>
                        <span className="text-slate-400 ml-1">{plan.period}</span>
                      </div>
                      <p className="text-slate-300 mb-6">{plan.description}</p>
                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-slate-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full ${
                          plan.popular
                            ? "bg-blue-500 hover:bg-blue-600 text-white"
                            : "bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30"
                        }`}
                      >
                        {plan.buttonText}
                      </Button>
                    </CardContent>
                  </Card>
                </ClientFadeIn>
              ))}
            </div>
          </div>
        </section>
      </Suspense>

      {/* Request Demo CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto text-center">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              See Our Products{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                in Action
              </span>
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
              Request a personalized demo to see how our AI and robotics products can transform your business
              operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-medium shadow-lg transition-all duration-300"
              >
                Request a Demo
              </a>
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 font-medium transition-all duration-300"
              >
                Download Brochure
              </a>
            </div>
          </ClientFadeIn>
        </div>
      </section>
    </main>
  )
}
