import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  MapPin,
  Search,
  Package,
  Thermometer,
  Truck,
  CheckCircle,
} from 'lucide-react'

export const metadata = {
  title: 'Our Process – RKP Agro Fresh',
  description:
    'Discover how RKP Agro Fresh ensures farm-to-market freshness through our 5-step supply chain — from farmer sourcing to last-mile delivery.',
}

const steps = [
  {
    icon: MapPin,
    step: '01',
    title: 'Farmer Network & Sourcing',
    desc: 'We maintain a strong, trusted network of farmers across Maharashtra and beyond. Our sourcing team visits farms regularly to establish direct partnerships, negotiate fair pricing, and plan harvest schedules aligned with our delivery commitments.',
    highlights: [
      'Direct farm partnerships',
      'Pre-planned harvest schedules',
      'Fair pricing for farmers',
    ],
  },
  {
    icon: Search,
    step: '02',
    title: 'On-Farm Quality Inspection',
    desc: "Before any produce leaves the farm, our quality inspectors assess size, colour, ripeness, and overall condition. We reject any batch that doesn't meet our strict standards — ensuring only the best reaches our clients.",
    highlights: [
      'Visual grading at harvest',
      'Hygiene checks',
      'Batch rejection for substandard produce',
    ],
  },
  {
    icon: Package,
    step: '03',
    title: 'Sorting, Grading & Packaging',
    desc: 'Accepted produce is transported to our facility in Navi Mumbai, where it is cleaned, sorted by size and grade, and packed in hygienic, tamper-proof packaging optimised for shelf life and presentation.',
    highlights: [
      'Size and grade sorting',
      'Hygienic facility',
      'Optimised packaging for shelf life',
    ],
  },
  {
    icon: Thermometer,
    step: '04',
    title: 'Cold-Chain Logistics',
    desc: 'Temperature-controlled storage and transport are critical to maintaining freshness. Our cold-chain logistics system ensures vegetables are kept at optimal temperatures from our facility right up to the point of delivery.',
    highlights: [
      'Temperature-controlled storage',
      'Cold-chain transport vehicles',
      'Minimal transit time',
    ],
  },
  {
    icon: Truck,
    step: '05',
    title: 'On-Time Delivery',
    desc: 'We deliver directly to your warehouse or fulfilment centre, on schedule, every time. Our logistics team coordinates delivery windows with your operations team to ensure seamless inbound receiving.',
    highlights: [
      'Direct warehouse delivery',
      'Scheduled delivery windows',
      'Real-time coordination',
    ],
  },
]

const principles = [
  { title: 'Zero Middlemen', desc: 'Direct from farmer to your facility — shorter chain, fresher produce.' },
  { title: 'Consistent Standards', desc: 'The same quality benchmarks, every single delivery, no exceptions.' },
  { title: 'Sustainable Sourcing', desc: 'We work with farmers who use responsible agricultural practices.' },
  { title: 'Transparency', desc: 'Full traceability from farm to delivery note — know exactly where your produce comes from.' },
]

export default function ProcessPage() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">
              Our Process
            </span>
            <h1 className="mt-3 text-5xl font-extrabold text-white leading-tight">
              Farm-to-Market in 5 Steps
            </h1>
            <p className="mt-5 text-green-100 text-lg leading-relaxed">
              Every vegetable we supply goes through a carefully managed supply
              chain designed to preserve freshness, ensure hygiene, and deliver
              on time — every time.
            </p>
          </div>
        </div>
      </section>

      {/* ── Process Image ────────────────────────────────────────── */}
      <section className="bg-white pt-16 pb-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <Image
              src="/process.PNG"
              alt="RKP Agro Fresh supply chain process overview"
              width={1200}
              height={600}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <p className="mt-3 text-center text-xs text-gray-400">
            Our end-to-end farm-to-market supply chain
          </p>
        </div>
      </section>

      {/* ── Steps ────────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {steps.map(({ icon: Icon, step, title, desc, highlights }, i) => (
              <div
                key={step}
                className={`flex flex-col lg:flex-row gap-8 items-start ${
                  i % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Number + Icon */}
                <div className="flex-shrink-0 flex flex-col items-center gap-3">
                  <div className="w-20 h-20 bg-green-700 rounded-2xl flex items-center justify-center shadow-lg shadow-green-200">
                    <Icon className="text-white" size={32} />
                  </div>
                  <span className="text-4xl font-black text-gray-100 select-none">
                    {step}
                  </span>
                </div>

                {/* Content */}
                <div className="bg-gray-50 rounded-2xl p-8 flex-1 border border-gray-100">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{desc}</p>
                  <ul className="space-y-2">
                    {highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-sm text-gray-700 font-medium"
                      >
                        <CheckCircle size={16} className="text-green-600 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Principles ───────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">
              Our Commitments
            </span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">
              Principles Behind Every Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={20} className="text-green-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-green-900 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Interested in Working With Us?
          </h2>
          <p className="text-green-200 mb-8 leading-relaxed">
            Let&apos;s discuss your bulk vegetable requirements and how RKP Agro
            Fresh can become your trusted supply partner.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-7 py-3.5 rounded-full font-bold transition-all"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3.5 rounded-full font-semibold transition-all"
            >
              Our Clients
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
