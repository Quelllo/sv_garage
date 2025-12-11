function Footer() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-white border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-semibold text-[var(--color-text-primary)] mb-4">
              Silicon Valley Garage
            </div>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
              Premium automotive services for Silicon Valley's finest vehicles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[var(--color-text-primary)] mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('brands')}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Brands
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[var(--color-text-primary)] mb-4">Services</h4>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li>Performance Tuning</li>
              <li>Engine Diagnostics</li>
              <li>Detailing & Coating</li>
              <li>EV Maintenance</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[var(--color-text-primary)] mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li>+1 (415) 555-1234</li>
              <li>
                <a href="mailto:info@svgarage.com" className="hover:text-[var(--color-accent)] transition-colors">
                  info@svgarage.com
                </a>
              </li>
              <li className="leading-relaxed">
                123 Innovation Drive<br />
                San Jose, CA 95110
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} Silicon Valley Garage. All rights reserved.
          </div>
          <div className="text-sm text-[var(--color-text-secondary)]">
            Built in Silicon Valley
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
