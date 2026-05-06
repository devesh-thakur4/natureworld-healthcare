import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-emerald-50 py-xl mt-auto">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-xl">
          {/* Brand */}
          <div>
            <div className="text-lg font-bold text-emerald-900 mb-4">Natureworld</div>
            <p className="font-manrope text-sm text-stone-600 mb-4">
              The Sanctuary Path. Holistic recovery and clinical excellence for physical and mental wellness.
            </p>
          </div>
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-900 text-sm">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Home</Link>
              <Link to="/about" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">About Us</Link>
              <Link to="/services" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Our Services</Link>
              <Link to="/testimonials" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Testimonials</Link>
              <Link to="/contact" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Contact Us</Link>
            </div>
          </div>
          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-900 text-sm">Support</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Privacy Policy</a>
              <a href="#" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">Terms of Service</a>
              <a href="tel:+91XXXXXXXXXX" className="font-manrope text-sm text-stone-600 hover:text-emerald-700 transition-colors">
                Call Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-emerald-50 pt-md flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} Natureworld Healthcare Therapy Centre. All rights reserved.
          </p>
          <p className="text-sm text-stone-500">Sudamanagar, Indore, India</p>
        </div>
      </div>
    </footer>
  )
}
