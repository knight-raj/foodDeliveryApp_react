
import React, { useContext, useEffect, useState } from 'react'
import "./Navbar.css"
import { assets } from '../../assets/assets'
import { Link, useLocation } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const SECTION_MENU = {
  '#explore-menu': 'menu',
  '#app-download': 'mobile-app',
  '#footer': 'contact-us'
}

const Navbar = ({ setShowLogin }) => {

  // The active item follows the URL, so it is always Home on first load
  const location = useLocation()
  const { pathname, hash } = location
  const menu = pathname === '/' ? (SECTION_MENU[hash] || 'home') : ''

  // Mobile menu: closes whenever a link is followed
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => setMenuOpen(false), [location])

  const { getTotalCartAmount } = useContext(StoreContext)

  return (
    <div className='navbar'>

      <Link to='/'>
        <img src={assets.logo} alt='Logo' className='logo' />
      </Link>

      <ul id='navbar-menu' className={`navbar-menu ${menuOpen ? 'open' : ''}`}>

        <Link
          to="/"
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/#explore-menu"
          className={menu === "menu" ? "active" : ""}
        >
          Menu
        </Link>

        <Link
          to="/#app-download"
          className={menu === "mobile-app" ? "active" : ""}
        >
          Mobile-app
        </Link>

        <Link
          to="/#footer"
          className={menu === "contact-us" ? "active" : ""}
        >
          Contact us
        </Link>

      </ul>

      <div className='navbar-right'>

        <img src={assets.search_icon} alt='Search' />

        <div className="navbar-search-icon">
          <Link to={'/cart'}>
            <img src={assets.basket_icon} alt='Cart' />
          </Link>

          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>

        <button onClick={() => setShowLogin(true)}>
          Sign In
        </button>

        <button
          type='button'
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label='Menu'
          aria-expanded={menuOpen}
          aria-controls='navbar-menu'
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </div>
  )
}

export default Navbar
