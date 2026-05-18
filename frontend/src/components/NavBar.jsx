import { useState, useContext, useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { useAuth } from '../context/AuthContext'

const NavBar = () => {
  const [visible, setVisible] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { setShowSearch, cartItems } = useContext(ShopContext)
  const { user, isAuthenticated, logout } = useAuth()

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const cartCount = Object.values(cartItems).reduce((count, sizes) => {
    return count + Object.values(sizes).reduce((sum, qty) => sum + qty, 0)
  }, 0)

  const navLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 text-sm ${isActive ? 'text-[#FF6B6B]' : 'text-gray-700'}`

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to='/'>
        <img src={assets.logo} className='w-44' alt='Trendora Logo' />
      </Link>

      <ul className='hidden sm:flex gap-5'>
        <NavLink to='/' className={navLinkClass}>
          <p>HOME</p>
        </NavLink>
        <NavLink to='/collection' className={navLinkClass}>
          <p>COLLECTION</p>
        </NavLink>
        <NavLink to='/about' className={navLinkClass}>
          <p>ABOUT</p>
        </NavLink>
        <NavLink to='/contact' className={navLinkClass}>
          <p>CONTACT</p>
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={() => setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt='Search Icon' />

        <div className='relative' ref={dropdownRef}>
          <div 
            className='cursor-pointer' 
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <img src={assets.profile_icon} className='w-5' alt='Profile Icon' />
          </div>
          {dropdownOpen && (
            <div className='absolute right-0 top-full mt-2 w-48 rounded-3xl border border-gray-200 bg-white py-3 text-gray-500 shadow-lg z-50'>
              {isAuthenticated ? (
                <>
                  <div className='px-5 py-3 text-left text-sm text-gray-700 border-b border-gray-100'>
                    Hello, {user?.name || 'User'}
                  </div>
                  <Link
                    to='/profile'
                    className='w-full block px-5 py-2 text-left text-sm hover:text-[#FF6B6B]'
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to='/orders'
                    className='w-full block px-5 py-2 text-left text-sm hover:text-[#FF6B6B]'
                    onClick={() => setDropdownOpen(false)}
                  >
                    Orders
                  </Link>
                  <button
                    className='w-full px-5 py-2 text-left text-sm hover:text-[#FF6B6B]'
                    onClick={() => {
                      logout()
                      setDropdownOpen(false)
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link 
                  to='/login' 
                  className='w-full px-5 py-2 text-left text-sm hover:text-[#FF6B6B] block'
                  onClick={() => setDropdownOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          )}
        </div>

        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} alt='Cart Icon' className='w-5' />
          {cartCount > 0 && (
            <p className='absolute -right-2 -bottom-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] text-white'>
              {cartCount}
            </p>
          )}
        </Link>

        <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt='Menu Icon' />
      </div>

      <div className={`fixed inset-y-0 right-0 z-50 overflow-hidden bg-white transition-all duration-300 ${visible ? 'w-full' : 'w-0'}`}>
        <div className='flex h-full flex-col text-gray-600'>
          <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-4 cursor-pointer'>
            <img src={assets.dropdown_icon} className='h-4 rotate-180' alt='Back Icon' />
            <p>Back</p>
          </div>
          <NavLink onClick={() => setVisible(false)} className='py-4 pl-6 border-t border-gray-100 text-sm' to='/'>HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-4 pl-6 border-t border-gray-100 text-sm' to='/collection'>COLLECTION</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-4 pl-6 border-t border-gray-100 text-sm' to='/about'>ABOUT</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-4 pl-6 border-t border-gray-100 text-sm' to='/contact'>CONTACT</NavLink>
        </div>
      </div>
    </div>
  )
}

export default NavBar