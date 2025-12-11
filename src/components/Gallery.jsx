import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function Gallery() {
  const [selectedStory, setSelectedStory] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Story-driven gallery - each item tells a story, not just an image
  const stories = [
    {
      id: 1,
      title: 'Tesla Model S Performance Upgrade',
      vehicle: '2022 Tesla Model S Plaid',
      service: 'Performance Tuning & Battery Optimization',
      beforeImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      narrative: 'Owner wanted to maximize their Plaid\'s potential. We optimized the battery management system and fine-tuned the powertrain, resulting in improved range and track performance.',
      results: ['15% range improvement', 'Track mode optimization', 'Battery health maintained at 98%'],
      customer: 'Sarah Chen',
      quote: 'They transformed my Model S. The improvements are noticeable every day.',
    },
    {
      id: 2,
      title: 'Porsche 911 Turbo Restoration',
      vehicle: '2019 Porsche 911 Turbo S',
      service: 'Complete Detailing & Ceramic Coating',
      beforeImage: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
      narrative: 'After years of track use, this 911 needed comprehensive paint correction and protection. Our 5-stage ceramic coating process restored the finish to showroom condition.',
      results: ['Paint correction completed', '5-year ceramic coating applied', 'Interior deep clean'],
      customer: 'Michael Rodriguez',
      quote: 'The best service I\'ve ever experienced. They understand performance cars.',
    },
    {
      id: 3,
      title: 'BMW M5 Competition Tuning',
      vehicle: '2021 BMW M5 Competition',
      service: 'ECU Remapping & Performance Tuning',
      beforeImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      narrative: 'Customer sought more power while maintaining daily drivability. Our custom ECU tune delivered significant gains while preserving factory reliability.',
      results: ['+85 HP gain', 'Improved throttle response', 'Maintained factory warranty compliance'],
      customer: 'David Kim',
      quote: 'Professional, transparent, and incredibly knowledgeable. My M5 has never run better.',
    },
  ]

  return (
    <section id="gallery" className="py-24 bg-[var(--color-bg-secondary)]">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Left-aligned header with narrative focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-4">
            Our Work in Action
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Every vehicle tells a story. See how we've transformed premium cars through expert service and attention to detail.
          </p>
        </motion.div>

        {/* Story cards - not a grid, but a flowing narrative */}
        <div className="space-y-12">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-3xl border border-[var(--color-border)] card-shadow overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Left: Images with before/after */}
                <div className="relative h-[400px] lg:h-auto">
                  <div className="absolute inset-0 flex">
                    <div className="flex-1 relative">
                      <img
                        src={story.beforeImage}
                        alt={`${story.vehicle} before`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-xs font-semibold rounded-full">
                        Before
                      </div>
                    </div>
                    <div className="flex-1 relative border-l-4 border-[var(--color-accent)]">
                      <img
                        src={story.afterImage}
                        alt={`${story.vehicle} after`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 px-3 py-1 bg-[var(--color-accent)] text-white text-xs font-semibold rounded-full">
                        After
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Story content */}
                <div className="p-10 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="text-xs text-[var(--color-accent)] font-semibold uppercase tracking-wider">
                      {story.service}
                    </span>
                  </div>
                  <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-3">
                    {story.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                    {story.narrative}
                  </p>

                  {/* Results/metrics */}
                  <div className="mb-6 p-4 bg-[var(--color-bg-secondary)] rounded-xl">
                    <div className="text-xs font-semibold text-[var(--color-text-primary)] mb-3 uppercase tracking-wider">
                      Results
                    </div>
                    <ul className="space-y-2">
                      {story.results.map((result, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                          <svg className="w-4 h-4 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Integrated testimonial */}
                  <div className="border-t border-[var(--color-border)] pt-6">
                    <p className="text-[var(--color-text-secondary)] italic mb-3 leading-relaxed">
                      "{story.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center">
                        <span className="text-[var(--color-accent)] font-semibold">
                          {story.customer.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--color-text-primary)] text-sm">
                          {story.customer}
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)]">
                          {story.vehicle}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
