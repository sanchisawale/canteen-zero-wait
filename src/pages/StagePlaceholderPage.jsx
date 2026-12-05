import { ArrowLeft, Info, QrCode } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import Badge from '../components/common/Badge'
import { useCart } from '../context/useCart'
import { formatCurrency } from '../data/menuData'

export default function StagePlaceholderPage({
  title,
  description,
  stageLabel,
  backTo = '/',
  backLabel = 'Back to Homepage',
}) {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const { qrContext } = useCart()
  const category = searchParams.get('category')
  const entry = searchParams.get('entry')
  const checkoutPreview = location.state?.checkoutPreview

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-cream-200 bg-white p-8 shadow-warm-md">
        <Badge variant="orange">{stageLabel || 'Next Stage'}</Badge>
        <h1 className="mt-3 text-3xl font-extrabold text-espresso-900">{title}</h1>
        <p className="mt-2 text-base leading-relaxed text-espresso-700">
          {description}
        </p>

        {checkoutPreview && (
          <div className="mt-6 space-y-3 rounded-2xl border border-cream-200 bg-cream-100/70 p-5 text-sm">
            <div className="flex items-center gap-2 font-bold text-espresso-900">
              <Info className="h-4 w-4 text-canteen-600" />
              <span>Validated Checkout Details (Not Confirmed Yet)</span>
            </div>
            <div className="grid gap-2 text-espresso-700 sm:grid-cols-2">
              <p>
                <span className="font-semibold text-espresso-900">Student:</span>{' '}
                {checkoutPreview.studentName} ({checkoutPreview.studentId})
              </p>
              <p>
                <span className="font-semibold text-espresso-900">
                  Pickup Slot:
                </span>{' '}
                {checkoutPreview.pickupSlot?.label}
              </p>
              <p>
                <span className="font-semibold text-espresso-900">Items:</span>{' '}
                {checkoutPreview.itemCount}
              </p>
              <p>
                <span className="font-semibold text-espresso-900">
                  Total Due at Payment:
                </span>{' '}
                <span className="font-extrabold text-canteen-700">
                  {formatCurrency(checkoutPreview.finalTotal)}
                </span>
              </p>
            </div>
            <p className="text-xs text-espresso-500">
              No payment has been simulated and no order token has been generated.
              Stage 4 will add the clearly labelled DEMO payment step.
            </p>
          </div>
        )}

        {(entry === 'qr' || qrContext) && !checkoutPreview && (
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <QrCode className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              QR Entry Active — routed directly to Menu from{' '}
              <strong>{qrContext?.zone || 'Campus QR'}</strong>.
            </span>
          </div>
        )}

        {category && (
          <p className="mt-4 text-sm font-semibold text-canteen-700">
            Selected category shortcut: <span className="capitalize">{category}</span>
          </p>
        )}

        <div className="mt-8">
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 rounded-xl bg-canteen-600 px-5 py-3 text-sm font-bold text-white shadow-warm-sm transition hover:bg-canteen-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}
