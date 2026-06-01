'use client'
import { useState } from 'react'
import { Phone, MapPin, User, Send, CheckCircle } from 'lucide-react'

const contactDetails = [
  {
    icon: User,
    label: 'Contact Person',
    value: 'Rakesh Kumar Patel',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91-9321606123 / +91-8850577933',
    href: 'tel:+919321606123',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Gala no E716, Navi Mumbai – 400705, Maharashtra, India',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
    product: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate a short delay then show success
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <main className="pt-16 lg:pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">
              Contact Us
            </span>
            <h1 className="mt-3 text-5xl font-extrabold text-white leading-tight">
              Let&apos;s Talk Freshness
            </h1>
            <p className="mt-5 text-green-100 text-lg leading-relaxed">
              Interested in bulk vegetable supply, pricing, or partnership?
              Reach out to our team — we&apos;re ready to respond.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
                Get in Touch
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                For bulk vegetable enquiries, wholesale pricing, or to discuss
                a supply partnership, contact Rakesh Kumar Patel directly.
              </p>

              <div className="space-y-5 mb-10">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                  >
                    <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-green-700" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-gray-900 font-semibold hover:text-green-700 transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-gray-900 font-semibold">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick call CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919321606123"
                  className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg"
                >
                  <Phone size={16} /> +91-9321606123
                </a>
                <a
                  href="tel:+918850577933"
                  className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg"
                >
                  <Phone size={16} /> +91-8850577933
                </a>
              </div>

              {/* IndiaMART link */}
              <p className="mt-6 text-sm text-gray-400">
                Also listed on{' '}
                <a
                  href="https://www.indiamart.com/rkp-agro-fresh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  IndiaMART
                </a>
              </p>
            </div>

            {/* Form */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                    Enquiry Received!
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                    Thank you for reaching out. Rakesh Kumar Patel will get back
                    to you shortly. For urgent enquiries, call{' '}
                    <a
                      href="tel:+919321606123"
                      className="text-green-700 font-semibold"
                    >
                      +91-9321606123
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-6">
                    Send an Enquiry
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Ajay Sharma"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                        Company / Organisation
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                        Product Enquiry
                      </label>
                      <select
                        name="product"
                        value={form.product}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all bg-white"
                      >
                        <option value="">Select a product…</option>
                        <option>Cucumber Green</option>
                        <option>Capsicum Green</option>
                        <option>Fresh Cabbage</option>
                        <option>Seasonal Vegetables</option>
                        <option>Mixed / Multiple Products</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                        Message / Requirements
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your bulk requirements, quantity, delivery location…"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white px-6 py-4 rounded-xl font-bold text-sm transition-all"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Enquiry
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-400 text-center">
                      We typically respond within 24 hours on business days.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Map placeholder ───────────────────────────────────────── */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm" style={{ height: '340px' }}>
            <iframe
              title="RKP Agro Fresh Location – Navi Mumbai"
              src="https://maps.google.com/maps?q=Navi+Mumbai+400705+Maharashtra+India&output=embed&z=13"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-xs text-gray-400 text-center">
            Gala no E716, Navi Mumbai – 400705, Maharashtra, India
          </p>
        </div>
      </section>
    </main>
  )
}
