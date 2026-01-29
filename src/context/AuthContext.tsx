"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
    id: string
    name: string
    email: string
    role: "owner" | "sitter" | "admin"
    hasListing?: boolean
}

interface AuthContextType {
    user: User | null
    login: (email?: string, password?: string, role?: "owner" | "sitter") => void
    logout: () => void
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        // Check local storage on mount (simple persistence)
        const storedUser = localStorage.getItem("petstay.user")
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
        setIsLoading(false)
    }, [])

    const login = (email?: string, password?: string, role: "owner" | "sitter" = "owner") => {
        // Check for Admin Credentials
        if (email === "user@gmail.com" && password === "588587") {
            const adminUser: User = {
                id: "admin_001",
                name: "管理員",
                email: "user@gmail.com",
                role: "admin"
            }
            setUser(adminUser)
            localStorage.setItem("petstay.user", JSON.stringify(adminUser))
            router.push("/admin")
            router.refresh()
            return
        }

        // Check for user1-20 (飼主帳號)
        const userMatch = email?.match(/^user(\d{1,2})$/)
        if (userMatch && password === "123") {
            const userNum = parseInt(userMatch[1])
            if (userNum >= 1 && userNum <= 20) {
                const ownerUser: User = {
                    id: `owner_${userNum.toString().padStart(3, '0')}`,
                    name: `飼主${userNum}號`,
                    email: `${email}@petstay.com`,
                    role: "owner",
                    hasListing: false
                }
                setUser(ownerUser)
                localStorage.setItem("petstay.user", JSON.stringify(ownerUser))
                router.push("/dashboard")
                router.refresh()
                return
            }
        }

        // Check for nanny1-10 (保姆帳號)
        const nannyMatch = email?.match(/^nanny(\d{1,2})$/)
        if (nannyMatch && password === "123") {
            const nannyNum = parseInt(nannyMatch[1])
            if (nannyNum >= 1 && nannyNum <= 10) {
                const sitterUser: User = {
                    id: `sitter_${nannyNum.toString().padStart(3, '0')}`,
                    name: `保姆${nannyNum}號`,
                    email: `${email}@petstay.com`,
                    role: "sitter",
                    hasListing: true // 所有保姆都已刊登
                }
                setUser(sitterUser)
                localStorage.setItem("petstay.user", JSON.stringify(sitterUser))
                router.push("/dashboard")
                router.refresh()
                return
            }
        }

        // Default Mock User (fallback for any other input)
        const mockUser: User = {
            id: "u123",
            name: email?.split('@')[0] || "訪客",
            email: email || "guest@example.com",
            role: role,
            hasListing: false
        }
        setUser(mockUser)
        localStorage.setItem("petstay.user", JSON.stringify(mockUser))
        router.push("/dashboard")
        router.refresh()
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("petstay.user")
        router.push("/")
        router.refresh()
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
