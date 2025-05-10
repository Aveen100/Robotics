import {
  Brain,
  Cpu,
  BotIcon as Robot,
  Sparkles,
  BarChart3,
  Globe,
} from "lucide-react";
import ClientFeatureCard from "@/components/client/client-feature-card";
import ClientFadeIn from "@/components/client/client-fade-in";
import ClientStaggeredChildren from "@/components/client/client-staggered-children";
import ClientStaggerChild from "@/components/client/client-stagger-child";

const technologies = [
  {
    icon: <Brain className="h-10 w-10 text-blue-400" />,
    title: "Artificial Intelligence",
    description:
      "Advanced machine learning algorithms and neural networks that power intelligent decision-making systems.",
  },
  {
    icon: <Robot className="h-10 w-10 text-blue-400" />,
    title: "Robotics Engineering",
    description:
      "Precision-engineered robotic systems designed for manufacturing, healthcare, and exploration.",
  },
  {
    icon: <Cpu className="h-10 w-10 text-blue-400" />,
    title: "Edge Computing",
    description:
      "Distributed computing architecture that brings computation closer to data sources for faster processing.",
  },
  {
    icon: <Sparkles className="h-10 w-10 text-blue-400" />,
    title: "Computer Vision",
    description:
      "Visual perception systems that enable machines to interpret and understand the visual world.",
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-blue-400" />,
    title: "Natural Language Processing",
    description:
      "Technologies that allow computers to understand, interpret, and generate human language.",
  },
  {
    icon: <Globe className="h-10 w-10 text-blue-400" />,
    title: "Autonomous Systems",
    description:
      "Self-governing systems capable of performing complex tasks without human intervention.",
  },
];

export default function TechnologiesSection() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="container mx-auto">
        <ClientFadeIn>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
            Our Core{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
              Technologies
            </span>
          </h2>
        </ClientFadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
          <ClientStaggeredChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 col-span-12 w-full">
            {technologies.map((tech, index) => (
              <ClientStaggerChild key={index}>
                <ClientFeatureCard
                  icon={tech.icon}
                  title={tech.title}
                  description={tech.description}
                />
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div>
      </div>
    </section>
  );
}
