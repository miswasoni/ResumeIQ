/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

function readStoredUser() {
  const storedUser = localStorage.getItem('resumeiq_user')
  if (!storedUser) return null

  try {
    return JSON.parse(storedUser)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)
  const [loading, setLoading] = useState(false)

  const persistSession = useCallback((payload) => {
    localStorage.setItem('resumeiq_token', payload.token)
    localStorage.setItem('resumeiq_user', JSON.stringify(payload.user))
    setUser(payload.user)
  }, [])

  const login = useCallback(async (credentials) => {
    setLoading(true)
    try {
      const { data } = await authService.login(credentials)
      persistSession(data)
      return data
    } finally {
      setLoading(false)
    }
  }, [persistSession])

  const register = useCallback(async (details) => {
    setLoading(true)
    try {
      const { data } = await authService.register(details)
      persistSession(data)
      return data
    } finally {
      setLoading(false)
    }
  }, [persistSession])

  const logout = useCallback(() => {
    localStorage.removeItem('resumeiq_token')
    localStorage.removeItem('resumeiq_user')
    setUser(null)
  }, [])

  const updateLocalProfile = useCallback((profile) => {
    setUser((current) => {
      const updated = { ...current, ...profile }
      localStorage.setItem('resumeiq_user', JSON.stringify(updated))
      return updated
    })
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      updateLocalProfile,
      isAuthenticated: Boolean(localStorage.getItem('resumeiq_token')),
    }),
    [user, loading, login, register, logout, updateLocalProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
