
import { useLocation } from 'react-router-dom'
import CartDrawer from '../cart/CartDrawer'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout({ children }) {
  const location = useLocation()

  // Admin pages use their own layout.
  if (location.pathname.startsWith('/admin')) {
    return children
  }

  // Normal student pages.
  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-espresso-900">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
