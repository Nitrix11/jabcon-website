import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '@/assets/jabcon-logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-luxe py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.img
            src={logo}
            alt="JABCON Timber and Construction"
            className="h-12 w-auto"
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.6 }}
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-brand-blue">JABCON</span>
            <span className="text-[10px] tracking-[0.2em] text-brand-red font-semibold">
              TIMBER & CONSTRUCTION
            </span>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-blue bg-brand-blue/5 font-semibold'
                      : 'text-foreground/80 hover:text-foreground'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-6 py-2.5 text-sm font-semibold shadow-luxe hover:scale-105 transition-transform"
        >
          Get Quote
        </Link>

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden p-2 rounded-md text-gray-800"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed inset-0 z-50 bg-gradient-luxe text-white p-8 flex flex-col"
          >
            <div className="flex items-center justify-between mb-12">
              <img src={logo} alt="JABCON" className="h-10 brightness-0 invert" />
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-7 w-7" />
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block font-display text-4xl py-3 border-b border-white/10 hover:text-brand-sky transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-auto rounded-full bg-gradient-brand px-6 py-4 text-center font-semibold"
            >
              Get a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
