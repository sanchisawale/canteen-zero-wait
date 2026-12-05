import { Menu, QrCode, ShoppingBag, UtensilsCrossed, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/useCart'
import { CANTEEN_STATUS } from '../../data/pickupSlots'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/track', label: 'Track Order' },
]

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const linkClassName = ({ isActive }) =>
    `rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-canteen-100 text-canteen-800'
        : 'text-espresso-700 hover:bg-cream-100 hover:text-espresso-900'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/90 bg-cream-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-canteen-500"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-canteen-500 to-canteen-700 text-white shadow-warm-sm">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-espresso-900 sm:text-lg">
              Canteen Zero Wait
            </span>
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-espresso-500 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {CANTEEN_STATUS.canteenName} · ~{CANTEEN_STATUS.currentAvgWaitMinutes}m wait
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={linkClassName}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            to="/qr?zone=Campus-Table"
            className="hidden items-center gap-1.5 rounded-xl border border-canteen-200 bg-canteen-50 px-3 py-2 text-xs font-bold text-canteen-800 transition hover:bg-canteen-100 sm:inline-flex"
            title="QR Express Entry — Jump straight to Menu"
          >
            <QrCode className="h-4 w-4 text-canteen-600" />
            QR Entry
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-xl bg-canteen-600 px-3.5 py-2 text-sm font-bold text-white shadow-warm-sm transition hover:bg-canteen-700"
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Tray</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-canteen-700">
              {totalItems}
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream-200 bg-white text-espresso-800 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileMenuOpen(false)}
                className={linkClassName}
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/qr?zone=Mobile-QR"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl border border-canteen-200 bg-canteen-50 px-3.5 py-2.5 text-sm font-bold text-canteen-800"
            >
              <QrCode className="h-4 w-4 text-canteen-600" />
              QR Express Entry (Open Menu)
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
