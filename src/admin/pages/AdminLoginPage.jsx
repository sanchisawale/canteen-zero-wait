
import { useState } from 'react'
import { LockKeyhole, ShieldCheck } from 'lucide-react'

export default function AdminLoginPage({ onLogin }) {
  const [adminKey, setAdminKey] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!adminKey.trim()) return

    onLogin(adminKey.trim())
  }

  return (
    <div className="mx-auto mt-16 max-w-md rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
        <ShieldCheck size={28} />
      </div>

      <h1 className="text-2xl font-bold">Admin Access</h1>
      <p className="mt-2 text-sm text-stone-500">
        Enter your admin access key to manage canteen orders.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Admin API Key
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-stone-200 px-3">
            <LockKeyhole size={18} className="text-stone-400" />
            <input
              type="password"
              value={adminKey}
              onChange={(event) => setAdminKey(event.target.value)}
              placeholder="Enter admin key"
              className="w-full bg-transparent py-3 outline-none"
              autoComplete="off"
              required
            />
          </div>
        </label>

        <button
          type="submit"
          className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Access Dashboard
        </button>
      </form>

      <p className="mt-5 text-xs text-stone-400">
        Demo admin access. Keep your key private.
      </p>
    </div>
  )
}
