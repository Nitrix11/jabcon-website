import { useState, type FormEvent, type ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, Plus, Minus } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const faqs = [
  { q: 'How quickly do you respond to quote requests?',  a: 'Most quotes are returned within 24 hours during business days. Complex projects may take up to 72 hours for a detailed proposal.' },
  { q: 'Do you handle both small and large projects?',   a: 'Yes — from single-room renovations to multi-storey commercial builds. We scale the team to suit the scope.' },
  { q: 'Are your prices fixed?',                         a: 'We offer fixed-price contracts on the agreed scope. Variations are quoted and approved before any extra work begins.' },
  { q: 'Where do you operate?',                          a: 'Our base is Harare, but we deliver projects across Zimbabwe and surrounding regions.' },
  { q: 'Do you source your own timber?',                 a: 'Yes — we mill and treat timber in-house, giving us tight control over grade, price and availability.' },
]

type FormState = { name: string; phone: string; email: string; service: string; budget: string; message: string }

function Field({ label, type, value, required, onChange }: {
  label: string; type: string; value: string; required?: boolean
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">
        {label}{required && ' *'}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-2 w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-brand-blue outline-none transition"
      />
    </div>
  )
}

export default function Contact() {
  const [form, setForm]     = useState<FormState>({ name: '', phone: '', email: '', service: '', budget: '', message: '' })
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const set = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Hello JABCON, I'd like a quote.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Service:* ${form.service}\n*Budget:* ${form.budget}\n\n*Message:*\n${form.message}`
    )
    window.open(`https://wa.me/263772352838?text=${text}`, '_blank')
  }

  return (
    <>
      {/* HERO */}
      <section className="relative pt-40 pb-24 bg-gradient-luxe text-white overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-15" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <span className="text-brand-sky text-xs tracking-[0.3em] uppercase font-bold">Contact Us</span>
            <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
              Let's build <span className="text-gradient-brand">together</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70">
              Send us a message, call, or WhatsApp — we're here to help bring your project to life.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-6">
          {[
            { i: Phone,         t: 'Call Us',   v: '+263 77 235 2838',                              href: 'tel:+263772352838' },
            { i: MessageCircle, t: 'WhatsApp',  v: '+263 77 235 2838',                              href: 'https://wa.me/263772352838' },
            { i: MapPin,        t: 'Visit Us',  v: 'Cnr Robert Mugabe Rd / Glenara Ave, Eastlea, Harare' },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href?.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group block p-8 rounded-2xl bg-white border border-gray-200 hover:shadow-luxe hover:-translate-y-1 transition-all h-full"
              >
                <div className="h-14 w-14 grid place-items-center rounded-xl bg-gradient-brand text-white">
                  <c.i className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{c.t}</h3>
                <p className="mt-2 text-gray-500">{c.v}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">Smart Quote</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold">Tell us about your project.</h2>
            <p className="mt-4 text-gray-500">
              On submit, your details open directly in WhatsApp for an instant conversation.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={submit}
              className="mt-12 p-8 md:p-10 rounded-2xl bg-white border border-gray-200 shadow-luxe grid md:grid-cols-2 gap-5"
            >
              <Field label="Full Name" type="text"  value={form.name}  onChange={set('name')}  required />
              <Field label="Phone"     type="tel"   value={form.phone} onChange={set('phone')} required />
              <Field label="Email"     type="email" value={form.email} onChange={set('email')} />

              <div>
                <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">
                  Service Required
                </label>
                <select
                  value={form.service}
                  onChange={set('service')}
                  required
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-brand-blue outline-none transition cursor-pointer"
                >
                  <option value="">Select a service</option>
                  {['Residential Construction','Commercial Construction','Timber Supply','Roofing','Renovations','Interior Finishing','Project Management','Other'].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">
                  Estimated Budget (USD)
                </label>
                <select
                  value={form.budget}
                  onChange={set('budget')}
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-brand-blue outline-none transition cursor-pointer"
                >
                  <option value="">Select a range</option>
                  {['Under $5,000','$5,000 – $20,000','$20,000 – $100,000','$100,000+'].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">
                  Tell us about your project
                </label>
                <textarea
                  value={form.message}
                  onChange={set('message')}
                  rows={5}
                  required
                  placeholder="Scope, location, timeline..."
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:border-brand-blue outline-none transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="md:col-span-2 inline-flex justify-center items-center gap-2 rounded-full bg-gradient-brand text-white px-8 py-4 font-semibold shadow-luxe hover:scale-[1.02] transition-transform"
              >
                <Send className="h-4 w-4" /> Send via WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-luxe border border-gray-200">
              <iframe
                title="JABCON location"
                src="https://www.google.com/maps?q=Cnr+Robert+Mugabe+Road+Glenara+Avenue+Eastlea+Harare&output=embed"
                className="w-full h-[450px]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <span className="text-brand-red text-xs tracking-[0.3em] uppercase font-bold">FAQ</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold">Common questions.</h2>
          </Reveal>
          <div className="mt-12 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-6 flex items-center justify-between text-left"
                  >
                    <span className="font-display text-lg font-semibold">{f.q}</span>
                    {openFaq === i
                      ? <Minus className="h-5 w-5 text-brand-blue shrink-0" />
                      : <Plus  className="h-5 w-5 text-brand-blue shrink-0" />
                    }
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-6 text-gray-500 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
