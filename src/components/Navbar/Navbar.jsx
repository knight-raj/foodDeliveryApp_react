
import React, { useContext } from 'react'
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
  const { pathname, hash } = useLocation()
  const menu = pathname === '/' ? (SECTION_MENU[hash] || 'home') : ''

  const { getTotalCartAmount } = useContext(StoreContext)

  return (
    <div className='navbar'>

      <Link to='/'>
        <img src={assets.logo} alt='Logo' className='logo' />
      </Link>

      <ul className='navbar-menu'>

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

      </div>
    </div>
  )
}

export default Navbar
