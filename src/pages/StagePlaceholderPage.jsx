import { ArrowLeft, QrCode } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import Badge from '../components/common/Badge'
import { useCart } from '../context/useCart'

export default function StagePlaceholderPage({ title, description, stageLabel }) {
  const [searchParams] = useSearchParams()
  const { qrContext } = useCart()
  const category = searchParams.get('category')
  const entry = searchParams.get('entry')

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-cream-200 bg-white p-8 shadow-warm-md">
        <Badge variant="orange">{stageLabel || 'Next Stage'}</Badge>
        <h1 className="mt-3 text-3xl font-extrabold text-espresso-900">{title}</h1>
        <p className="mt-2 text-base leading-relaxed text-espresso-700">
          {description}
        </p>

        {(entry === 'qr' || qrContext) && (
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
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-canteen-600 px-5 py-3 text-sm font-bold text-white shadow-warm-sm transition hover:bg-canteen-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
