import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-[10px] border-b border-emerald-50 dark:border-stone-800 shadow-[0_4px_20px_rgba(27,67,50,0.15)]">
      <nav className="flex justify-between items-center max-w-[1200px] mx-auto px-8 h-20 relative">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tighter text-emerald-900 font-h2">
          Natureworld
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-md items-center">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'font-manrope tracking-tight text-sm font-medium text-emerald-900 border-b-2 border-emerald-900 pb-1'
                  : 'font-manrope tracking-tight text-sm font-medium text-stone-500 hover:text-emerald-700 transition-colors'
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="flex items-center gap-sm">
          <span className="hidden md:block material-symbols-outlined text-emerald-900 cursor-pointer p-2 rounded-full hover:bg-emerald-50/50">
            calendar_today
          </span>
          <Link
            to="/contact"
            className="hidden md:block bg-primary-container text-on-primary-container px-md py-sm rounded-lg font-label-caps text-label-caps hover:bg-secondary hover:text-white transition-all active:scale-95"
          >
            Book Appointment
          </Link>
          {/* Hamburger */}
          <button
            id="mobile-menu-btn"
            className="md:hidden material-symbols-outlined text-emerald-900 text-3xl"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? 'close' : 'menu'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden w-full bg-white border-b border-emerald-50 shadow-lg flex flex-col p-4 gap-4">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'font-manrope tracking-tight text-sm font-medium text-emerald-900'
                  : 'font-manrope tracking-tight text-sm font-medium text-stone-500'
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="bg-primary-container text-on-primary-container px-md py-sm rounded-lg font-label-caps text-label-caps w-full mt-2 text-center"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  )
}
