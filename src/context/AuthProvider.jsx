import React, { useState } from 'react'
import { AuthContext } from './AuthContext'
import { useSelector } from 'react-redux'

const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)

  
  const users = useSelector(state => state.bank.users)

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser(user)
      return true
    }
    return false
  }

  const logout = () => {
    setCurrentUser(null)
  }

  
  const liveCurrentUser = users.find(u => u.id === currentUser?.id) || null

  return (
    <AuthContext.Provider value={{ currentUser: liveCurrentUser, login, logout, users }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
