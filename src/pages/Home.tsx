import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, MessageCircle, Home as HomeIcon, Building2, TreePine,
  HardHat, PaintBucket, ClipboardCheck, Award, Users, Clock,
  ShieldCheck, Zap, Hammer, Star,
} from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { AnimatedCounter } from '@/components/AnimatedCounter'

import hero       from '@/assets/hero-construction.jpg'
import villa      from '@/assets/project-villa.jpg'
import commercial from '@/assets/project-commercial.jpg'
import interior   from '@/assets/project-interior.jpg'
import roofing1   from '@/assets/project-roofing-1.jpg'
import timber     from '@/assets/project-timber.jpg'
import tiling     from '@/assets/project-tiling.jpg'

const services = [
  { icon: HomeIcon,       title: 'Residential Construction', desc: 'Custom homes designed and built to the highest standard.' },
  { icon: Building2,      title: 'Commercial Construction',  desc: 'Offices, retail and industrial projects delivered on spec.' },
  { icon: TreePine,       title: 'Timber Supply',            desc: 'Premium-grade timber sourced and milled in-house.' },
  { icon: HardHat,        title: 'Roofing & Waterproofing',  desc: 'Tiles, sheeting and torch-on systems built to last.' },
  { icon: PaintBucket,    title: 'Renovations & Interiors',  desc: 'Modernise, redesign and transform any space.' },
  { icon: ClipboardCheck, title: 'Project Management',       desc: 'End-to-end oversight from blueprint to handover.' },
]

const why = [
  { icon: Award,      title: 'Quality Craftsmanship', desc: 'Every joint, every tile, every beam — finished to perfection.' },
  { icon: Users,      title: 'Professional Team',     desc: 'Skilled artisans, engineers and project managers.' },
  { icon: Clock,      title: 'On-Time Delivery',      desc: 'We respect timelines and your investment.' },
  { icon: ShieldCheck,title: 'Trusted Service',       desc: 'A legacy of integrity across hundreds of projects.' },
  { icon: Zap,        title: 'Modern Equipment',      desc: 'Best-in-class machinery for precision and speed.' },
  { icon: Hammer,     title: 'Affordable Excellence', desc: 'Premium results without premium overheads.' },
]

const projects = [
  { img: villa,      title: 'Luxury Villa',       tag: 'Residential' },
  { img: commercial, title: 'Corporate Tower',    tag: 'Commercial' },
  { img: roofing1,   title: 'Heritage Re-Roof',   tag: 'Roofing' },
  { img: interior,   title: 'Kitchen Renovation', tag: 'Interior' },
  { img: timber,     title: 'Timber Yard',        tag: 'Supply' },
  { img: tiling,     title: 'Floor Finishing',    tag: 'Interior' },
]

const process = [
  { n: '01', title: 'Consultation', desc: 'We listen to your vision and assess the site.' },
  { n: '02', title: 'Planning',     desc: 'Scope, budget and timeline crafted in detail.' },
  { n: '03', title: 'Design',       desc: 'Blueprints and 3D concepts brought to life.' },
  { n: '04', title: 'Construction', desc: 'Skilled execution with constant quality control.' },
  { n: '05', title: 'Completion',   desc: 'Final inspection, handover and after-care.' },
]

const testimonials = [
  { name: 'Tendai M.', role: 'Homeowner, Borrowdale',  text: 'JABCON rebuilt our roof flawlessly. Their attention to detail is unmatched.' },
  { name: 'Sarah K.',  role: 'Operations Director',    text: 'Our office fit-out was delivered ahead of schedule. Truly professional team.' },
  { name: 'Brian C.',  role: 'Property Developer',     text: 'From timber supply to finishes, JABCON is now our exclusive partner.' },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y       = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={hero} alt="JABCON luxury construction" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
          <div className="absolute inset-0 grid-blueprint opacity-10" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 h-full flex items-center">
          <div className="mx-auto max-w-7xl px-6 w-full">
            <motion.span
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-brand-sky text-xs tracking-[0.3em] uppercase font-semibold border border-brand-sky/20"
            >
              <span className="h-2 w-2 rounded-full bg-brand-sky animate-pulse" />
              Premium Construction · Est. Harare
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
              className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] max-w-4xl"
            >
              Building Excellence.<br />
              <span className="text-gradient-brand">Creating Legacy.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="mt-8 max-w-xl text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Premium timber and construction solutions built for generations. JABCON brings
              architectural ambition to life — from foundation to finish.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-8 py-4 font-semibold shadow-luxe hover:scale-105 transition-transform"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://wa.me/263772352838"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur text-white px-8 py-4 font-semibold border border-white/20 hover:bg-white/20 transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats strip */}
        <div className="absolute bottom-0 inset-x-0 z-10 glass-dark border-t border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { v: 250, s: '+', l: 'Projects Completed' },
              { v: 15,  s: '+', l: 'Years Experience' },
              { v: 400, s: '+', l: 'Happy Clients' },
              { v: 60,  s: '+', l: 'Skilled Professionals' },
            ].map((s) => (
              <div key={s.l} className="text-center text-white">
                <div className="font-display text-3xl md:text-5xl font-bold text-gradient-brand">
                  <AnimatedCounter to={s.v} suffix={s.s} />
                </div>
                <div className="mt-1 text-xs md:text-sm text-white/60 tracking-widest uppercase">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SPLIT ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img src={villa} alt="JABCON premium villa" className="rounded-2xl shadow-luxe w-full" loading="lazy" />
              <div className="absolute -bottom-8 -right-8 bg-gradient-brand text-white p-8 rounded-2xl shadow-luxe hidden md:block">
                <div className="font-display text-5xl font-bold">15+</div>
                <div className="text-xs tracking-widest uppercase mt-1 text-white/80">Years of Mastery</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">About JABCON</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-tight">
              Built on craft.<br />
              <span className="text-gradient-brand">Driven by trust.</span>
            </h2>
            <p className="mt-6 text-lg text-gray-500 leading-relaxed">
              For over a decade, JABCON Timber & Construction has shaped Zimbabwe's skyline and homes
              with a single principle — uncompromising quality.
            </p>
            <p className="mt-4 text-gray-500 leading-relaxed">
              We combine in-house timber milling, master artisans, and modern engineering to deliver
              spaces that endure. Whether your vision is a luxury villa, a commercial tower, or a
              meticulous renovation — we build it like it's our own.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-blue group">
              Discover our story
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="relative py-32 bg-gradient-luxe text-white overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-10" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="max-w-2xl">
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Services</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-tight">
              A full spectrum of{' '}
              <span className="text-gradient-brand">construction excellence</span>.
            </h2>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group relative h-full p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:border-brand-sky/50 transition-all overflow-hidden"
                >
                  <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-brand-blue/20 blur-3xl group-hover:bg-brand-sky/40 transition-colors" />
                  <s.icon className="relative h-10 w-10 text-brand-sky" />
                  <h3 className="relative mt-6 font-display text-2xl font-bold">{s.title}</h3>
                  <p className="relative mt-3 text-white/70 text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-white text-brand-blue px-8 py-4 font-semibold hover:scale-105 transition-transform"
            >
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Why JABCON</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-tight">
              Six reasons clients <span className="text-gradient-brand">stay with us</span>.
            </h2>
          </Reveal>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="group relative p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-luxe hover:-translate-y-1 transition-all">
                  <div className="h-14 w-14 grid place-items-center rounded-xl bg-gradient-brand text-white">
                    <w.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">{w.title}</h3>
                  <p className="mt-2 text-gray-500 text-sm leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-wrap justify-between items-end gap-6">
            <div>
              <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Featured Work</span>
              <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold">Selected projects.</h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 font-semibold text-brand-blue group">
              View full portfolio
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-luxe"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <span className="text-xs tracking-widest uppercase text-brand-sky">{p.tag}</span>
                    <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Our Process</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold">
              From vision to <span className="text-gradient-brand">handover</span>.
            </h2>
          </Reveal>

          <div className="mt-20 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-blue to-transparent hidden md:block" />
            <div className="space-y-12">
              {process.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.1}>
                  <div className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/2">
                      <div className={`p-8 rounded-2xl bg-white border border-gray-200 shadow-luxe ${i % 2 ? 'md:text-right' : ''}`}>
                        <div className="text-brand-red font-display text-5xl font-bold">{p.n}</div>
                        <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                        <p className="mt-2 text-gray-500">{p.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:block h-4 w-4 rounded-full bg-gradient-brand ring-8 ring-white z-10" />
                    <div className="md:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-32 bg-gradient-luxe text-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Client Voices</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold">
              Trusted by those <span className="text-gradient-brand">who build big</span>.
            </h2>
          </Reveal>
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur h-full flex flex-col">
                  <div className="flex gap-1 text-brand-sky">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-6 text-white/80 leading-relaxed italic flex-1">"{t.text}"</p>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-white/60">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand" />
        <div className="absolute inset-0 grid-blueprint opacity-20" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-brand-red/30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative mx-auto max-w-5xl px-6 text-center text-white">
          <Reveal>
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-tight">
              Let's build something <em className="not-italic">extraordinary</em> together.
            </h2>
            <p className="mt-6 text-white/80 text-lg max-w-2xl mx-auto">
              Tell us about your project. We'll respond within 24 hours with a tailored proposal.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white text-brand-blue px-8 py-4 font-semibold shadow-luxe hover:scale-105 transition-transform"
              >
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/263772352838"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-transparent border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-brand-blue transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
