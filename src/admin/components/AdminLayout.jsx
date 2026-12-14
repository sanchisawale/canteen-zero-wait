
export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-cream-50 text-espresso-900">
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
