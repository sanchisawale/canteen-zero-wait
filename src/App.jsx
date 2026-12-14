import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { CartProvider } from './context/CartContext'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import QrEntryPage from './pages/QrEntryPage'
import StagePlaceholderPage from './pages/StagePlaceholderPage'
import PaymentPage from './pages/PaymentPage'
import ConfirmationPage from './pages/ConfirmationPage'
import AdminPage from './admin/pages/AdminPage'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/qr" element={<QrEntryPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment/:orderId" element={<PaymentPage />} />
            <Route path="/confirmation/:orderId" element={<ConfirmationPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route
              path="/track"
              element={
                <StagePlaceholderPage
                  stageLabel="Upcoming Stage"
                  title="Live Order Tracking"
                  description="Token lookup and step-by-step preparation progress tracking will be built in the upcoming stages."
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </CartProvider>
    </BrowserRouter>
  )
}
