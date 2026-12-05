import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  QrCode,
  Search,
  Sparkles,
  Timer,
  Utensils,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../components/common/Badge'
import FoodCard from '../components/menu/FoodCard'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData'
import { CANTEEN_STATUS } from '../data/pickupSlots'

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Pick Your Meal Fast',
    description:
      'Browse breakfast, bowls, snacks, and drinks with live prep times before your break begins.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Lock a Pickup Window',
    description:
      'Choose Express ASAP or a 15-minute slot between lectures and complete the demo checkout.',
    icon: Timer,
  },
  {
    step: '03',
    title: 'Walk Up & Collect',
    description:
      'Show your digital pickup token at the Express Counter—no standing in crowded canteen queues.',
    icon: CheckCircle2,
  },
]

export default function HomePage() {
  const popularItems = MENU_ITEMS.filter((item) => item.isPopular).slice(0, 4)
  const browseCategories = MENU_CATEGORIES.filter((cat) => cat.id !== 'all')

  return (
    <div className="space-y-16 pb-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-cream-200 bg-gradient-to-br from-cream-100 via-cream-50 to-canteen-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-canteen-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-amber-200/35 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="emerald">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open Now · {CANTEEN_STATUS.hoursLabel}
              </Badge>
              <Badge variant="orange">
                <Clock className="h-3 w-3" />
                Avg Wait: ~{CANTEEN_STATUS.currentAvgWaitMinutes} mins
              </Badge>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-espresso-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Fresh campus meals,{' '}
              <span className="text-canteen-600">zero canteen wait.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-espresso-700 sm:text-lg">
              Pre-order hot dosas, bowls, rolls, and cold coffee right from
              class. Pick your collection slot and grab your tray straight from
              the Express Counter.
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-2xl bg-canteen-600 px-6 py-3.5 text-sm font-bold text-white shadow-warm-md transition hover:bg-canteen-700"
              >
                Explore Food Menu
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/qr?zone=Main-Lobby-QR"
                className="inline-flex items-center gap-2 rounded-2xl border border-canteen-200 bg-white px-5 py-3.5 text-sm font-bold text-espresso-900 shadow-warm-sm transition hover:border-canteen-300 hover:bg-canteen-50"
              >
                <QrCode className="h-4 w-4 text-canteen-600" />
                QR Express Entry
              </Link>
            </div>

            {/* Live Metrics Strip */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 rounded-2xl border border-cream-200 bg-white/85 p-3.5 shadow-warm-sm backdrop-blur-sm">
              <div>
                <p className="text-lg font-extrabold text-espresso-900 sm:text-xl">
                  {CANTEEN_STATUS.activeCounters}
                </p>
                <p className="text-xs font-medium text-espresso-500">
                  Express Counters
                </p>
              </div>
              <div className="border-x border-cream-200 px-3">
                <p className="text-lg font-extrabold text-canteen-600 sm:text-xl">
                  ~{CANTEEN_STATUS.currentAvgWaitMinutes} min
                </p>
                <p className="text-xs font-medium text-espresso-500">
                  Live Prep Time
                </p>
              </div>
              <div className="pl-2">
                <p className="text-lg font-extrabold text-espresso-900 sm:text-xl">
                  {CANTEEN_STATUS.ordersInQueue}
                </p>
                <p className="text-xs font-medium text-espresso-500">
                  Orders Cooking
                </p>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-cream-200 bg-white p-5 shadow-warm-lg sm:p-6">
              <div className="flex items-center justify-between border-b border-cream-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-canteen-600">
                    Express Pickup Pass Preview
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-espresso-900">
                    Token #CZW-204
                  </h2>
                </div>
                <Badge variant="emerald">Ready in 6m</Badge>
              </div>

              <div className="mt-4 space-y-3 rounded-2xl bg-cream-100/80 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-espresso-700">
                    1× Paneer Tikka Rice Bowl
                  </span>
                  <span className="font-bold text-espresso-900">₹135</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-espresso-700">
                    1× Thick Campus Cold Coffee
                  </span>
                  <span className="font-bold text-espresso-900">₹65</span>
                </div>
                <div className="flex items-center justify-between border-t border-cream-300/70 pt-2.5 text-xs font-semibold text-espresso-700">
                  <span>Pickup Window</span>
                  <span className="text-canteen-700">12:15 PM – 12:30 PM</span>
                </div>
              </div>

              {/* QR Express Shortcut inside Preview */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-canteen-200 bg-canteen-50/70 p-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-canteen-600 shadow-warm-sm">
                    <QrCode className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-espresso-900">
                      Scanning from a campus table?
                    </p>
                    <p className="text-[11px] text-espresso-700">
                      QR entry skips straight into today&apos;s live menu.
                    </p>
                  </div>
                </div>
                <Link
                  to="/qr?zone=Preview-QR"
                  className="shrink-0 rounded-xl bg-canteen-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-canteen-700"
                >
                  Open Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Zero Wait Works */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <Badge variant="cream">
              <Sparkles className="h-3 w-3 text-canteen-600" />
              Built for Short Lecture Breaks
            </Badge>
            <h2 className="mt-2 text-2xl font-extrabold text-espresso-900 sm:text-3xl">
              Three steps to beat the lunch rush
            </h2>
          </div>
          <Link
            to="/track"
            className="text-sm font-bold text-canteen-700 hover:underline"
          >
            Check an active order token →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-cream-200 bg-white p-6 shadow-warm-sm transition hover:border-canteen-200 hover:shadow-warm-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-canteen-100 text-canteen-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-cream-300">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-espresso-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso-700">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Quick Category Shortcuts */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-espresso-900 sm:text-3xl">
              Browse by Category
            </h2>
            <p className="mt-1 text-sm text-espresso-700">
              Jump straight to what you&apos;re craving right now.
            </p>
          </div>
          <Link
            to="/menu"
            className="hidden text-sm font-bold text-canteen-700 hover:underline sm:inline-block"
          >
            View full menu →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {browseCategories.map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${category.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-cream-200 bg-white p-4 shadow-warm-sm transition hover:-translate-y-0.5 hover:border-canteen-300 hover:bg-canteen-50/60 hover:shadow-warm-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream-100 text-2xl transition group-hover:bg-white">
                {category.emoji}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-espresso-900">
                  {category.label}
                </p>
                <p className="text-xs font-medium text-canteen-700">
                  Order now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular on Campus */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="orange">
              <Flame className="h-3 w-3" />
              Student Favorites
            </Badge>
            <h2 className="mt-2 text-2xl font-extrabold text-espresso-900 sm:text-3xl">
              Popular on Campus Today
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-4 py-2 text-sm font-bold text-espresso-900 shadow-warm-sm transition hover:border-canteen-300 hover:bg-canteen-50"
          >
            <Utensils className="h-4 w-4 text-canteen-600" />
            See All {MENU_ITEMS.length} Items
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* QR Code Entry Callout Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-canteen-200 bg-gradient-to-r from-canteen-600 to-canteen-500 p-6 text-white shadow-warm-lg sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
              <QrCode className="h-3.5 w-3.5" />
              Instant Campus QR Flow
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Scan any canteen table QR to open the menu directly
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-canteen-50">
              QR posters across the library, hostel blocks, and food court route
              students straight to <code className="rounded bg-white/15 px-1.5 py-0.5 text-xs">/qr</code>{' '}
              and land immediately on the live menu with your pickup zone saved.
            </p>
          </div>

          <Link
            to="/qr?zone=Food-Court-Table-08"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-cream-50 px-5 py-3.5 text-sm font-extrabold text-canteen-700 shadow-md transition hover:bg-white"
          >
            <QrCode className="h-4 w-4" />
            Test QR Menu Entry
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
