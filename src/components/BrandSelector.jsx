import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function BrandSelector() {
  const [selectedBrand, setSelectedBrand] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const brands = [
    { id: 'tesla', name: 'Tesla', short: 'TSLA', color: '#E31937' },
    { id: 'bmw', name: 'BMW', short: 'BMW', color: '#1C69D4' },
    { id: 'mercedes', name: 'Mercedes-Benz', short: 'MB', color: '#00ADEF' },
    { id: 'audi', name: 'Audi', short: 'AUDI', color: '#BB0A30' },
    { id: 'porsche', name: 'Porsche', short: 'POR', color: '#000000' },
    { id: 'lamborghini', name: 'Lamborghini', short: 'LAM', color: '#FEDD00' },
    { id: 'ferrari', name: 'Ferrari', short: 'FER', color: '#DC143C' },
    { id: 'mclaren', name: 'McLaren', short: 'MCL', color: '#FF8700' },
  ]

  const brandDetails = {
    tesla: {
      description: 'Specialized EV diagnostics, battery health checks, and software updates for all Tesla models.',
      services: ['Battery diagnostics', 'Software updates', 'Charging system repair', 'Performance tuning'],
    },
    bmw: {
      description: 'Expert BMW service including iDrive diagnostics, performance tuning, and M-series maintenance.',
      services: ['iDrive diagnostics', 'M-series tuning', 'Engine optimization', 'Routine maintenance'],
    },
    mercedes: {
      description: 'Premium Mercedes care with MBUX system expertise and AMG performance optimization.',
      services: ['MBUX diagnostics', 'AMG tuning', 'Premium detailing', 'Hybrid system service'],
    },
    audi: {
      description: 'Comprehensive Audi service including quattro system maintenance and RS model tuning.',
      services: ['Quattro service', 'RS tuning', 'Performance upgrades', 'Routine servicing'],
    },
    porsche: {
      description: 'Porsche specialists for 911, Taycan, and all models with factory-grade precision.',
      services: ['911 service', 'Taycan EV care', 'Track preparation', 'Performance tuning'],
    },
    lamborghini: {
      description: 'Exclusive Lamborghini service with access to specialized tools and diagnostics.',
      services: ['Specialized diagnostics', 'Performance optimization', 'Premium detailing', 'Exotic car care'],
    },
    ferrari: {
      description: 'Ferrari-certified technicians providing meticulous care for your prancing horse.',
      services: ['Factory-grade service', 'Performance tuning', 'Exotic detailing', 'Track prep'],
    },
    mclaren: {
      description: 'McLaren expertise with advanced carbon fiber maintenance and performance optimization.',
      services: ['Carbon fiber care', 'Performance tuning', 'Advanced diagnostics', 'Track optimization'],
    },
  }

  return (
    <section id="brands" className="py-24 bg-[var(--color-bg-secondary)]">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Left-aligned header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-4">
            We Service Premium Brands
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Select your brand to see our specialized services and expertise.
          </p>
        </motion.div>

        {/* Horizontal scrollable brand list - more engaging than grid */}
        <div className="mb-12 overflow-x-auto pb-4 -mx-6 px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4 min-w-max"
          >
            {brands.map((brand, index) => {
              const isSelected = selectedBrand === brand.id
              return (
                <motion.button
                  key={brand.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  onClick={() => setSelectedBrand(isSelected ? null : brand.id)}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-shrink-0 p-6 rounded-2xl border-2 transition-all duration-300 text-left min-w-[180px] ${
                    isSelected
                      ? 'border-[var(--color-accent)] bg-white card-shadow'
                      : 'border-[var(--color-border)] bg-white hover:border-[var(--color-accent)]/30 card-shadow hover:card-shadow-hover'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: brand.color }}
                    />
                    <div className="text-xs text-[var(--color-text-secondary)] font-medium">
                      {brand.short}
                    </div>
                  </div>
                  <div className="text-xl font-semibold text-[var(--color-text-primary)]">
                    {brand.name.split(' ')[0]}
                  </div>
                  {brand.name.includes(' ') && (
                    <div className="text-sm text-[var(--color-text-secondary)] mt-1">
                      {brand.name.split(' ')[1]}
                    </div>
                  )}
                </motion.button>
              )
            })}
          </motion.div>
        </div>

        {/* Expanded brand details - more informative */}
        <AnimatePresence mode="wait">
          {selectedBrand && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="p-10 rounded-3xl border-2 border-[var(--color-accent)]/30 bg-white card-shadow overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-4">
                    {brands.find((b) => b.id === selectedBrand)?.name} Services
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg mb-6">
                    {brandDetails[selectedBrand].description}
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                    Available Services
                  </h4>
                  <ul className="space-y-2">
                    {brandDetails[selectedBrand].services.map((service, index) => (
                      <li key={index} className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                        <svg className="w-5 h-5 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default BrandSelector
