import React, { useContext } from 'react'
import './css/Header.css'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const { currentUser, logout } = useContext(AuthContext)
  const nav = useNavigate()

  const handleLogout = () => {
    logout()
    nav('/')
  }

  return (
    <header className='bankHeader'>
      <section className='bankHeaderInner'>
        <div className='bankHeaderLeft'>
          <h1 className='bankHeaderLogo'>The Curve Bank</h1>
        </div>
        <div className='bankHeaderRight'>
          {/* ✅ shows logged in user name */}
          <span className='bankHeaderUser'>
            {currentUser ? currentUser.name : 'Guest'}
          </span>
          <button className='bankHeaderLogout' onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>
    </header>
  )
}

export default Header