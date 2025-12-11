import { motion } from 'framer-motion'

function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-white overflow-hidden"
    >
      {/* Asymmetric layout - content left, visual right */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Problem statement instead of generic tagline */}
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-[var(--color-accent)] font-medium text-sm uppercase tracking-wider"
              >
                Premium Automotive Service
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--color-text-primary)] leading-tight tracking-tight"
              >
                Your car deserves
                <br />
                <span className="text-[var(--color-accent)]">expert care</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-lg"
              >
                Silicon Valley Garage specializes in premium vehicles. From Tesla diagnostics to Porsche tuning, 
                we combine cutting-edge technology with meticulous craftsmanship.
              </motion.p>
            </div>

            {/* Trust signal inline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center gap-6 text-sm text-[var(--color-text-secondary)]"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Certified Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Same-Day Service</span>
              </div>
            </motion.div>

            {/* Primary CTA - more contextual */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3.5 bg-[var(--color-accent)] text-white text-lg font-medium rounded-full hover:bg-[var(--color-accent-hover)] transition-colors shadow-lg hover:shadow-xl"
              >
                Schedule Service
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('services')}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3.5 border-2 border-[var(--color-border)] text-[var(--color-text-primary)] text-lg font-medium rounded-full hover:bg-[var(--color-bg-secondary)] transition-colors"
              >
                View Services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Visual - not just a background image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[600px] lg:h-[700px] rounded-3xl overflow-hidden bg-[var(--color-bg-secondary)]"
          >
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
              alt="Premium vehicle service"
              className="w-full h-full object-cover"
            />
            {/* Overlay with stats or info */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
              <div className="text-white">
                <div className="text-3xl font-semibold mb-1">500+</div>
                <div className="text-sm opacity-90">Vehicles Serviced</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
