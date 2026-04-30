import React, { useState, useContext } from 'react'
import "../components/css/Login.css"
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { FaUser, FaLock } from 'react-icons/fa'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [remember, setRemember] = useState(false)
  const { login } = useContext(AuthContext)
  const nav = useNavigate()

  const handleLogin = () => {
    if (email && password) {
      const success = login(email, password)
      if (success) {
        nav('/dashboard')
      } else {
        setError('Invalid email or password')
      }
    } else {
      setError('Please fill in all fields')
    }
  }

  return (
    <div className='loginWrapper'>
      <div className='loginCard'>
        <h2 className='loginTitle'>Login</h2>

        {error && <p className='loginError'>{error}</p>}

        <div className='loginInputGroup'>
          <FaUser className='loginIcon' />
          <input
            className='loginInput'
            type='text'
            placeholder='Username'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className='loginInputGroup'>
          <FaLock className='loginIcon' />
          <input
            className='loginInput'
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className='loginRemember'>
          <input
            type='checkbox'
            checked={remember}
            onChange={() => setRemember(!remember)}
            className='loginCheckbox'
          />
          <span>Remember me</span>
        </div>

        <button className='loginBtn' onClick={handleLogin}>
          LOG IN
        </button>

        <p className='loginForgot'>Forget Password</p>

        <p className='loginSignup'>
          Not a member? <span className='loginSignupLink'>Sign up now</span>
        </p>
      </div>
    </div>
  )
}

export default Login