import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '@/components/Reveal'
import { AnimatedCounter } from '@/components/AnimatedCounter'

import villa         from '@/assets/project-villa.jpg'
import commercial    from '@/assets/project-commercial.jpg'
import interior      from '@/assets/project-interior.jpg'
import roofing1      from '@/assets/project-roofing-1.jpg'
import roofing2      from '@/assets/project-roofing-2.jpg'
import waterproofing from '@/assets/project-waterproofing.jpg'
import maintenance   from '@/assets/project-maintenance.jpg'
import tiling        from '@/assets/project-tiling.jpg'
import timber        from '@/assets/project-timber.jpg'
import leak          from '@/assets/project-leak-repair.jpg'

const allProjects = [
  { img: villa,         t: 'Luxury Borrowdale Villa',  c: 'Residential' },
  { img: commercial,    t: 'Corporate Headquarters',   c: 'Commercial' },
  { img: interior,      t: 'Designer Kitchen',         c: 'Interior' },
  { img: roofing1,      t: 'Tiled Re-Roof Project',    c: 'Roofing' },
  { img: roofing2,      t: 'Roof Waterproofing',       c: 'Roofing' },
  { img: waterproofing, t: 'Torch-On Membrane',        c: 'Roofing' },
  { img: maintenance,   t: 'Gutter & Roof Service',    c: 'Maintenance' },
  { img: tiling,        t: 'Ceramic Floor Tiling',     c: 'Interior' },
  { img: timber,        t: 'Timber Yard Operations',   c: 'Supply' },
  { img: leak,          t: 'Leak Detection & Repair',  c: 'Maintenance' },
]

const filters = ['All', 'Residential', 'Commercial', 'Roofing', 'Interior', 'Maintenance', 'Supply']

export default function Projects() {
  const [active, setActive] = useState('All')
  const list = active === 'All' ? allProjects : allProjects.filter((p) => p.c === active)

  return (
    <>
      {/* HERO */}
      <section className="relative pt-40 pb-24 bg-gradient-luxe text-white overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-15" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Portfolio</span>
            <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
              Work we're <span className="text-gradient-brand">proud of</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70">
              A selection of projects across residential, commercial and specialist construction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filter pills */}
          <Reveal className="flex flex-wrap gap-2 justify-center mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  active === f
                    ? 'bg-gradient-brand text-white shadow-luxe'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </Reveal>

          {/* Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div
                  key={p.t}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: (i % 3) * 0.05, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-luxe cursor-pointer"
                >
                  <img
                    src={p.img}
                    alt={p.t}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <span className="text-xs tracking-widest uppercase text-brand-sky">{p.c}</span>
                    <h3 className="mt-2 font-display text-2xl font-bold">{p.t}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: 250, s: '+', l: 'Projects Delivered' },
            { v: 98,  s: '%', l: 'On-Time Completion' },
            { v: 15,  s: '+', l: 'Years of Service' },
            { v: 0,   s: '',  l: 'Compromises' },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="p-6">
                <div className="font-display text-4xl md:text-6xl font-bold text-gradient-brand">
                  <AnimatedCounter to={s.v} suffix={s.s} />
                </div>
                <div className="mt-2 text-xs md:text-sm tracking-widest uppercase text-gray-400">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
