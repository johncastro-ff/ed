import React, { createContext, useContext, useEffect, useState } from 'react'
import authService from '../services/auth'

type AuthContextType = {
  user: any | null
  loading: boolean
  login: (email: string, password: string) => Promise<any>
  register: (payload: { email: string; username: string; password: string; password_confirm: string }) => Promise<any>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(authService.getStoredUser())
  const [loading, setLoading] = useState<boolean>(!user)

  useEffect(() => {
    let mounted = true
    async function init() {
      try {
        const current = await authService.fetchCurrentUser()
        if (mounted) setUser(current)
      } catch (err) {
        // try to refresh token — fetchCurrentUser already attempts refresh via fetchWithAuth
        setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    init()
    return () => { mounted = false }
  }, [])

  async function login(email: string, password: string) {
    const u = await authService.login(email, password)
    setUser(u)
    return u
  }

  async function register(payload: { email: string; username: string; password: string; password_confirm: string }) {
    const u = await authService.register(payload)
    setUser(u)
    return u
  }

  function logout() {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
