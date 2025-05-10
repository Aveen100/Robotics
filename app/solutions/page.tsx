import { Suspense } from "react"
import { Shield, Zap, BarChart3, Factory, ShoppingBag, Stethoscope } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"

// Loading component
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <div className="animate-pulse w-12 h-12 rounded-full bg-blue-500/50"></div>
  </div>
)

export default function SolutionsPage() {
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
                  Solutions
                </span>
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                Cutting-edge AI and robotics solutions designed to transform your business and drive innovation.
              </p>
            </div>
          </ClientFadeIn>
        </div>
      </section>

      {/* Industry Solutions Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Industry{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Solutions
              </span>
            </h2>
          </ClientFadeIn>

          <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Factory className="h-10 w-10 text-blue-400" />,
                title: "Manufacturing",
                description:
                  "Intelligent automation systems that optimize production lines, reduce waste, and improve quality control.",
                features: [
                  "Predictive maintenance",
                  "Quality control AI",
                  "Supply chain optimization",
                  "Robotic process automation",
                ],
              },
              {
                icon: <Stethoscope className="h-10 w-10 text-blue-400" />,
                title: "Healthcare",
                description:
                  "AI-powered diagnostic tools and robotic systems that enhance patient care and medical procedures.",
                features: [
                  "Medical imaging analysis",
                  "Patient monitoring systems",
                  "Surgical robotics",
                  "Drug discovery AI",
                ],
              },
              {
                icon: <ShoppingBag className="h-10 w-10 text-blue-400" />,
                title: "Retail",
                description:
                  "Smart retail solutions that personalize customer experiences and optimize inventory management.",
                features: [
                  "Customer behavior analytics",
                  "Inventory optimization",
                  "Automated checkout systems",
                  "Personalized recommendations",
                ],
              },
              {
                icon: <BarChart3 className="h-10 w-10 text-blue-400" />,
                title: "Finance",
                description:
                  "Advanced analytics and AI systems that detect fraud, assess risk, and automate financial processes.",
                features: ["Fraud detection", "Algorithmic trading", "Risk assessment", "Process automation"],
              },
              {
                icon: <Zap className="h-10 w-10 text-blue-400" />,
                title: "Energy",
                description:
                  "Smart grid solutions and predictive maintenance systems that improve efficiency and reduce costs.",
                features: [
                  "Smart grid management",
                  "Energy consumption optimization",
                  "Predictive maintenance",
                  "Renewable energy integration",
                ],
              },
              {
                icon: <Shield className="h-10 w-10 text-blue-400" />,
                title: "Security",
                description:
                  "Intelligent surveillance and threat detection systems that enhance physical and digital security.",
                features: ["Facial recognition", "Anomaly detection", "Cybersecurity AI", "Autonomous security robots"],
              },
            ].map((solution, index) => (
              <ClientStaggerChild key={index}>
                <Card className="border-none h-full bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-500/10">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block mb-4">
                      {solution.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{solution.title}</h3>
                    <p className="text-slate-300 mb-4">{solution.description}</p>
                    <ul className="space-y-2">
                      {solution.features.map((feature, i) => (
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
                          <span className="text-slate-400">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div>
      </section>

      {/* Case Studies Section */}
      <Suspense fallback={<LoadingSection />}>
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
          <div className="container mx-auto">
            <ClientFadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
                Success{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                  Stories
                </span>
              </h2>
            </ClientFadeIn>

            <div className="space-y-16">
              {[
                {
                  title: "Global Manufacturing Company Reduces Downtime by 35%",
                  industry: "Manufacturing",
                  challenge:
                    "A global manufacturing company was experiencing frequent equipment failures leading to costly production downtime.",
                  solution:
                    "We implemented our predictive maintenance AI system that monitors equipment in real-time and predicts potential failures before they occur.",
                  results: [
                    "35% reduction in unplanned downtime",
                    "28% decrease in maintenance costs",
                    "15% increase in overall equipment effectiveness",
                    "ROI achieved within 8 months",
                  ],
                  image: "/placeholder.svg?height=400&width=600",
                },
                {
                  title: "Healthcare Provider Improves Diagnostic Accuracy by 40%",
                  industry: "Healthcare",
                  challenge:
                    "A leading healthcare provider needed to improve the speed and accuracy of medical image analysis for early disease detection.",
                  solution:
                    "We developed a custom AI diagnostic assistant that analyzes medical images and provides preliminary diagnoses to support radiologists.",
                  results: [
                    "40% improvement in diagnostic accuracy",
                    "60% reduction in analysis time",
                    "30% increase in early disease detection",
                    "Improved patient outcomes and satisfaction",
                  ],
                  image: "/placeholder.svg?height=400&width=600",
                },
                {
                  title: "Retail Chain Increases Sales by 22% with AI Personalization",
                  industry: "Retail",
                  challenge:
                    "A national retail chain wanted to enhance customer experiences and increase sales through personalization.",
                  solution:
                    "We implemented our AI-powered customer analytics platform that provides real-time personalized recommendations across all channels.",
                  results: [
                    "22% increase in overall sales",
                    "45% improvement in customer engagement",
                    "38% higher conversion rate",
                    "27% increase in average order value",
                  ],
                  image: "/placeholder.svg?height=400&width=600",
                },
              ].map((caseStudy, index) => (
                <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <ClientFadeIn direction={index % 2 === 0 ? "left" : "right"} className="order-2 lg:order-none">
                    <div className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
                      <div className="bg-blue-500/10 text-blue-400 text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                        {caseStudy.industry}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">{caseStudy.title}</h3>

                      <div className="space-y-4 text-slate-300">
                        <div>
                          <h4 className="text-lg font-medium text-white mb-2">Challenge</h4>
                          <p>{caseStudy.challenge}</p>
                        </div>

                        <div>
                          <h4 className="text-lg font-medium text-white mb-2">Solution</h4>
                          <p>{caseStudy.solution}</p>
                        </div>

                        <div>
                          <h4 className="text-lg font-medium text-white mb-2">Results</h4>
                          <ul className="space-y-2">
                            {caseStudy.results.map((result, i) => (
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
                                <span>{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6">
                        <Button className="bg-blue-500 hover:bg-blue-600">Read Full Case Study</Button>
                      </div>
                    </div>
                  </ClientFadeIn>

                  <ClientFadeIn direction={index % 2 === 0 ? "right" : "left"} className="order-1 lg:order-none">
                    <div className={index % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
                      <div className="rounded-xl overflow-hidden shadow-xl">
                        <img
                          src={caseStudy.image || "/placeholder.svg"}
                          alt={caseStudy.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </ClientFadeIn>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Suspense>

      {/* Consultation CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto text-center">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Ready to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Transform
              </span>{" "}
              Your Business?
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
              Schedule a consultation with our experts to discuss how our AI and robotics solutions can address your
              specific business challenges.
            </p>
            <a
              href="/contact"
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
          </ClientFadeIn>
        </div>
      </section>
    </main>
  )
}
