import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function Highlights() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Not a grid - a narrative flow with visual interest
  const highlights = [
    {
      number: '15+',
      label: 'Years Experience',
      description: 'Serving Silicon Valley\'s premium vehicle owners since 2008.',
    },
    {
      number: '500+',
      label: 'Vehicles Serviced',
      description: 'From daily drivers to track-focused supercars.',
    },
    {
      number: '98%',
      label: 'Customer Satisfaction',
      description: 'Rated 5 stars by owners of Tesla, Porsche, BMW, and more.',
    },
    {
      number: '24hr',
      label: 'Response Time',
      description: 'We get back to you within 24 hours, guaranteed.',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Split layout - not centered */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Narrative text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-6">
              Why Silicon Valley Garage
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-8">
              We're not just another garage. We're specialists who understand that your premium vehicle 
              deserves expert care. Our team combines manufacturer certifications with cutting-edge 
              diagnostic technology to deliver results that exceed expectations.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-text-primary)] mb-1">Certified Technicians</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    Manufacturer-certified with continuous training in the latest technologies.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-text-primary)] mb-1">Transparent Pricing</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    Clear, upfront pricing with no hidden fees. You know exactly what you're paying for.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[var(--color-text-primary)] mb-1">Tech-First Approach</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    Advanced diagnostic tools and detailed reporting keep you informed every step of the way.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Stats grid - visual interest */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 bg-[var(--color-bg-secondary)] rounded-2xl border border-[var(--color-border)] card-shadow hover:card-shadow-hover transition-all"
              >
                <div className="text-4xl font-bold text-[var(--color-accent)] mb-2">
                  {highlight.number}
                </div>
                <div className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">
                  {highlight.label}
                </div>
                <div className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  {highlight.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Highlights
