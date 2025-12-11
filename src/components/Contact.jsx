import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    carMake: '',
    carModel: '',
    service: '',
    message: '',
  })
  const [formStep, setFormStep] = useState(1) // Progressive disclosure

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will contact you shortly.')
    setFormData({
      name: '',
      email: '',
      carMake: '',
      carModel: '',
      service: '',
      message: '',
    })
    setFormStep(1)
  }

  const canProceed = formStep === 1 ? formData.name && formData.email : true

  return (
    <section id="contact" className="py-24 bg-white">
      <div ref={ref} className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Left-aligned header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-4">
            Schedule Your Service
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Tell us about your vehicle and we'll get back to you within 24 hours with a personalized service plan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form - takes 2 columns */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-6 p-10 bg-[var(--color-bg-secondary)] rounded-3xl border border-[var(--color-border)]"
          >
            {/* Progress indicator */}
            <div className="flex items-center gap-2 mb-8">
              <div className={`h-1 flex-1 rounded-full ${formStep >= 1 ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]'}`} />
              <div className={`h-1 flex-1 rounded-full ${formStep >= 2 ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]'}`} />
            </div>

            {/* Step 1: Basic Info */}
            {formStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <motion.button
                  type="button"
                  onClick={() => canProceed && setFormStep(2)}
                  disabled={!canProceed}
                  whileHover={canProceed ? { scale: 1.02 } : {}}
                  whileTap={canProceed ? { scale: 0.98 } : {}}
                  className={`w-full px-8 py-3.5 bg-[var(--color-accent)] text-white text-lg font-medium rounded-full transition-all ${
                    canProceed
                      ? 'hover:bg-[var(--color-accent-hover)] shadow-lg hover:shadow-xl cursor-pointer'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  Continue
                </motion.button>
              </motion.div>
            )}

            {/* Step 2: Vehicle & Service Details */}
            {formStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="carMake" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                      Car Make
                    </label>
                    <input
                      type="text"
                      id="carMake"
                      name="carMake"
                      value={formData.carMake}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                      placeholder="Tesla"
                    />
                  </div>
                  <div>
                    <label htmlFor="carModel" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                      Car Model
                    </label>
                    <input
                      type="text"
                      id="carModel"
                      name="carModel"
                      value={formData.carModel}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                      placeholder="Model S"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="performance">Performance Tuning</option>
                    <option value="diagnostics">Engine Diagnostics</option>
                    <option value="detailing">Detailing & Ceramic Coating</option>
                    <option value="ev">EV & Hybrid Maintenance</option>
                    <option value="routine">Routine Servicing & MOT Prep</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Additional Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all resize-none"
                    placeholder="Tell us about any specific issues or requirements..."
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    type="button"
                    onClick={() => setFormStep(1)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-8 py-3.5 border-2 border-[var(--color-border)] text-[var(--color-text-primary)] text-lg font-medium rounded-full hover:bg-white transition-colors"
                  >
                    Back
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-8 py-3.5 bg-[var(--color-accent)] text-white text-lg font-medium rounded-full hover:bg-[var(--color-accent-hover)] transition-colors shadow-lg hover:shadow-xl"
                  >
                    Submit Request
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.form>

          {/* Contact Info - Sidebar, not equal columns */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="p-8 bg-white rounded-2xl border border-[var(--color-border)] card-shadow">
              <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                Quick Contact
              </h3>
              <div className="space-y-4 text-[var(--color-text-secondary)]">
                <div>
                  <div className="text-xs font-medium text-[var(--color-text-primary)] mb-1 uppercase tracking-wider">
                    Phone
                  </div>
                  <a href="tel:+14155551234" className="text-lg hover:text-[var(--color-accent)] transition-colors">
                    +1 (415) 555-1234
                  </a>
                </div>
                <div>
                  <div className="text-xs font-medium text-[var(--color-text-primary)] mb-1 uppercase tracking-wider">
                    Email
                  </div>
                  <a href="mailto:info@svgarage.com" className="text-lg hover:text-[var(--color-accent)] transition-colors">
                    info@svgarage.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-[var(--color-border)] card-shadow">
              <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                Business Hours
              </h3>
              <div className="space-y-2 text-[var(--color-text-secondary)] text-sm">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="font-medium">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-[var(--color-text-secondary)]">Closed</span>
                </div>
              </div>
            </div>

            <motion.a
              href="tel:+14155551234"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full px-8 py-3.5 border-2 border-[var(--color-accent)] text-[var(--color-accent)] text-lg font-medium rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all text-center card-shadow hover:card-shadow-hover"
            >
              Call Now
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
