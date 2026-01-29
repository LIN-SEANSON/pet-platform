"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, User, HeartHandshake } from "lucide-react"
import { useState, useEffect, Suspense } from "react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"
import { useRouter, useSearchParams } from "next/navigation"

function RegisterForm() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const { login } = useAuth()

    // Default role from URL or 'owner'
    const [role, setRole] = useState<'owner' | 'sitter'>('owner')

    useEffect(() => {
        const roleParam = searchParams.get('role')
        if (roleParam === 'sitter') {
            setRole('sitter')
        }
    }, [searchParams])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Determine redirect path based on role
        const redirectPath = role === 'sitter' ? '/sitter/create' : '/dashboard'

        // Mock login with redirect logic
        // We need to slightly modify login() or manually handle redirect
        // Since login() in context hardcodes /dashboard, let's just use router.push after manual state set
        // But for consistency with context, let's assume login() handles auth state
        // and we manually push. 
        // NOTE: Our AuthContext login() redirects to /dashboard. We might want to fix that later.
        // For now, let's just call login(), which redirects to dashboard, 
        // then we redirect again? No, that causes race condition.

        // Let's manually set user in localStorage to simulate "login" without the context redirect for now 
        // to bypass the hardcoded redirect in context, OR accept that for MVP it goes to dashboard first.

        // Better: Update AuthContext to accept a redirect path, or modify it here.
        // Simpler hack for this step:
        localStorage.setItem("petstay.user", JSON.stringify({
            id: "u123",
            name: "New User",
            email: "user@example.com",
            role: role
        }))
        // Force reload/redirect
        window.location.href = redirectPath
    }

    return (
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
            <h1 className="mb-2 text-2xl font-bold text-slate-900">建立新帳號</h1>
            <p className="mb-6 text-slate-500">加入全台最大的長期寵物寄養社群</p>

            {/* Role Selection */}
            <div className="mb-6 grid grid-cols-2 gap-4">
                <button
                    type="button"
                    onClick={() => setRole('owner')}
                    className={cn(
                        "flex flex-col items-center justify-center gap-2 rounded-xl border p-4 transition-all",
                        role === 'owner'
                            ? "border-orange-500 bg-orange-50 text-orange-700 ring-2 ring-orange-500 ring-offset-2"
                            : "border-slate-200 hover:bg-slate-50"
                    )}
                >
                    <User className="h-6 w-6" />
                    <span className="font-medium">我是飼主</span>
                </button>
                <button
                    type="button"
                    onClick={() => setRole('sitter')}
                    className={cn(
                        "flex flex-col items-center justify-center gap-2 rounded-xl border p-4 transition-all",
                        role === 'sitter'
                            ? "border-orange-500 bg-orange-50 text-orange-700 ring-2 ring-orange-500 ring-offset-2"
                            : "border-slate-200 hover:bg-slate-50"
                    )}
                >
                    <HeartHandshake className="h-6 w-6" />
                    <span className="font-medium">我想當保姆</span>
                </button>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">姓氏</label>
                        <input type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">名字</label>
                        <input type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="user@example.com"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700" htmlFor="password">設定密碼</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="至少 8 位數"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input type="checkbox" id="terms" className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500" />
                    <label htmlFor="terms" className="text-xs text-slate-600">
                        我同意 <a href="#" className="underline">服務條款</a> 與 <a href="#" className="underline">隱私權政策</a>
                    </label>
                </div>

                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                    註冊並登入
                </Button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
                已經有帳號了嗎？ <Link href="/login" className="font-semibold text-orange-600 hover:underline">直接登入</Link>
            </div>
        </div>
    )
}

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
            <Link href="/" className="mb-8 flex items-center gap-2 text-2xl font-bold text-slate-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                    <Home className="h-6 w-6" />
                </div>
                PetStay
            </Link>

            <Suspense fallback={<div>Loading...</div>}>
                <RegisterForm />
            </Suspense>
        </div>
    )
}
