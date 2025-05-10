import { Check, CreditCard, Building, Calendar, DollarSign } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ClientFadeIn from "@/components/client/client-fade-in"
import ClientStaggeredChildren from "@/components/client/client-staggered-children"
import ClientStaggerChild from "@/components/client/client-stagger-child"

const financingOptions = [
  {
    title: "Enterprise Subscription",
    description: "Flexible monthly or annual subscription plans with full support and regular updates.",
    price: "Starting at $2,499/month",
    features: [
      "No upfront capital investment",
      "Predictable monthly expenses",
      "Automatic software updates",
      "Premium support package",
      "Hardware replacement guarantee",
    ],
    icon: <CreditCard className="h-10 w-10 text-blue-400" />,
    popular: false,
    color: "from-blue-600 to-blue-400",
  },
  {
    title: "Enterprise Lease",
    description: "Full-service leasing options for hardware and software with maintenance included.",
    price: "Starting at $4,999/month",
    features: [
      "36 or 60-month terms available",
      "Includes installation and training",
      "Comprehensive maintenance plan",
      "Mid-term technology upgrades",
      "End-of-term purchase option",
    ],
    icon: <Building className="h-10 w-10 text-blue-400" />,
    popular: true,
    color: "from-blue-600 to-purple-500",
  },
  {
    title: "Direct Purchase",
    description: "One-time purchase with optional extended support and maintenance packages.",
    price: "Custom Pricing",
    features: [
      "Full ownership of hardware",
      "Customizable support packages",
      "Optional extended warranty",
      "Volume discounts available",
      "Flexible payment terms",
    ],
    icon: <DollarSign className="h-10 w-10 text-blue-400" />,
    popular: false,
    color: "from-blue-500 to-cyan-400",
  },
]

export default async function FinancingOptionsSection() {
  // Simulate data fetching delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <ClientFadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Flexible{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Financing
              </span>{" "}
              Options
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              We offer multiple ways to finance your AI and robotics investment, making cutting-edge technology
              accessible for businesses of all sizes.
            </p>
          </div>
        </ClientFadeIn>

        <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {financingOptions.map((option, index) => (
            <ClientStaggerChild key={index}>
              <div className="h-full">
                <Card
                  className={`h-full border-none relative overflow-hidden ${
                    option.popular ? "shadow-xl" : "shadow-lg"
                  }`}
                >
                  {option.popular && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg">
                        MOST POPULAR
                      </div>
                    </div>
                  )}

                  <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-10`}></div>

                  <CardHeader className="relative z-10">
                    <div className="flex justify-center mb-4">
                      <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/20">{option.icon}</div>
                    </div>
                    <CardTitle className="text-center text-2xl font-bold text-white">{option.title}</CardTitle>
                    <p className="text-center text-slate-300 mt-2">{option.description}</p>
                    <p className="text-center text-blue-400 font-bold mt-4 text-xl">{option.price}</p>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <ul className="space-y-3 mt-6">
                      {option.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="h-5 w-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex justify-center">
                      <Button
                        className={`px-8 py-2 ${
                          option.popular
                            ? "bg-blue-500 hover:bg-blue-600 text-white"
                            : "bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30"
                        }`}
                      >
                        Get Started
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ClientStaggerChild>
          ))}
        </ClientStaggeredChildren>

        <ClientFadeIn delay={0.6}>
          <div className="mt-16 text-center">
            <p className="text-slate-400 mb-4">Need a custom financing solution for your specific requirements?</p>
            <Button className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Calendar className="mr-2 h-4 w-4" /> Schedule a Financial Consultation
            </Button>
          </div>
        </ClientFadeIn>
      </div>
    </section>
  )
}
