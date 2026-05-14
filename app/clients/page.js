import Link from 'next/link'
import { ArrowRight, CheckCircle, ShoppingBag, Zap, ShoppingCart, Sprout } from 'lucide-react'

export const metadata = {
  title: 'Our Clients – RKP Agro Fresh',
  description:
    'RKP Agro Fresh proudly supplies bulk fresh vegetables to Amazon Fresh, Blinkit, Flipkart and KisanKonnect — India\'s leading retail and quick-commerce platforms.',
}

const clients = [
  {
    name: 'Amazon Fresh',
    icon: ShoppingBag,
    tagline: 'India\'s Largest E-Commerce Grocery',
    color: 'border-orange-200 bg-orange-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    desc: 'Amazon Fresh is one of India\'s most widely used grocery delivery services, trusted by millions of customers for quality and reliability. RKP Agro Fresh supplies Amazon with fresh, graded vegetables that meet their stringent quality standards and listing requirements.',
    needs: [
      'Consistent grading and size uniformity',
      'Hygienic packaging with shelf-life labels',
      'Reliable bulk supply on scheduled days',
    ],
  },
  {
    name: 'Blinkit',
    icon: Zap,
    tagline: 'India\'s Leading Quick-Commerce Platform',
    color: 'border-yellow-200 bg-yellow-50',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    desc: 'Blinkit (formerly Grofers) delivers groceries in minutes, demanding produce that is fresh enough to go straight from delivery to the consumer\'s table. Our early morning sourcing and dispatch model ensures Blinkit\'s dark stores are always stocked with the freshest vegetables.',
    needs: [
      'Same-day sourcing and dispatch',
      'Dark-store ready packaging',
      'High-volume daily supply',
    ],
  },
  {
    name: 'Flipkart Grocery',
    icon: ShoppingCart,
    tagline: 'Trusted Grocery Arm of Flipkart',
    color: 'border-blue-200 bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    desc: 'Flipkart Grocery reaches customers across India with a broad selection of fresh produce. RKP Agro Fresh partners with Flipkart to supply wholesale quantities of seasonal vegetables, meeting their national distribution and quality benchmarks.',
    needs: [
      'Nationwide supply consistency',
      'Bulk wholesale quantities',
      'Seasonal produce planning',
    ],
  },
  {
    name: 'KisanKonnect',
    icon: Sprout,
    tagline: 'Connecting Farmers to Consumers',
    color: 'border-green-200 bg-green-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    desc: 'KisanKonnect is a farmer-forward marketplace that brings fresh produce closer to consumers. Our shared values of supporting the farming community and delivering authentic fresh produce make RKP Agro Fresh a natural fit as their supply partner.',
    needs: [
      'Farmer-sourced authenticity',
      'Transparent supply chain',
      'Competitive wholesale pricing',
    ],
  },
]

const partnerBenefits = [
  'Dedicated account manager',
  'Flexible delivery scheduling',
  'Competitive wholesale pricing',
  'Quality assurance documentation',
  'Cold-chain compliant packaging',
  'Scalable supply volumes',
]

export default function ClientsPage() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">
              Our Clients
            </span>
            <h1 className="mt-3 text-5xl font-extrabold text-white leading-tight">
              Trusted by India&apos;s Top Platforms
            </h1>
            <p className="mt-5 text-green-100 text-lg leading-relaxed">
              From quick-commerce giants to national e-grocery players, our
              produce powers some of India&apos;s most recognised brands — a
              testament to our quality, consistency, and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* ── Client Cards ─────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {clients.map(
              ({ name, icon: Icon, tagline, color, iconBg, iconColor, desc, needs }) => (
                <div
                  key={name}
                  className={`rounded-2xl border-2 ${color} p-8 hover:shadow-lg transition-all`}
                >
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <div
                      className={`w-16 h-16 ${iconBg} rounded-2xl flex items-center justify-center shrink-0`}
                    >
                      <Icon className={iconColor} size={28} />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h2 className="text-2xl font-extrabold text-gray-900">
                          {name}
                        </h2>
                        <span className="text-xs bg-white border border-gray-200 text-gray-500 px-3 py-1 rounded-full font-medium">
                          {tagline}
                        </span>
                      </div>

                      <p className="text-gray-600 leading-relaxed mb-5 text-sm">
                        {desc}
                      </p>

                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                          What We Deliver for {name}
                        </p>
                        <ul className="space-y-1.5">
                          {needs.map((need) => (
                            <li
                              key={need}
                              className="flex items-center gap-2 text-sm text-gray-700"
                            >
                              <CheckCircle size={15} className="text-green-600 shrink-0" />
                              {need}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── Partner Benefits ─────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                Why Partner With Us
              </span>
              <h2 className="mt-2 text-4xl font-extrabold text-gray-900 mb-5">
                What Every Client Gets
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                When you partner with RKP Agro Fresh, you&apos;re not just buying
                vegetables — you&apos;re getting a reliable supply partner committed
                to your operational success.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
              >
                Become a Partner <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partnerBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-gray-100 shadow-sm"
                >
                  <CheckCircle size={18} className="text-green-600 shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">
                    {benefit}
                  </span>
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
            Join Our Growing Client List
          </h2>
          <p className="text-green-200 mb-8 leading-relaxed">
            We&apos;re always open to new partnerships. If your business requires
            fresh, reliable, and competitively priced bulk vegetables, let&apos;s
            talk.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold transition-all"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+918041012500"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold transition-all"
            >
              Call +91-8041012500
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
