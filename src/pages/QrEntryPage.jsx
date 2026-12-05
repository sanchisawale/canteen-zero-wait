import { QrCode } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/useCart'

/**
 * QR-code landing route (`/qr` or `/qr?zone=...`):
 * Records the scanned campus zone and immediately redirects into the Menu.
 */
export default function QrEntryPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { recordQrEntry } = useCart()

  const zone = searchParams.get('zone') || 'Campus QR Point'

  useEffect(() => {
    recordQrEntry({ zone })
    navigate(`/menu?entry=qr&zone=${encodeURIComponent(zone)}`, {
      replace: true,
    })
  }, [zone, recordQrEntry, navigate])

  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-canteen-100 text-canteen-600">
        <QrCode className="h-7 w-7 animate-pulse" />
      </div>
      <h1 className="mt-4 text-xl font-extrabold text-espresso-900">
        Opening Canteen Menu...
      </h1>
      <p className="mt-1 text-sm text-espresso-700">
        QR Zone detected: <span className="font-semibold">{zone}</span>
      </p>
    </div>
  )
}
