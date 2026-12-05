import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { CartProvider } from './context/CartContext'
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
            <Route
              path="/checkout"
              element={
                <StagePlaceholderPage
                  stageLabel="Upcoming Stage"
                  title="Pickup Time Selection & Demo Payment"
                  description="Pickup slot selection, student details, and the clearly labelled DEMO payment step will be built after the Menu stage."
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
