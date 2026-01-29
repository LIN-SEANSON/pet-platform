"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, User, Briefcase, Shield } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { useState } from "react"

export default function LoginPage() {
    const { login } = useAuth()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        login(email, password)
    }

    const quickLogin = (account: string, pwd: string) => {
        login(account, pwd)
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
            <Link href="/" className="mb-8 flex items-center gap-2 text-2xl font-bold text-slate-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                    <Home className="h-6 w-6" />
                </div>
                PetStay
            </Link>

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-2 text-2xl font-bold text-slate-900">歡迎回來</h1>
                <p className="mb-6 text-slate-500">登入您的帳號以管理預約</p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700" htmlFor="email">帳號</label>
                        <input
                            id="email"
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="例如: user1 或 nanny1"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium text-slate-700" htmlFor="password">密碼</label>
                            <a href="#" className="text-xs text-orange-600 hover:underline">忘記密碼？</a>
                        </div>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="密碼"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                    </div>

                    <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                        登入
                    </Button>
                </form>

                {/* Quick Login Section */}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-slate-500">快速登入 (測試用)</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <Button
                        variant="outline"
                        className="w-full flex-col h-auto py-3 hover:bg-orange-50 hover:border-orange-300"
                        onClick={() => quickLogin("user1", "123")}
                    >
                        <User className="h-5 w-5 mb-1 text-orange-600" />
                        <span className="text-xs">飼主</span>
                        <span className="text-[10px] text-slate-400">user1</span>
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full flex-col h-auto py-3 hover:bg-green-50 hover:border-green-300"
                        onClick={() => quickLogin("nanny1", "123")}
                    >
                        <Briefcase className="h-5 w-5 mb-1 text-green-600" />
                        <span className="text-xs">保姆</span>
                        <span className="text-[10px] text-slate-400">nanny1</span>
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full flex-col h-auto py-3 hover:bg-purple-50 hover:border-purple-300"
                        onClick={() => quickLogin("user@gmail.com", "588587")}
                    >
                        <Shield className="h-5 w-5 mb-1 text-purple-600" />
                        <span className="text-xs">管理員</span>
                        <span className="text-[10px] text-slate-400">admin</span>
                    </Button>
                </div>

                <div className="mt-6 text-center text-sm text-slate-500">
                    還沒有帳號嗎？ <Link href="/register" className="font-semibold text-orange-600 hover:underline">免費註冊</Link>
                </div>
            </div>
        </div>
    )
}

