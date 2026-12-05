import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { CartProvider } from './context/CartContext'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import QrEntryPage from './pages/QrEntryPage'
import StagePlaceholderPage from './pages/StagePlaceholderPage'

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
            <Route
              path="/payment"
              element={
                <StagePlaceholderPage
                  stageLabel="Stage 4 · Coming Next"
                  title="Demo Payment & Order Confirmation"
                  description="Your checkout details and pickup slot are validated. The clearly labelled DEMO payment step and order token confirmation will be implemented in Stage 4 upon your approval."
                  backTo="/checkout"
                  backLabel="Back to Checkout"
                />
              }
            />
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
