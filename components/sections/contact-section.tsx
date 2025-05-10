import ClientContactForm from "@/components/client/client-contact-form"
import ClientFadeIn from "@/components/client/client-fade-in"

export default async function ContactSection() {
  // Simulate data fetching delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  return (
    <section
      id="contact"
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      <div className="container mx-auto">
        <ClientFadeIn>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
            Get in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Touch</span>
          </h2>
        </ClientFadeIn>
        <ClientContactForm />
      </div>
    </section>
  )
}
