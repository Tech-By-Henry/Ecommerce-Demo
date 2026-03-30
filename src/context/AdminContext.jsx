import { useEffect, useState } from 'react'
import {
  clearAdminSession as clearAdminSessionStorage,
  getAdminSession,
  saveAdminSession,
} from '../utils/storage'
import { AdminContext } from './admin-context'

export function AdminProvider({ children }) {
  const [session, setSession] = useState(() => getAdminSession())

  useEffect(() => {
    if (session) {
      saveAdminSession(session)
      return
    }

    clearAdminSessionStorage()
  }, [session])

  function login({ email }) {
    const nextSession = {
      email: email.trim().toLowerCase(),
      role: 'admin',
      loggedInAt: new Date().toISOString(),
    }

    setSession(nextSession)
    return nextSession
  }

  function logout() {
    setSession(null)
  }

  return (
    <AdminContext.Provider
      value={{
        adminSession: session,
        isAuthenticated: Boolean(session),
        login,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}
