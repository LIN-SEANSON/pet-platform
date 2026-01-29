"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Home, AlertCircle, TrendingUp, Star, DollarSign, Bell, MessageSquareWarning } from "lucide-react"

export default function AdminDashboardPage() {
    // Mock Data
    const pendingSitters = [
        { id: "app_001", name: "王小美", spaceName: "陽光溫馨貓咪房", location: "台北市信義區", appliedDate: "2026-01-28", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
        { id: "app_002", name: "陳大明", spaceName: "大安區狗狗樂園", location: "台北市大安區", appliedDate: "2026-01-29", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack" }
    ]

    const topSitters = [
        { name: "李家安", rating: 4.98, orders: 156, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" },
        { name: "張雅婷", rating: 4.95, orders: 142, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella" },
        { name: "林志豪", rating: 4.92, orders: 128, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie" },
    ]

    const recentActivity = [
        { type: "review", message: "新保姆申請：陳大明 - 大安區狗狗樂園", time: "5 分鐘前" },
        { type: "dispute", message: "用戶投訴：訂單 #1234 - 爭議中", time: "1 小時前" },
        { type: "payment", message: "已撥款給保姆：王小美 $5,280", time: "3 小時前" },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">後台總覽</h1>
                    <p className="text-slate-500">歡迎回來，這是您的平台概況</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">待審核保姆</p>
                        <AlertCircle className="h-5 w-5 text-orange-500" />
                    </div>
                    <h3 className="mt-2 text-3xl font-bold text-slate-900">2</h3>
                    <p className="mt-1 text-xs text-orange-600">需要處理</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">總會員數</p>
                        <Users className="h-5 w-5 text-blue-500" />
                    </div>
                    <h3 className="mt-2 text-3xl font-bold text-slate-900">1,234</h3>
                    <p className="mt-1 text-xs text-green-600">↑ 12% 較上月</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">活躍空間</p>
                        <Home className="h-5 w-5 text-green-500" />
                    </div>
                    <h3 className="mt-2 text-3xl font-bold text-slate-900">89</h3>
                    <p className="mt-1 text-xs text-green-600">↑ 5% 較上月</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">本月營收</p>
                        <DollarSign className="h-5 w-5 text-emerald-500" />
                    </div>
                    <h3 className="mt-2 text-3xl font-bold text-slate-900">$45,600</h3>
                    <p className="mt-1 text-xs text-green-600">↑ 18% 較上月</p>
                </div>
            </div>

            {/* Charts and Activity */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Chart Placeholder */}
                <div className="lg:col-span-2 rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">營收趨勢</h2>
                    <div className="flex h-64 items-end justify-around gap-2 rounded-lg bg-slate-50 p-4">
                        {[35, 45, 30, 60, 75, 50, 80].map((h, i) => (
                            <div key={i} className="flex flex-1 flex-col items-center gap-2">
                                <div className="w-full rounded-t-md bg-gradient-to-t from-orange-500 to-orange-400" style={{ height: `${h}%` }}></div>
                                <span className="text-xs text-slate-500">{['一', '二', '三', '四', '五', '六', '日'][i]}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-center text-sm text-slate-500">本週每日營收 (模擬資料)</p>
                </div>

                {/* Recent Activity */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">最新動態</h2>
                    <div className="space-y-4">
                        {recentActivity.map((activity, i) => (
                            <div key={i} className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0">
                                <div className={`mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${activity.type === 'dispute' ? 'bg-red-100 text-red-600' : activity.type === 'review' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                                    {activity.type === 'dispute' ? <MessageSquareWarning className="h-4 w-4" /> : activity.type === 'review' ? <AlertCircle className="h-4 w-4" /> : <DollarSign className="h-4 w-4" />}
                                </div>
                                <div>
                                    <p className="text-sm text-slate-700">{activity.message}</p>
                                    <p className="text-xs text-slate-400">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pending Reviews & Leaderboard */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Pending Sitter Reviews */}
                <div className="rounded-xl border bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b px-6 py-4">
                        <h2 className="text-lg font-bold text-slate-900">待審核申請</h2>
                        <Link href="/admin" className="text-sm text-orange-600 hover:underline">查看全部</Link>
                    </div>
                    <div className="divide-y">
                        {pendingSitters.map((sitter) => (
                            <div key={sitter.id} className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-3">
                                    <img src={sitter.avatar} className="h-10 w-10 rounded-full bg-slate-100" />
                                    <div>
                                        <p className="font-medium text-slate-900">{sitter.spaceName}</p>
                                        <p className="text-xs text-slate-500">{sitter.name} • {sitter.location}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/admin/review/${sitter.id}`}>審核</Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Sitters Leaderboard */}
                <div className="rounded-xl border bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b px-6 py-4">
                        <h2 className="text-lg font-bold text-slate-900">保姆績效排名 (Top 3)</h2>
                        <Star className="h-5 w-5 text-yellow-500" />
                    </div>
                    <div className="divide-y">
                        {topSitters.map((sitter, index) => (
                            <div key={sitter.name} className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-3">
                                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${index === 0 ? 'bg-yellow-400 text-white' : index === 1 ? 'bg-slate-300 text-white' : 'bg-orange-300 text-white'}`}>{index + 1}</span>
                                    <img src={sitter.avatar} className="h-10 w-10 rounded-full bg-slate-100" />
                                    <div>
                                        <p className="font-medium text-slate-900">{sitter.name}</p>
                                        <p className="text-xs text-slate-500">{sitter.orders} 訂單</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star className="h-4 w-4 fill-current" />
                                    <span className="font-bold text-slate-900">{sitter.rating}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
