import Link from 'next/link'
import Image from 'next/image'
import { Phone, MapPin, User, Leaf } from 'lucide-react'

const quickLinks = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/process', 'Our Process'],
  ['/clients', 'Our Clients'],
  ['/contact', 'Contact Us'],
]

const products = [
  'Cucumber Green',
  'Capsicum Green',
  'Fresh Cabbage',
  'Seasonal Vegetables',
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image
              src="/logo.jpeg"
              alt="RKP Agro Fresh"
              width={160}
              height={55}
              className="h-12 w-auto object-contain mb-4 brightness-200 saturate-0"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
              One of India&apos;s leading bulk vegetable suppliers and wholesalers,
              delivering farm-fresh produce to Amazon Fresh, Blinkit, Flipkart
              &amp; KisanKonnect.
            </p>
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
              <Leaf size={16} />
              RKP Agro Fresh – Supplying Freshness to India&apos;s Leading Brands
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-green-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-green-400 mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-green-400 mt-0.5 shrink-0" />
                <span>Gala no E716, Navi Mumbai – 400705, Maharashtra, India</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Phone size={16} className="text-green-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+919321606123" className="text-gray-400 hover:text-white transition-colors">
                    +91-9321606123
                  </a>
                  <a href="tel:+918850577933" className="text-gray-400 hover:text-white transition-colors">
                    +91-8850577933
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <User size={16} className="text-green-400 shrink-0" />
                <span>Rakesh Kumar Patel</span>
              </li>
            </ul>

            <div className="mt-6">
              <a
                href="tel:+919321606123"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
              >
                <Phone size={14} />
                Call Us Now
              </a>
            </div>
          </div>
        </div>

        {/* Products strip */}
        <div className="border-t border-gray-800 pt-8 pb-6">
          <p className="text-gray-600 text-xs uppercase tracking-widest mb-3">
            Our Products
          </p>
          <div className="flex flex-wrap gap-2">
            {products.map((p) => (
              <span
                key={p}
                className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-full"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} RKP Agro Fresh. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">
            Navi Mumbai, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  )
}
