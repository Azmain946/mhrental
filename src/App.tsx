import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ScrollToTop } from './components/ScrollToTop'
import { BookingProvider } from './context/BookingContext'
import { About } from './pages/About'
import { Admin } from './pages/Admin'
import { Bookings } from './pages/Bookings'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Services } from './pages/Services'
import { TripDetail } from './pages/TripDetail'

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell" id="top">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trip/:id" element={<TripDetail />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </BookingProvider>
  )
}
