"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
    Shield, LayoutDashboard, Users, Settings, LogOut, Menu, DollarSign,
    MessageSquareWarning, Flag, Megaphone, History, CalendarCheck, Bell, X,
    UserPlus, AlertTriangle, CreditCard, FileWarning, Check
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"

// Mock notifications data
const MOCK_NOTIFICATIONS = [
    { id: 1, type: "sitter_application", title: "新保姆申請", message: "王小美 申請成為保姆", time: "5 分鐘前", read: false, href: "/admin/users" },
    { id: 2, type: "dispute", title: "新爭議案件", message: "訂單 BK-008 發生爭議", time: "15 分鐘前", read: false, href: "/admin/disputes" },
    { id: 3, type: "withdrawal", title: "提領申請", message: "保姆3號 申請提領 $12,000", time: "30 分鐘前", read: false, href: "/admin/finance" },
    { id: 4, type: "report", title: "內容檢舉", message: "有人檢舉保姆7號的空間介紹", time: "1 小時前", read: true, href: "/admin/moderation" },
    { id: 5, type: "sitter_application", title: "新保姆申請", message: "陳大明 申請成為保姆", time: "2 小時前", read: true, href: "/admin/users" },
]

const notificationIcons: Record<string, React.ReactNode> = {
    sitter_application: <UserPlus className="h-4 w-4 text-blue-500" />,
    dispute: <AlertTriangle className="h-4 w-4 text-red-500" />,
    withdrawal: <CreditCard className="h-4 w-4 text-green-500" />,
    report: <FileWarning className="h-4 w-4 text-orange-500" />,
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const router = useRouter()
    const { logout } = useAuth()
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isNotificationOpen, setIsNotificationOpen] = useState(false)
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

    const unreadCount = notifications.filter(n => !n.read).length

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
    }

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })))
    }

    const handleNotificationClick = (notification: typeof MOCK_NOTIFICATIONS[0]) => {
        markAsRead(notification.id)
        setIsNotificationOpen(false)
        router.push(notification.href)
    }

    const navItems = [
        { title: "總覽", href: "/admin", icon: LayoutDashboard },
        { title: "預約審核", href: "/admin/bookings", icon: CalendarCheck },
        { title: "會員管理", href: "/admin/users", icon: Users },
        { title: "爭議處理", href: "/admin/disputes", icon: MessageSquareWarning },
        { title: "內容審核", href: "/admin/moderation", icon: Flag },
        { title: "財務管理", href: "/admin/finance", icon: DollarSign },
        { title: "平台公告", href: "/admin/announcements", icon: Megaphone },
        { title: "操作日誌", href: "/admin/logs", icon: History },
        { title: "系統設定", href: "/admin/settings", icon: Settings },
    ]

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 md:relative md:translate-x-0",
                    !isSidebarOpen && "-translate-x-full md:w-0 md:hidden"
                )}
            >
                <div className="flex h-16 items-center border-b border-slate-800 px-6">
                    <div className="flex items-center gap-2 text-xl font-bold">
                        <Shield className="h-6 w-6 text-orange-500" />
                        <span>PetStay Admin</span>
                    </div>
                </div>

                <div className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-orange-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.title}
                            </Link>
                        )
                    })}
                </div>

                <div className="absolute bottom-4 left-0 w-full px-4">
                    <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        登出
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Desktop Header with Notification */}
                <header className="bg-white border-b px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="md:hidden"
                        >
                            <Menu className="h-6 w-6" />
                        </Button>
                        <div className="flex items-center gap-2 font-bold text-slate-900 md:hidden">
                            <Shield className="h-5 w-5 text-orange-500" />
                            PetStay Admin
                        </div>
                    </div>

                    {/* Notification Bell */}
                    <div className="relative">
                        <button
                            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                            className="relative rounded-full p-2 hover:bg-slate-100 transition-colors"
                        >
                            <Bell className="h-6 w-6 text-slate-600" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notification Dropdown */}
                        {isNotificationOpen && (
                            <>
                                {/* Backdrop */}
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setIsNotificationOpen(false)}
                                />

                                {/* Dropdown Panel */}
                                <div className="absolute right-0 top-full mt-2 w-96 rounded-xl bg-white shadow-2xl border z-50 overflow-hidden">
                                    <div className="flex items-center justify-between border-b bg-slate-50 px-4 py-3">
                                        <h3 className="font-bold text-slate-900">通知中心</h3>
                                        <div className="flex items-center gap-2">
                                            {unreadCount > 0 && (
                                                <button
                                                    onClick={markAllAsRead}
                                                    className="text-xs text-orange-600 hover:underline"
                                                >
                                                    全部已讀
                                                </button>
                                            )}
                                            <button
                                                onClick={() => setIsNotificationOpen(false)}
                                                className="rounded-full p-1 hover:bg-slate-200"
                                            >
                                                <X className="h-4 w-4 text-slate-500" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                                                <Bell className="h-8 w-8 mb-2" />
                                                <p>沒有新通知</p>
                                            </div>
                                        ) : (
                                            notifications.map((notification) => (
                                                <button
                                                    key={notification.id}
                                                    onClick={() => handleNotificationClick(notification)}
                                                    className={cn(
                                                        "w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0",
                                                        !notification.read && "bg-orange-50"
                                                    )}
                                                >
                                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-100">
                                                        {notificationIcons[notification.type]}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between">
                                                            <p className="font-medium text-slate-900 text-sm">{notification.title}</p>
                                                            {!notification.read && (
                                                                <span className="h-2 w-2 rounded-full bg-orange-500 flex-shrink-0" />
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-slate-600 truncate">{notification.message}</p>
                                                        <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
                                                    </div>
                                                </button>
                                            ))
                                        )}
                                    </div>

                                    <div className="border-t bg-slate-50 px-4 py-3">
                                        <Link
                                            href="/admin/logs"
                                            onClick={() => setIsNotificationOpen(false)}
                                            className="block text-center text-sm text-orange-600 hover:underline"
                                        >
                                            查看所有活動記錄
                                        </Link>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </header>

                <main className="flex-1 p-6 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}
