import { Link } from 'react-router-dom'
import { ArrowRight, Home, Building2, TreePine, HardHat, PaintBucket, ClipboardCheck, Hammer, Wrench, Sparkles, Check } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    icon: TreePine, t: 'Timber Supply',
    d: 'Premium hardwood and softwood, milled in-house and graded for structural, roofing and joinery use.',
    b: ['Pine, gum & hardwoods', 'Custom milling sizes', 'Treated for longevity'],
  },
  {
    icon: Home, t: 'Residential Construction',
    d: 'From concept to keys — custom family homes built with architectural rigour and luxurious finish.',
    b: ['Bespoke design', 'Turnkey delivery', 'Fixed-price contracts'],
  },
  {
    icon: Building2, t: 'Commercial Construction',
    d: 'Offices, retail and industrial facilities delivered to specification, on time and on budget.',
    b: ['Tenant fit-outs', 'Multi-storey builds', 'Compliance & safety'],
  },
  {
    icon: HardHat, t: 'Roofing Solutions',
    d: 'New roofs, re-roofs, tile, sheeting and torch-on waterproofing — leak-free, lasting roofs.',
    b: ['Tile & sheeting', 'Truss fabrication', 'Waterproofing systems'],
  },
  {
    icon: PaintBucket, t: 'Renovations',
    d: 'Modernise and elevate your space — kitchens, bathrooms, additions and full-house remodels.',
    b: ['Kitchens & baths', 'Room extensions', 'Full remodels'],
  },
  {
    icon: Sparkles, t: 'Interior Finishing',
    d: 'Tiling, painting, ceilings and cabinetry — flawless detail in every surface.',
    b: ['Tiling & flooring', 'Painting & ceilings', 'Joinery & cabinets'],
  },
  {
    icon: ClipboardCheck, t: 'Project Management',
    d: 'Single-point accountability from blueprint to handover — schedule, budget, quality.',
    b: ['Scheduling & budgeting', 'Site supervision', 'Sub-contractor management'],
  },
  {
    icon: Wrench, t: 'Structural Work',
    d: 'Foundations, slabs, walls and structural alterations engineered to standard.',
    b: ['Foundations & slabs', 'Steel & concrete', 'Engineering sign-off'],
  },
  {
    icon: Hammer, t: 'Custom Projects',
    d: 'Bespoke timber structures, gazebos, decks and one-of-a-kind builds.',
    b: ['Decks & gazebos', 'Outdoor structures', 'Custom joinery'],
  },
]

export default function Services() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-40 pb-24 bg-gradient-luxe text-white overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-15" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Our Services</span>
            <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] max-w-4xl">
              Everything you need,{' '}
              <span className="text-gradient-brand">under one roof</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70">
              Nine specialised divisions — one integrated team. Whatever the project, JABCON delivers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={(i % 3) * 0.08}>
              <div className="group h-full p-8 rounded-2xl bg-white border border-gray-200 hover:shadow-luxe hover:-translate-y-1 transition-all">
                <div className="h-14 w-14 grid place-items-center rounded-xl bg-gradient-brand text-white">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.t}</h3>
                <p className="mt-3 text-gray-500 text-sm leading-relaxed">{s.d}</p>
                <ul className="mt-6 space-y-2">
                  {s.b.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 mt-0.5 text-brand-red shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand" />
        <div className="absolute inset-0 grid-blueprint opacity-20" />
        <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
              Ready to start your project?
            </h2>
            <p className="mt-6 text-white/80 text-lg">Tell us what you're building. We'll handle the rest.</p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-brand-blue px-8 py-4 font-semibold shadow-luxe hover:scale-105 transition-transform"
            >
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
