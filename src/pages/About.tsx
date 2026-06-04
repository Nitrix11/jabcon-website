import { Link } from 'react-router-dom'
import { Award, ShieldCheck, Users, Hammer, Target, Eye, Building, TrendingUp } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import timber from '@/assets/project-timber.jpg'
import villa  from '@/assets/project-villa.jpg'

const values = [
  { icon: Award,      t: 'Excellence',    d: 'We pursue perfection in every detail, from blueprint to brick.' },
  { icon: ShieldCheck,t: 'Integrity',     d: 'Honest pricing, transparent processes, lasting relationships.' },
  { icon: Users,      t: 'People First',  d: 'Our clients and craftsmen are at the heart of every decision.' },
  { icon: Hammer,     t: 'Craftsmanship', d: 'Generational skill meets modern engineering.' },
]

const timeline = [
  { y: '2010', t: 'Founded in Harare',      d: 'JABCON opens its doors with a single timber yard.' },
  { y: '2014', t: 'Construction Division',  d: 'Expanded into residential and commercial builds.' },
  { y: '2018', t: '100th Project',          d: 'Celebrated a milestone with our flagship villa build.' },
  { y: '2022', t: 'Modern Fleet',           d: 'Invested in state-of-the-art machinery and CAD.' },
  { y: '2026', t: 'Continental Reach',      d: 'Expanding services across Southern Africa.' },
]

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-gradient-luxe text-white">
        <div className="absolute inset-0 grid-blueprint opacity-15" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">About Us</span>
            <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] max-w-4xl">
              Crafting <span className="text-gradient-brand">enduring spaces</span> since 2010.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70 leading-relaxed">
              JABCON Timber & Construction is a Zimbabwean-owned firm built on a foundation of master
              craftsmanship, engineering rigour, and quiet integrity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STORY */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <img src={timber} alt="JABCON timber yard" className="rounded-2xl shadow-luxe w-full" loading="lazy" />
          </Reveal>
          <Reveal delay={0.2}>
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Our Story</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold leading-tight">
              From a timber yard to a trusted construction partner.
            </h2>
            <p className="mt-6 text-gray-500 leading-relaxed">
              JABCON began with a simple belief: that craftsmanship matters. Founded in Eastlea, Harare,
              our humble timber yard quickly grew into a full-service construction firm by responding to
              one need at a time — a roof here, a kitchen there, a complete home shortly after.
            </p>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Today, we deliver multi-million dollar projects with the same care we gave the very first
              nail. Our team of artisans, engineers and project managers shares a single mission: to
              build with honesty, deliver on time, and create spaces our clients will love for generations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
          {[
            { i: Target, t: 'Our Mission', d: 'To deliver world-class timber and construction services that empower communities, elevate property value, and stand the test of time.' },
            { i: Eye,    t: 'Our Vision',  d: 'To become Southern Africa\'s most trusted name in premium timber supply and construction excellence.' },
          ].map((m, i) => (
            <Reveal key={m.t} delay={i * 0.1}>
              <div className="p-10 rounded-2xl bg-white border border-gray-200 shadow-luxe h-full">
                <div className="h-14 w-14 grid place-items-center rounded-xl bg-gradient-brand text-white">
                  <m.i className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-bold">{m.t}</h3>
                <p className="mt-4 text-gray-500 leading-relaxed">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Core Values</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold">What we stand for.</h2>
          </Reveal>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05}>
                <div className="p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-luxe hover:-translate-y-1 transition-all h-full">
                  <v.icon className="h-10 w-10 text-brand-blue" />
                  <h3 className="mt-4 font-display text-xl font-bold">{v.t}</h3>
                  <p className="mt-2 text-gray-500 text-sm leading-relaxed">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-32 bg-gradient-luxe text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-10" />
        <div className="relative mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Milestones</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold">
              A timeline of <span className="text-gradient-brand">growth</span>.
            </h2>
          </Reveal>
          <div className="mt-16 space-y-8">
            {timeline.map((m, i) => (
              <Reveal key={m.y} delay={i * 0.08}>
                <div className="flex gap-8 items-start p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-brand min-w-[100px] shrink-0">
                    {m.y}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{m.t}</h3>
                    <p className="mt-2 text-white/70">{m.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { i: Building,    v: 250, s: '+', l: 'Projects Delivered' },
            { i: Users,       v: 400, s: '+', l: 'Happy Clients' },
            { i: Hammer,      v: 60,  s: '+', l: 'Master Craftsmen' },
            { i: TrendingUp,  v: 15,  s: '+', l: 'Years of Service' },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="p-6">
                <s.i className="h-10 w-10 mx-auto text-brand-red" />
                <div className="mt-4 font-display text-4xl md:text-6xl font-bold text-gradient-brand">
                  <AnimatedCounter to={s.v} suffix={s.s} />
                </div>
                <div className="mt-2 text-sm tracking-widest uppercase text-gray-400">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
