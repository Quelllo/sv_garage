import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Featured service gets prominence, others are supporting
  const featuredService = {
    title: 'Performance Tuning',
    description: 'Advanced ECU remapping and engine optimization for maximum power and efficiency. Our proprietary tuning process has increased horsepower by an average of 15% while maintaining factory reliability.',
    icon: '⚡',
    highlight: 'Most Popular',
  }

  const services = [
    {
      title: 'Engine Diagnostics',
      description: 'State-of-the-art diagnostic equipment to identify and resolve issues quickly.',
      icon: '🔧',
    },
    {
      title: 'Detailing & Ceramic Coating',
      description: 'Premium paint protection and detailing services to keep your vehicle pristine.',
      icon: '✨',
    },
    {
      title: 'EV & Hybrid Maintenance',
      description: 'Specialized expertise in electric and hybrid vehicle systems and battery care.',
      icon: '🔋',
    },
    {
      title: 'Routine Servicing & MOT Prep',
      description: 'Comprehensive maintenance and preparation to ensure your vehicle passes with ease.',
      icon: '🛠️',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Asymmetric header - left aligned, not centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-4">
            Our Services
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            From routine maintenance to performance optimization, we offer comprehensive care for your premium vehicle.
          </p>
        </motion.div>

        {/* Featured service - large, prominent */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="p-10 bg-gradient-to-br from-[var(--color-accent)]/10 to-white rounded-3xl border-2 border-[var(--color-accent)]/20 card-shadow">
            <div className="flex items-start gap-6">
              <div className="text-6xl">{featuredService.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-[var(--color-accent)] text-white text-xs font-semibold rounded-full">
                    {featuredService.highlight}
                  </span>
                  <h3 className="text-3xl font-semibold text-[var(--color-text-primary)]">
                    {featuredService.title}
                  </h3>
                </div>
                <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg">
                  {featuredService.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Supporting services - compact grid, not equal prominence */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 bg-white rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-accent)]/30 transition-all duration-300 card-shadow hover:card-shadow-hover"
            >
              <div className="text-3xl mb-3">{service.icon}</div>
              <h4 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">
                {service.title}
              </h4>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
