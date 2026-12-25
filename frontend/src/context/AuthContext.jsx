import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('qa_token')
    if (!token) { setLoading(false); return }
    api.me()
      .then(({ user }) => setUser(user))
      .catch(() => localStorage.removeItem('qa_token'))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const data = await api.login({ email, password })
    localStorage.setItem('qa_token', data.token)
    setUser(data.user)
    return data.user
  }

  const signup = async (payload) => {
    const data = await api.signup(payload)
    localStorage.setItem('qa_token', data.token)
    setUser(data.user)
    return data.user
  }

  const logout = async () => {
    try { await api.logout() } catch { /* token may be expired; clear anyway */ }
    localStorage.removeItem('qa_token')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
