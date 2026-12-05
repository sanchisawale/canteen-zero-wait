import { Clock, MapPin, QrCode, UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CANTEEN_STATUS } from '../../data/pickupSlots'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-cream-200 bg-cream-100/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-canteen-600 text-white">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-extrabold text-espresso-900">
              Canteen Zero Wait
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-espresso-700">
            Campus pre-ordering and smart pickup slots so students never spend
            lunch break stuck in line.
          </p>
        </div>

        <div className="space-y-2 text-sm text-espresso-700">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-espresso-500">
            Campus Canteen Info
          </h3>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-canteen-600" />
            {CANTEEN_STATUS.canteenName} · Ground Floor Block B
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-canteen-600" />
            Mon – Sat · {CANTEEN_STATUS.hoursLabel}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-espresso-500">
            Quick Student Links
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 font-semibold text-canteen-700">
            <Link to="/menu" className="hover:underline">
              Browse Menu
            </Link>
            <Link to="/track" className="hover:underline">
              Track Order
            </Link>
            <Link to="/qr?zone=Footer-QR" className="inline-flex items-center gap-1 hover:underline">
              <QrCode className="h-3.5 w-3.5" />
              QR Menu Entry
            </Link>
          </div>
          <p className="pt-1 text-xs text-espresso-500">
            Student Frontend Preview · Sample canteen data
          </p>
        </div>
      </div>
    </footer>
  )
}
