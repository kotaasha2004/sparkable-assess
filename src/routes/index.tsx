import { createFileRoute } from '@tanstack/react-router'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import CTA from '../components/CTA'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />

      {/* Social Proof / Trusted By */}
      <section className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 underline decoration-primary decoration-4 underline-offset-8">
            Trusted by high-performance teams
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Dummy companies */}
            {['Acme Corp', 'GlobalTech', 'Nebula', 'Velocity', 'Quotient', 'Apex'].map((name, i) => (
              <div key={i} className="flex justify-center items-center h-12 text-xl font-bold text-muted-foreground">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
