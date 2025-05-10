import ClientProductShowcase from "@/components/client/client-product-showcase"
import ClientFadeIn from "@/components/client/client-fade-in"

export default async function ProductsSection() {
  // Simulate data fetching delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
      <div className="container mx-auto">
        <ClientFadeIn>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Products</span>
          </h2>
        </ClientFadeIn>
        <ClientProductShowcase />
      </div>
    </section>
  )
}
