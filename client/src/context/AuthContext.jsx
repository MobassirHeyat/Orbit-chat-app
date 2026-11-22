/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)
const STORAGE_KEY = 'chat-current-user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
  }, [])

  const login = useCallback(async (credentials) => {
    setLoading(true)
    setError('')
    try {
      const nextUser = await api.login(credentials)
      persistUser(nextUser)
      return nextUser
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [persistUser])

  const register = useCallback(async (details) => {
    setLoading(true)
    setError('')
    try {
      const nextUser = await api.register(details)
      persistUser(nextUser)
      return nextUser
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [persistUser])

  const updateProfile = useCallback((updates) => {
    const nextUser = { ...user, ...updates }
    persistUser(nextUser)
  }, [persistUser, user])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({ user, loading, error, login, register, logout, updateProfile }),
    [user, loading, error, login, register, logout, updateProfile],
  )
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
