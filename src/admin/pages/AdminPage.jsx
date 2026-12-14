
import { useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import AdminLoginPage from './AdminLoginPage'
import AdminDashboard from './AdminDashboard'

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState('')

  function handleLogout() {
    setAdminKey('')
  }

  return (
    <AdminLayout>
      {adminKey ? (
        <AdminDashboard
          adminKey={adminKey}
          onLogout={handleLogout}
        />
      ) : (
        <AdminLoginPage onLogin={setAdminKey} />
      )}
    </AdminLayout>
  )
}