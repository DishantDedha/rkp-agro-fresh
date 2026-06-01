import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShieldCheck, Leaf, Truck, TrendingUp, Star } from 'lucide-react'

export const metadata = {
  title: 'RKP Agro Fresh – Bulk Vegetable Supplier Navi Mumbai',
  description:
    'RKP Agro Fresh is one of India\'s leading bulk vegetable suppliers delivering farm-fresh produce to Amazon Fresh, Blinkit, Flipkart, Swiggy, Zomato and more.',
  keywords:
    'bulk vegetable supplier Mumbai, agro fresh wholesale, Navi Mumbai vegetable wholesaler, Blinkit supplier, Amazon Fresh produce India',
}

const stats = [
  { value: '15+', label: 'Major Clients' },
  { value: '100%', label: 'Best Quality' },
  { value: '100%', label: 'On-Time Supply' },
  { value: '35+', label: 'Team Members' },
]

/* ── Vegetables ──────────────────────────────────────────────────── */

const dailyVeg = [
  { name: 'Tomato',       hindi: 'Tamatar',      img: '/vegetables/tomato.jpg'      },
  { name: 'Onion',        hindi: 'Pyaz',         img: '/vegetables/onion.jpg'       },
  { name: 'Potato',       hindi: 'Aloo',         img: '/vegetables/potato.jpg'      },
  { name: 'Garlic',       hindi: 'Lehsun',       img: '/vegetables/garlic.jpg'      },
  { name: 'Green Chilli', hindi: 'Hari Mirch',   img: '/vegetables/chilli.jpg'      },
  { name: 'Cucumber',     hindi: 'Kheera',       img: '/vegetables/cucumber.jpg'    },
  { name: 'Capsicum',     hindi: 'Shimla Mirch', img: '/vegetables/capsicum.jpg'    },
  { name: 'Carrot',       hindi: 'Gajar',        img: '/vegetables/carrot.jpg'      },
  { name: 'Ginger',       hindi: 'Adrak',        img: '/vegetables/ginger.jpg'      },
  { name: 'Cabbage',      hindi: 'Patta Gobhi',  img: '/vegetables/cabbage.jpg'     },
]

const seasonalVeg = [
  { name: 'Cauliflower',  hindi: 'Phool Gobhi',  img: '/vegetables/cauliflower.jpg' },
  { name: 'Brinjal',      hindi: 'Baingan',      img: '/vegetables/brinjal.jpg'     },
  { name: 'Lady Finger',  hindi: 'Bhindi',       img: '/vegetables/okra.jpg'        },
  { name: 'Bitter Gourd', hindi: 'Karela',       img: null, emoji: '🥒', bg: 'bg-lime-50'   },
  { name: 'Bottle Gourd', hindi: 'Lauki',        img: '/vegetables/bottlegourd.jpg' },
  { name: 'Pumpkin',      hindi: 'Kaddu',        img: '/vegetables/pumpkin.jpg'     },
  { name: 'Green Peas',   hindi: 'Matar',        img: '/vegetables/peas.jpg'        },
  { name: 'Corn',         hindi: 'Makka',        img: null, emoji: '🌽', bg: 'bg-yellow-50' },
]

function VegCard({ name, hindi, img, emoji, bg }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
      {img ? (
        <div className="relative h-36 w-full">
          <Image
            src={img}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw"
          />
        </div>
      ) : (
        <div className={`h-36 w-full ${bg} flex items-center justify-center text-6xl`}>
          {emoji}
        </div>
      )}
      <div className="p-3 text-center">
        <p className="font-bold text-gray-900 text-sm">{name}</p>
        <p className="text-gray-400 text-xs mt-0.5">{hindi}</p>
      </div>
    </div>
  )
}

/* ── Why Choose Us ───────────────────────────────────────────────── */

const reasons = [
  { icon: Leaf,        title: 'Farm-to-Market Fresh',         desc: 'Sourced directly from our network of trusted farmers – no middlemen, no delay.' },
  { icon: ShieldCheck, title: '100% Best Quality',            desc: 'Every batch undergoes rigorous quality inspection before dispatch. Zero compromise.' },
  { icon: Truck,       title: '100% On-Time Supply',          desc: 'On-time delivery to your warehouse with modern cold-chain logistics, always.' },
  { icon: TrendingUp,  title: 'Competitive Wholesale Pricing', desc: 'Best market rates without compromising on quality or consistency.' },
]

const clients = ['Amazon Fresh', 'Blinkit', 'Swiggy', 'Zomato', 'Flipkart', 'BigBasket', 'Zepto', 'KisanKonnect', 'Ninjacart', 'TATA', 'Reliance', 'Star Bazaar', 'TAJ Hotels', 'Country Delight', 'ISKCON']

export default function HomePage() {
  return (
    <main className="pt-16 lg:pt-20">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-green-800">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '36px 36px' }}
        />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-green-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-green-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-green-500/20 text-green-200 border border-green-500/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 backdrop-blur-sm">
              <Star size={13} fill="currentColor" />
              India&apos;s Trusted Agro Supplier
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              Farm Fresh.<br />
              <span className="text-green-300">Delivered Fresh.</span>
            </h1>
            <p className="text-lg sm:text-xl text-green-100 leading-relaxed mb-10 max-w-2xl">
              RKP Agro Fresh supplies daily &amp; seasonal farm-fresh vegetables in bulk
              to Amazon, Blinkit, Swiggy, Zomato, TAJ Hotels, TATA and 15+ more
              leading brands across India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold text-base transition-all shadow-xl hover:-translate-y-0.5">
                Get a Quote <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold text-base transition-all backdrop-blur-sm">
                Learn More
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── Bold Statement (Khushi-style) ─────────────────────────── */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-snug">
            We, <span className="text-green-700">RKP Agro Fresh</span> are one of
            India&apos;s leading{' '}
            <span className="text-green-700">
              Bulk Vegetable Suppliers &amp; Wholesalers
            </span>
            , delivering farm-fresh produce directly to top companies and
            online marketplaces across India.
          </p>
          <p className="mt-8 text-lg sm:text-xl font-semibold text-gray-600">
            Call us @{' '}
            <a
              href="tel:+919321606123"
              className="text-green-600 font-bold hover:underline"
            >
              +91 9321606123
            </a>
            {' / '}
            <a
              href="tel:+918850577933"
              className="text-green-600 font-bold hover:underline"
            >
              +91 8850577933
            </a>
          </p>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────── */}
      <section className="bg-white py-14 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-extrabold text-green-700 mb-1">{value}</div>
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
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">What We Supply</span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">Our Products</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Daily essentials and seasonal produce — all farm-fresh, quality-checked, and ready for bulk supply to your platform.
            </p>
          </div>

          {/* Daily Vegetables */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-green-700 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                Daily Vegetables
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {/* mobile: horizontal snap-slider  |  sm+: grid */}
            <div className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 sm:grid sm:grid-cols-3 sm:overflow-visible sm:snap-none md:grid-cols-4 lg:grid-cols-5 sm:pb-0">
              {dailyVeg.map((v) => (
                <div key={v.name} className="snap-start shrink-0 w-40 sm:w-auto">
                  <VegCard {...v} />
                </div>
              ))}
            </div>
          </div>

          {/* Seasonal Vegetables */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-amber-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                Seasonal Vegetables
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {/* mobile: horizontal snap-slider  |  sm+: grid */}
            <div className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 sm:grid sm:grid-cols-3 sm:overflow-visible sm:snap-none md:grid-cols-4 lg:grid-cols-5 sm:pb-0">
              {seasonalVeg.map((v) => (
                <div key={v.name} className="snap-start shrink-0 w-40 sm:w-auto">
                  <VegCard {...v} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Our Advantage</span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">Why Choose RKP Agro Fresh?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-4">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon className="text-green-700" size={24} />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{title}</h3>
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
            <h2 className="text-3xl font-extrabold text-white">Trusted by India&apos;s Leading Brands</h2>
            <p className="mt-3 text-green-200 text-sm">Our produce powers India&apos;s top quick-commerce, retail, and hospitality brands.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {clients.map((name) => (
              <div key={name} className="bg-white/10 border border-white/20 backdrop-blur-sm rounded-xl px-5 py-2.5 text-white font-semibold text-sm hover:bg-white/20 transition-colors">
                {name}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/clients" className="inline-flex items-center gap-2 text-green-300 hover:text-white font-semibold transition-colors text-sm">
              See all clients &amp; partnerships <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Process Preview ──────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">How We Work</span>
              <h2 className="mt-2 text-4xl font-extrabold text-gray-900 mb-5">Farm-to-Market in 5 Steps</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our streamlined supply chain ensures every vegetable reaches you at peak freshness — from sourcing at trusted farms to on-time delivery at your warehouse.
              </p>
              <Link href="/process" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all">
                See Our Process <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-3">
              {['Farmer Network & Sourcing', 'On-Farm Quality Inspection', 'Sorting, Grading & Packaging', 'Cold-Chain Logistics', 'On-Time Delivery to Your Warehouse'].map((step, i) => (
                <div key={step} className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 shadow-sm border border-gray-100">
                  <div className="w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</div>
                  <span className="text-gray-800 font-medium text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-5">Ready to Source Fresh?</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Get in touch with Rakesh Kumar Patel for bulk vegetable enquiries, pricing, and partnership opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-lg">
              Contact Us <ArrowRight size={18} />
            </Link>
            <a href="tel:+919321606123" className="inline-flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-4 rounded-full font-bold text-base transition-all">
              +91 9321606123
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
