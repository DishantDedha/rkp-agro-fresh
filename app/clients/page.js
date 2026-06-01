import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Our Clients – RKP Agro Fresh',
  description:
    'RKP Agro Fresh proudly supplies bulk fresh vegetables to Amazon Fresh, Blinkit, Flipkart, Swiggy, Zomato, BigBasket, Zepto, TATA and many more.',
}

const clients = [
  {
    name: 'Amazon Fresh',
    logo: '/logos/amazon.svg',
    category: 'E-Commerce',
    desc: 'Supplying fresh, graded bulk vegetables that meet Amazon\'s stringent quality and listing standards for their grocery delivery platform.',
  },
  {
    name: 'Flipkart',
    logo: '/logos/flipkart.svg',
    category: 'E-Commerce',
    desc: 'Delivering wholesale quantities of seasonal vegetables to meet Flipkart Grocery\'s national distribution needs.',
  },
  {
    name: 'Swiggy',
    logo: '/logos/swiggy.svg',
    category: 'Quick Commerce',
    desc: 'Providing daily farm-fresh produce for Swiggy\'s Instamart dark stores across Mumbai and surrounding areas.',
  },
  {
    name: 'Zomato',
    logo: '/logos/zomato.svg',
    category: 'Quick Commerce',
    desc: 'Partnering for bulk vegetable supply to support Zomato\'s food delivery and quick grocery operations.',
  },
  {
    name: 'Blinkit',
    logo: '/logos/blinkit.svg',
    category: 'Quick Commerce',
    desc: 'Early morning sourcing and same-day dispatch keeps Blinkit\'s dark stores stocked with the freshest vegetables.',
  },
  {
    name: 'Zepto',
    logo: '/logos/zepto.svg',
    category: 'Quick Commerce',
    desc: 'Supplying Zepto\'s rapid delivery network with farm-fresh produce, packed and ready for instant dispatch.',
  },
  {
    name: 'BigBasket',
    logo: '/logos/bigbasket.svg',
    category: 'Online Grocery',
    desc: 'A trusted supply partner for BigBasket\'s vast online grocery catalogue, delivering consistent quality at scale.',
  },
  {
    name: 'Ninjacart',
    logo: '/logos/ninjacart.svg',
    category: 'Agri Supply Chain',
    desc: 'Collaborating with Ninjacart to strengthen the farm-to-business supply chain across Maharashtra.',
  },
  {
    name: 'Country Delight',
    logo: '/logos/countrydelight.svg',
    category: 'Farm-to-Home',
    desc: 'Supplying fresh, chemical-free vegetables aligned with Country Delight\'s commitment to natural produce.',
  },
  {
    name: 'TATA',
    logo: '/logos/tata.svg',
    category: 'Retail & Hospitality',
    desc: 'Delivering premium bulk vegetables to TATA\'s retail and hospitality operations demanding the highest standards.',
  },
  {
    name: 'Reliance',
    logo: '/logos/reliance.svg',
    category: 'Retail',
    desc: 'Supplying Reliance Fresh and Smart stores with farm-fresh vegetables across the Mumbai metro region.',
  },
  {
    name: 'Star Bazaar',
    logo: '/logos/starbazaar.svg',
    category: 'Retail',
    desc: 'A regular bulk supplier to Star Bazaar supermarkets, ensuring consistent shelf availability of fresh produce.',
  },
  {
    name: 'TAJ Hotels',
    logo: '/logos/taj.svg',
    category: 'Hospitality',
    desc: 'Providing the finest quality vegetables to TAJ Hotels\' kitchens — where freshness and premium grade are non-negotiable.',
  },
  {
    name: 'ISKCON',
    logo: '/logos/iskcon.svg',
    category: 'Religious & Community',
    desc: 'Supplying fresh, sattvic vegetables for ISKCON\'s prasadam kitchens, supporting community feeding initiatives.',
  },
]

const categories = [...new Set(clients.map((c) => c.category))]

const benefits = [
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
              Trusted by India&apos;s Top Brands
            </h1>
            <p className="mt-5 text-green-100 text-lg leading-relaxed">
              From quick-commerce giants to luxury hotels and community
              kitchens — our produce powers{' '}
              <span className="font-bold text-white">15+ leading organisations</span>{' '}
              across India.
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats strip ──────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '15+', label: 'Clients & Partners' },
              { value: '6', label: 'Sectors Served' },
              { value: '100%', label: 'On-Time Supply' },
              { value: '35+', label: 'Team Members' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-extrabold text-green-700">{value}</div>
                <div className="text-gray-500 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Logo Grid ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              Who We Supply
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              Our Client Portfolio
            </h2>
            <p className="mt-4 text-gray-500 text-sm max-w-xl mx-auto">
              A diverse mix of e-commerce, quick-commerce, retail, hospitality,
              and community organisations — all united by one standard: freshness.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {clients.map(({ name, logo, category }) => (
              <div
                key={name}
                className="group bg-white rounded-2xl border border-gray-100 p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="w-full h-14 flex items-center justify-center">
                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    width={160}
                    height={56}
                    className="max-h-12 w-auto object-contain"
                    unoptimized
                  />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                  {category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Detailed Cards ───────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              Partnership Details
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              How We Work With Each Client
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map(({ name, logo, category, desc }) => (
              <div
                key={name}
                className="rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all bg-white hover:border-green-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-12 flex items-center justify-start shrink-0">
                    <Image
                      src={logo}
                      alt={`${name} logo`}
                      width={160}
                      height={56}
                      className="max-h-10 w-auto object-contain"
                      unoptimized
                    />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm leading-tight">
                      {name}
                    </p>
                    <p className="text-[10px] text-green-600 font-semibold uppercase tracking-widest">
                      {category}
                    </p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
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
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-gray-100 shadow-sm"
                >
                  <CheckCircle size={18} className="text-green-600 shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{benefit}</span>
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
            fresh, reliable, and competitively priced bulk vegetables, let&apos;s talk.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold transition-all"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+919321606123"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold transition-all"
            >
              Call +91-9321606123
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
