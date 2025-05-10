import ClientContactForm from "@/components/client/client-contact-form"
import ClientFadeIn from "@/components/client/client-fade-in"

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-24">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <ClientFadeIn>
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Get in{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Touch</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                Have questions or want to discuss how our AI and robotics solutions can benefit your business? We'd love
                to hear from you.
              </p>
            </div>
          </ClientFadeIn>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientContactForm />
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Our{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Locations
              </span>
            </h2>
          </ClientFadeIn>

          <div className="bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-blue-500/10">
            <div className="aspect-[16/9] w-full">
              {/* Placeholder for map - in a real application, you would integrate Google Maps or similar */}
              <div className="w-full h-full bg-slate-700 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=600&width=1200&text=Interactive+Map"
                  alt="Office locations map"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                city: "San Francisco",
                address: "123 Innovation Drive, San Francisco, CA 94103, USA",
                phone: "+1 (555) 123-4567",
                email: "sf@airobotics.tech",
              },
              {
                city: "London",
                address: "45 Tech Square, London, EC2A 4BX, UK",
                phone: "+44 20 1234 5678",
                email: "london@airobotics.tech",
              },
              {
                city: "Tokyo",
                address: "8-1 Robotics Center, Shibuya, Tokyo 150-0002, Japan",
                phone: "+81 3 1234 5678",
                email: "tokyo@airobotics.tech",
              },
            ].map((location, index) => (
              <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/10 shadow-lg">
                <h3 className="text-xl font-bold text-white mb-3">{location.city}</h3>
                <div className="space-y-2 text-slate-300">
                  <p>{location.address}</p>
                  <p>{location.phone}</p>
                  <p>{location.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="container mx-auto">
          <ClientFadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white">
              Frequently Asked{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Questions
              </span>
            </h2>
          </ClientFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "What industries do you serve?",
                answer:
                  "We work with clients across multiple industries including manufacturing, healthcare, logistics, finance, and retail. Our AI and robotics solutions are adaptable to various business needs.",
              },
              {
                question: "Do you offer custom solutions?",
                answer:
                  "Yes, we specialize in creating custom AI and robotics solutions tailored to your specific business challenges and objectives. Our team works closely with you to understand your needs and develop the right solution.",
              },
              {
                question: "How long does implementation typically take?",
                answer:
                  "Implementation timelines vary depending on the complexity of the solution and your specific requirements. Simple integrations can be completed in a few weeks, while more complex systems may take several months.",
              },
              {
                question: "What kind of support do you provide?",
                answer:
                  "We offer comprehensive support including 24/7 technical assistance, regular maintenance, software updates, and training for your team. Our support packages can be customized based on your needs.",
              },
              {
                question: "Do you offer demos or trials?",
                answer:
                  "Yes, we offer demonstrations of our products and, in some cases, trial periods for certain solutions. Contact our sales team to arrange a demo or discuss trial options for your business.",
              },
              {
                question: "How do you handle data security?",
                answer:
                  "Data security is a top priority. We implement industry-leading security protocols, encryption, and compliance measures to ensure your data is protected. We're compliant with major regulations including GDPR, HIPAA, and SOC 2.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/10 shadow-lg">
                <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
