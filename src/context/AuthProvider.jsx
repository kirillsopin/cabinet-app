import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import useLocalStorage from '../hooks/useLocalStorage'
import { getMe, loginRequest, refreshRequest } from '../api/authApi'
import { request } from '../api/request'

export function AuthProvider({ children }) {
  const [token, setToken] = useLocalStorage('cabinet_access_token', '')
  const [refreshToken, setRefreshToken] = useLocalStorage('cabinet_refresh_token', '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionMessage, setSessionMessage] = useState('')

  const logout = useCallback((message = '') => {
    setToken('')
    setRefreshToken('')
    setUser(null)
    setSessionMessage(message)
  }, [setToken, setRefreshToken])

  const login = useCallback(async (username, password) => {
    const data = await loginRequest(username, password)
    const { accessToken, refreshToken: newRefreshToken, ...userData } = data
    setToken(accessToken)
    setRefreshToken(newRefreshToken)
    setUser(userData)
    setSessionMessage('')
    return userData
  }, [setToken, setRefreshToken])

  const refreshSession = useCallback(async () => {
    if (!refreshToken) throw new Error('Немає токена оновлення')
    const fresh = await refreshRequest(refreshToken)
    setToken(fresh.accessToken)
    setRefreshToken(fresh.refreshToken)
    return fresh.accessToken
  }, [refreshToken, setToken, setRefreshToken])

  const authRequest = useCallback(async (path, options = {}) => {
    try {
      return await request(path, { ...options, token })
    } catch (error) {
      if (error.status !== 401) throw error
      try {
        const freshToken = await refreshSession()
        return await request(path, { ...options, token: freshToken })
      } catch {
        logout('Сесія завершилась. Увійдіть знову.')
        throw new Error('Сесія завершилась. Увійдіть знову.')
      }
    }
  }, [token, refreshSession, logout])

  useEffect(() => {
    let active = true

    async function restoreSession() {
      if (!token) {
        if (active) setLoading(false)
        return
      }

      try {
        const currentUser = await getMe(token)
        if (active) setUser(currentUser)
      } catch (error) {
        if (error.status === 401 && refreshToken) {
          try {
            const fresh = await refreshRequest(refreshToken)
            const currentUser = await getMe(fresh.accessToken)
            if (active) {
              setToken(fresh.accessToken)
              setRefreshToken(fresh.refreshToken)
              setUser(currentUser)
            }
          } catch {
            if (active) logout('Сесія завершилась. Увійдіть знову.')
          }
        } else if (active) {
          logout()
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    restoreSession()
    return () => { active = false }
  }, []) // Перевірка збереженої сесії виконується один раз під час запуску.

  const value = useMemo(() => ({
    token, refreshToken, user, isAuth: Boolean(token && user), loading,
    login, logout, authRequest, sessionMessage, setSessionMessage,
  }), [token, refreshToken, user, loading, login, logout, authRequest, sessionMessage])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
