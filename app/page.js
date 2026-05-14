import Link from 'next/link'
import { ArrowRight, ShieldCheck, Leaf, Truck, TrendingUp, Star } from 'lucide-react'

export const metadata = {
  title: 'RKP Agro Fresh – Bulk Vegetable Supplier Navi Mumbai',
  description:
    'RKP Agro Fresh is one of India\'s leading bulk vegetable suppliers delivering farm-fresh produce to Amazon Fresh, Blinkit, Flipkart and KisanKonnect.',
  keywords:
    'bulk vegetable supplier Mumbai, agro fresh wholesale, Navi Mumbai vegetable wholesaler, Blinkit supplier, Amazon Fresh produce India',
}

const stats = [
  { value: '4+', label: 'Major Platform Clients' },
  { value: '100%', label: 'Farm-Fresh Guarantee' },
  { value: '25+', label: 'Trusted Farmer Partners' },
  { value: '11–25', label: 'Team Members' },
]

const products = [
  {
    name: 'Cucumber Green',
    desc: 'Crisp, hydrating cucumbers sourced daily from trusted growers for bulk retail supply.',
    emoji: '🥒',
    bg: 'bg-green-50',
    border: 'border-green-100',
  },
  {
    name: 'Capsicum Green',
    desc: 'Premium quality bell peppers, carefully selected for size, colour, and freshness.',
    emoji: '🫑',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    name: 'Fresh Cabbage',
    desc: 'Tender, leafy cabbages harvested at peak freshness for bulk and quick-commerce supply.',
    emoji: '🥬',
    bg: 'bg-lime-50',
    border: 'border-lime-100',
  },
  {
    name: 'Seasonal Vegetables',
    desc: 'A rotating selection of seasonal produce delivered farm-fresh every morning.',
    emoji: '🌿',
    bg: 'bg-teal-50',
    border: 'border-teal-100',
  },
]

const reasons = [
  {
    icon: Leaf,
    title: 'Farm-to-Market Fresh',
    desc: 'Sourced directly from our network of trusted farmers – no middlemen, no delay.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic & Quality-Checked',
    desc: 'Every batch undergoes rigorous quality inspection before dispatch.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    desc: 'On-time delivery to your warehouse with modern cold-chain logistics.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Wholesale Pricing',
    desc: 'Best market rates without compromising quality or consistency.',
  },
]

const clients = [
  { name: 'Amazon Fresh', color: 'bg-orange-50 border-orange-100 text-orange-700' },
  { name: 'Blinkit', color: 'bg-yellow-50 border-yellow-100 text-yellow-700' },
  { name: 'Flipkart', color: 'bg-blue-50 border-blue-100 text-blue-700' },
  { name: 'KisanKonnect', color: 'bg-green-50 border-green-100 text-green-700' },
]

export default function HomePage() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-green-800">
        {/* dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        {/* decorative circles */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-green-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-green-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-green-500/20 text-green-200 border border-green-500/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 backdrop-blur-sm">
              <Star size={13} fill="currentColor" />
              India&apos;s Trusted Agro Supplier
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              Farm Fresh.
              <br />
              <span className="text-green-300">Delivered Fresh.</span>
            </h1>

            <p className="text-lg sm:text-xl text-green-100 leading-relaxed mb-10 max-w-2xl">
              RKP Agro Fresh supplies farm-fresh bulk vegetables directly to
              Amazon, Blinkit, Flipkart, and KisanKonnect — ensuring your
              customers always get the best.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold text-base transition-all shadow-xl hover:-translate-y-0.5"
              >
                Get a Quote <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold text-base transition-all backdrop-blur-sm"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────── */}
      <section className="bg-white py-14 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-extrabold text-green-700 mb-1">
                  {value}
                </div>
                <div className="text-gray-500 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ─────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              What We Supply
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              Our Products
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              From leafy greens to seasonal vegetables — we supply the freshest
              produce in bulk for India&apos;s top platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(({ name, desc, emoji, bg, border }) => (
              <div
                key={name}
                className={`rounded-2xl ${bg} border ${border} p-6 hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div className="text-5xl mb-4">{emoji}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              Our Advantage
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              Why Choose RKP Agro Fresh?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-4">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon className="text-green-700" size={24} />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients ──────────────────────────────────────────────── */}
      <section className="bg-green-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white">
              Trusted by India&apos;s Leading Brands
            </h2>
            <p className="mt-3 text-green-200 text-sm">
              Our produce powers the freshest quick-commerce platforms across India.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {clients.map(({ name }) => (
              <div
                key={name}
                className="bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl px-8 py-5 text-white font-bold text-lg hover:bg-white/20 transition-colors"
              >
                {name}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-green-300 hover:text-white font-semibold transition-colors text-sm"
            >
              View all clients <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Process Preview ──────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                How We Work
              </span>
              <h2 className="mt-2 text-4xl font-extrabold text-gray-900 mb-5">
                Farm-to-Market in 5 Steps
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our streamlined supply chain ensures every vegetable reaches you
                at peak freshness — from sourcing at trusted farms to last-mile
                delivery at your warehouse door.
              </p>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
              >
                See Our Process <ArrowRight size={16} />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                'Farmer Network & Sourcing',
                'On-Farm Quality Inspection',
                'Sorting, Grading & Packaging',
                'Cold-Chain Logistics',
                'On-Time Delivery to Your Warehouse',
              ].map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100"
                >
                  <div className="w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-gray-800 font-medium text-sm">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-5">
            Ready to Source Fresh?
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Get in touch with Rakesh Kumar Patel for bulk vegetable enquiries,
            pricing, and partnership opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-lg"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+918041012500"
              className="inline-flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-4 rounded-full font-bold text-base transition-all"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
