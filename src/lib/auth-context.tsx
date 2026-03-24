"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { MockUser, UserRole } from "./types"

const DEMO_USERS: Record<UserRole, MockUser> = {
  admin: {
    id: "s12",
    name: "佐々木 健",
    email: "sasaki@dreamhealth.jp",
    role: "admin",
    department: "管理部",
  },
  staff: {
    id: "s5",
    name: "林 由美",
    email: "hayashi@dreamhealth.jp",
    role: "staff",
    department: "内科",
  },
}

interface AuthContextType {
  user: MockUser | null
  role: UserRole | null
  login: (role: UserRole) => void
  logout: () => void
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  login: () => {},
  logout: () => {},
  isAdmin: false,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)

  useEffect(() => {
    const saved = sessionStorage.getItem("dh-role")
    if (saved === "admin" || saved === "staff") {
      setUser(DEMO_USERS[saved])
    }
  }, [])

  const login = (role: UserRole) => {
    sessionStorage.setItem("dh-role", role)
    setUser(DEMO_USERS[role])
  }

  const logout = () => {
    sessionStorage.removeItem("dh-role")
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        login,
        logout,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
