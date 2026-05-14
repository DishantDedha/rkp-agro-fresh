import Link from 'next/link'
import { ArrowRight, CheckCircle, Users, Leaf, Award } from 'lucide-react'

export const metadata = {
  title: 'About Us – RKP Agro Fresh',
  description:
    'Learn about RKP Agro Fresh — one of India\'s leading bulk vegetable suppliers based in Navi Mumbai, supplying Amazon Fresh, Blinkit, Flipkart and more.',
}

const values = [
  {
    icon: Leaf,
    title: 'Freshness First',
    desc: 'We never compromise on freshness. Every vegetable is sourced and dispatched within hours of harvest.',
  },
  {
    icon: Award,
    title: 'Quality Commitment',
    desc: 'Rigorous quality checks at every stage — from farm sourcing to final delivery at your doorstep.',
  },
  {
    icon: Users,
    title: 'Farmer Partnership',
    desc: 'We work hand-in-hand with a trusted network of farmers, ensuring fair pricing and sustainable practices.',
  },
  {
    icon: CheckCircle,
    title: 'Reliability',
    desc: 'Consistent supply, on-time delivery, and full transparency — that\'s the RKP promise.',
  },
]

const milestones = [
  {
    year: 'Founded',
    desc: 'RKP Agro Fresh was established with a vision to bridge the gap between farmers and major retail platforms.',
  },
  {
    year: 'Growth',
    desc: 'Expanded our farmer network and supply capacity to meet the growing demand from quick-commerce players.',
  },
  {
    year: 'Today',
    desc: 'Supplying to Amazon Fresh, Blinkit, Flipkart, and KisanKonnect from our base in Navi Mumbai.',
  },
]

export default function AboutPage() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">
              About Us
            </span>
            <h1 className="mt-3 text-5xl font-extrabold text-white leading-tight">
              Supplying Freshness to India&apos;s Leading Brands
            </h1>
            <p className="mt-5 text-green-100 text-lg leading-relaxed">
              At RKP Agro Fresh, we take pride in being one of India&apos;s leading
              bulk vegetable suppliers and wholesalers, delivering farm-fresh
              produce directly to major businesses and online marketplaces.
            </p>
          </div>
        </div>
      </section>

      {/* ── Story ────────────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                Our Story
              </span>
              <h2 className="mt-2 text-4xl font-extrabold text-gray-900 mb-6">
                From Farm to India&apos;s Biggest Platforms
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At <strong className="text-gray-900">RKP Agro Fresh</strong>,
                  we take pride in being one of India&apos;s leading bulk vegetable
                  suppliers and wholesalers, delivering farm-fresh produce
                  directly to major businesses and online marketplaces such as{' '}
                  <strong className="text-gray-900">
                    Amazon, Blinkit, Flipkart, and KisanKonnect
                  </strong>.
                </p>
                <p>
                  With a strong network of trusted farmers and modern supply
                  chain systems, we ensure that every vegetable we supply is{' '}
                  <strong className="text-gray-900">
                    fresh, hygienic, and sustainably sourced
                  </strong>. Our focus on quality and reliability has made us a
                  preferred partner for top companies that demand excellence and
                  consistency in every delivery.
                </p>
                <p>
                  From fresh leafy greens to seasonal vegetables, RKP Agro
                  Fresh guarantees farm-to-market freshness at competitive
                  wholesale prices — ensuring your customers always get the best.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
                >
                  Partner With Us <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Stats card */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: '4+', label: 'Major Platform Clients', bg: 'bg-green-50 border-green-100' },
                { value: '11–25', label: 'Team Members', bg: 'bg-emerald-50 border-emerald-100' },
                { value: '25+', label: 'Farmer Partners', bg: 'bg-lime-50 border-lime-100' },
                { value: '100%', label: 'Fresh Produce Guarantee', bg: 'bg-teal-50 border-teal-100' },
              ].map(({ value, label, bg }) => (
                <div
                  key={label}
                  className={`${bg} border rounded-2xl p-6 text-center`}
                >
                  <div className="text-3xl font-extrabold text-green-800 mb-1">
                    {value}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              What Drives Us
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-green-700" size={22} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey ──────────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              Our Journey
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              How We Got Here
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-green-100 hidden sm:block" />
            <div className="space-y-8">
              {milestones.map(({ year, desc }, i) => (
                <div key={year} className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 relative">
                    {i + 1}
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 flex-1 border border-gray-100">
                    <div className="text-green-700 font-bold text-sm mb-1">
                      {year}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-green-900 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Become a Partner
          </h2>
          <p className="text-green-200 mb-8 leading-relaxed">
            Join the growing list of India&apos;s top companies that trust RKP Agro
            Fresh for consistent, fresh, and competitively priced bulk produce.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold transition-all"
            >
              Get in Touch <ArrowRight size={18} />
            </Link>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold transition-all"
            >
              See Our Process
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
