import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ApiError, api, type AuthUser, type LoginAccessProfile } from '../services/api'

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  login: (email: string, password: string, profile: LoginAccessProfile) => Promise<void>
  register: (input: Parameters<typeof api.register>[0]) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const loadCurrentUser = useCallback(async () => {
    try {
      setUser(await api.currentUser())
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadCurrentUser()
    const expireSession = () => {
      api.clearAiConfiguration()
      setUser(null)
    }
    window.addEventListener('cmiap:session-expired', expireSession)
    return () => window.removeEventListener('cmiap:session-expired', expireSession)
  }, [loadCurrentUser])

  const login = useCallback(async (email: string, password: string, profile: LoginAccessProfile) => {
    api.clearAiConfiguration()
    await api.login(email, password, profile)
    try {
      setUser(await api.currentUser())
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        throw new Error(
          'O login foi aceito, mas o navegador não conseguiu validar a sessão. Reinicie o backend e confirme COOKIE_SECURE=false e COOKIE_SAME_SITE=Lax no ambiente local.',
        )
      }
      throw error
    }
  }, [])

  const register = useCallback(async (input: Parameters<typeof api.register>[0]) => {
    await api.register(input)
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } finally {
      api.clearAiConfiguration()
      setUser(null)
    }
  }, [])

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
  return context
}
