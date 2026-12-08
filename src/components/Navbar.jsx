import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Wordmark from './Wordmark'

const navItems = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#journey' },
  { label: 'About', href: '#about' },
  { label: 'Travel', href: '#travel' },
]

const contactItem = { label: 'Contact', href: '#contact' }
const mobileNavItems = [...navItems, contactItem]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuToggleRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const closeMenu = () => setIsOpen(false)

  const handleKeyDown = (event) => {
    if (isOpen && event.key === 'Escape') {
      closeMenu()
      menuToggleRef.current?.focus()
    }
  }

  useEffect(() => {
    const updateActiveSection = () => {
      const current = mobileNavItems.find(({ href }) => {
        const bounds = document.querySelector(href)?.getBoundingClientRect()
        return bounds && bounds.top <= 140 && bounds.bottom > 140
      })
      setActiveSection(current?.href ?? '')
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <nav className="portfolio-container site-nav" aria-label="Main navigation">
        <a className="site-brand" href="#top" aria-label="Parshav home" onClick={closeMenu}>
          <Wordmark />
        </a>

        <div className="site-nav-links">
          {navItems.map((item) => (
            <a className={`nav-link ${activeSection === item.href ? 'active' : ''}`} href={item.href} key={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>
              {item.label}
            </a>
          ))}
        </div>

        <a href={contactItem.href} className="site-contact-link" aria-current={activeSection === contactItem.href ? 'location' : undefined}>
          Get in touch <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          ref={menuToggleRef}
          className="site-menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="site-mobile-nav"
          >
            {mobileNavItems.map((item) => (
              <a className="mobile-nav-link" href={item.href} key={item.href} onClick={closeMenu} aria-current={activeSection === item.href ? 'location' : undefined}>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
