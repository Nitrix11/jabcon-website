import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Phone, MapPin, Mail } from 'lucide-react'
import logo from '@/assets/jabcon-logo.png'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-luxe text-white overflow-hidden">
      <div className="absolute inset-0 grid-blueprint opacity-20" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-blue/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-red/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="bg-white rounded-2xl p-3 inline-block mb-6">
            <img src={logo} alt="JABCON" className="h-12" />
          </div>
          <p className="text-white/70 leading-relaxed text-sm">
            Building excellence and creating legacy through premium timber and construction solutions across Zimbabwe.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-brand-sky transition-colors"
                aria-label="Social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-sky mb-6">Explore</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(
              ([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-sky mb-6">Services</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            {[
              'Residential Construction',
              'Commercial Construction',
              'Timber Supply',
              'Roofing & Waterproofing',
              'Renovations & Interiors',
              'Project Management',
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-sky mb-6">Contact</h4>
          <ul className="space-y-4 text-white/70 text-sm">
            <li className="flex gap-3 items-start">
              <MapPin className="h-5 w-5 text-brand-sky shrink-0 mt-0.5" />
              Cnr Robert Mugabe Rd / Glenara Ave, Eastlea, Harare
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="h-5 w-5 text-brand-sky shrink-0" />
              <a href="tel:+263772352838" className="hover:text-white transition-colors">+263 77 235 2838</a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="h-5 w-5 text-brand-sky shrink-0" />
              <a href="mailto:info@jabcon.co.zw" className="hover:text-white transition-colors">info@jabcon.co.zw</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-6 text-center text-white/50 text-sm">
        © {new Date().getFullYear()} JABCON Timber and Construction. Built with craftsmanship.
      </div>
    </footer>
  )
}
