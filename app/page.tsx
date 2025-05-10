import { Suspense } from "react"
import HeroSection from "@/components/sections/hero-section"
import TechnologiesSection from "@/components/sections/technologies-section"

// Static loading component
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <div className="w-12 h-12 rounded-full bg-blue-500/50"></div>
  </div>
)

// Server Component
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero Section with Stats */}
      <HeroSection />

      {/* Why Choose Us Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <WhyChooseUsSection />
      </Suspense>

      {/* Key Features & Benefits Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <KeyFeaturesBenefitsSection />
      </Suspense>

      {/* Technologies Section */}
      <TechnologiesSection />

      {/* Financing Options Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <FinancingOptionsSection />
      </Suspense>

      {/* Products Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <ProductsSection />
      </Suspense>

      {/* Team Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <TeamSection />
      </Suspense>

      {/* Contact Section */}
      <Suspense fallback={<LoadingSection />}>
        {/* @ts-expect-error Async Server Component */}
        <ContactSection />
      </Suspense>
    </main>
  )
}

// Import these sections at the bottom to avoid hoisting issues
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import KeyFeaturesBenefitsSection from "@/components/sections/key-features-benefits-section"
import FinancingOptionsSection from "@/components/sections/financing-options-section"
import ProductsSection from "@/components/sections/products-section"
import TeamSection from "@/components/sections/team-section"
import ContactSection from "@/components/sections/contact-section"
