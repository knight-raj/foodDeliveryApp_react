
import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import LoginPopup from './components/LoginPopup/LoginPopup'

const App = () => {

  const [showLogin, setShowLogin] = useState(false)
  const location = useLocation()

  // Handle scrolling when navigating to hash sections
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.slice(1)

      let cancelled = false
      const scrollToSection = () => {
        if (cancelled) return
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }

      // Wait for the Home page to render before scrolling
      requestAnimationFrame(() => {
        scrollToSection()

        // A web font arriving mid-scroll moves the section, so align once more
        if (document.fonts?.status === 'loading') {
          document.fonts.ready.then(scrollToSection)
        }
      })

      return () => { cancelled = true }
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }, [location])

  return (
    <>
      {showLogin && (
        <LoginPopup setShowLogin={setShowLogin} />
      )}

      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
    </>
  )
}

export default App
