"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Home, Search, Calendar, User, LogOut,
    Settings, CreditCard, HelpCircle, Heart,
    Dog, LayoutDashboard, PlusCircle, Shield, Bell, X, Check
} from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
    const { user, logout } = useAuth()
    const [isOpen, setIsOpen] = useState(false)
    const [isNotificationOpen, setIsNotificationOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const notificationRef = useRef<HTMLDivElement>(null)

    // Mock Notifications for User
    const [notifications, setNotifications] = useState([
        { id: 1, title: '預約確認', message: '您的預約 #BK-001 已被保姆接受', read: false, time: '10分鐘前' },
        { id: 2, title: '評價提醒', message: '請為昨天的服務留下評價', read: false, time: '2小時前' },
        { id: 3, title: '系統通知', message: '歡迎加入 PetStay！', read: true, time: '1天前' },
    ])

    const unreadCount = notifications.filter(n => !n.read).length

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
    }

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })))
    }

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsNotificationOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white">
                        <Home className="h-5 w-5" />
                    </div>
                    <span className="hidden text-xl font-bold tracking-tight sm:inline-block">
                        PetStay 寵物寄宿
                    </span>
                </Link>

                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/search" className="flex items-center gap-2 text-slate-600 transition-colors hover:text-orange-600">
                        <Search className="h-4 w-4" />
                        <span className="hidden sm:inline">找保姆</span>
                    </Link>
                    <Link
                        href={user?.role === 'sitter' ? (user.hasListing ? "/sitter/listings" : "/sitter/create") : "/become-sitter"}
                        className="hidden text-slate-600 transition-colors hover:text-orange-600 sm:inline-block"
                    >
                        {user?.role === 'sitter' ? (user.hasListing ? '管理我的空間' : '新增空間') : '成為保姆'}
                    </Link>
                    <Link href="/dashboard" className="flex items-center gap-2 text-slate-600 transition-colors hover:text-orange-600">
                        <Calendar className="h-4 w-4" />
                        <span className="hidden sm:inline">我的行程</span>
                    </Link>
                </nav>

                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            {/* Notification Bell */}
                            <div className="relative" ref={notificationRef}>
                                <button
                                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                    className="relative rounded-full p-2 hover:bg-slate-100 transition-colors mr-2 focus:outline-none"
                                >
                                    <Bell className="h-5 w-5 text-slate-600" />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                            {unreadCount}
                                        </span>
                                    )}
                                </button>

                                {isNotificationOpen && (
                                    <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-xl border border-slate-100 bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200 z-50">
                                        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                                            <h3 className="text-sm font-semibold text-slate-900">通知</h3>
                                            <div className="flex gap-2">
                                                {unreadCount > 0 && (
                                                    <button onClick={markAllAsRead} className="text-xs text-orange-600 hover:underline">
                                                        全部已讀
                                                    </button>
                                                )}
                                                <button onClick={() => setIsNotificationOpen(false)}>
                                                    <X className="h-4 w-4 text-slate-400" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-8 text-center text-slate-500 text-sm">沒有新通知</div>
                                            ) : (
                                                notifications.map(notification => (
                                                    <div
                                                        key={notification.id}
                                                        onClick={() => markAsRead(notification.id)}
                                                        className={cn(
                                                            "px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors last:border-0",
                                                            !notification.read && "bg-orange-50/50"
                                                        )}
                                                    >
                                                        <div className="flex justify-between items-start mb-1">
                                                            <p className={cn("text-sm font-medium", !notification.read ? "text-orange-900" : "text-slate-900")}>
                                                                {notification.title}
                                                            </p>
                                                            <span className="text-[10px] text-slate-400">{notification.time}</span>
                                                        </div>
                                                        <p className="text-xs text-slate-500 line-clamp-2">{notification.message}</p>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* User Menu */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-3 hover:shadow-md transition-all focus:outline-none"
                                >
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 overflow-hidden">
                                        {user.role === 'admin' ? (
                                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="h-full w-full object-cover" />
                                        ) : (
                                            <User className="h-5 w-5" />
                                        )}
                                    </div>
                                    <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">
                                        {user.name}
                                    </span>
                                </button>

                                {/* Dropdown Menu */}
                                {isOpen && (
                                    <div className="absolute right-0 mt-2 w-64 origin-top-right rounded-xl border border-slate-100 bg-white p-1 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-200 z-50">
                                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 rounded-t-lg">
                                            <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                                            <div className="flex items-center justify-between mt-1">
                                                <p className="text-xs text-slate-500 truncate max-w-[160px]">{user.email}</p>
                                                <span className={cn(
                                                    "text-[10px] px-1.5 py-0.5 rounded-full font-medium border",
                                                    user.role === 'admin' ? "bg-purple-50 text-purple-700 border-purple-200" :
                                                        user.role === 'sitter' ? "bg-green-50 text-green-700 border-green-200" :
                                                            "bg-blue-50 text-blue-700 border-blue-200"
                                                )}>
                                                    {user.role === 'admin' ? '管理員' : user.role === 'sitter' ? '保姆' : '飼主'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="py-1">
                                            {/* Admin Link */}
                                            {user.role === 'admin' && (
                                                <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-purple-700 hover:bg-purple-50 rounded-md font-medium mb-1">
                                                    <Shield className="h-4 w-4" />
                                                    進入管理後台
                                                </Link>
                                            )}

                                            <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <LayoutDashboard className="h-4 w-4" />
                                                我的儀表板
                                            </Link>
                                            <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <Calendar className="h-4 w-4" />
                                                行程管理
                                            </Link>
                                            <Link href="/favorites" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <Heart className="h-4 w-4" />
                                                收藏清單
                                            </Link>
                                            <Link href="/pets" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <Dog className="h-4 w-4" />
                                                我的寵物資料
                                            </Link>
                                        </div>

                                        {user.role === 'sitter' && (
                                            <>
                                                <div className="my-1 border-t border-slate-100" />
                                                <div className="px-3 py-1 text-xs font-semibold text-slate-400">保姆專區</div>
                                                <div className="py-1">
                                                    <Link
                                                        href={user.hasListing ? "/sitter/listings" : "/sitter/create"}
                                                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md"
                                                    >
                                                        {user.hasListing ? <LayoutDashboard className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
                                                        {user.hasListing ? '管理我的空間' : '新增空間'}
                                                    </Link>
                                                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                        <Shield className="h-4 w-4" />
                                                        保姆中心
                                                    </Link>
                                                </div>
                                            </>
                                        )}

                                        <div className="my-1 border-t border-slate-100" />

                                        <div className="py-1">
                                            <Link href="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <Settings className="h-4 w-4" />
                                                帳號設定
                                            </Link>
                                            <Link href="/payment" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <CreditCard className="h-4 w-4" />
                                                付款方式
                                            </Link>
                                            <Link href="/help" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-md">
                                                <HelpCircle className="h-4 w-4" />
                                                說明中心
                                            </Link>
                                        </div>

                                        <div className="my-1 border-t border-slate-100" />

                                        <button
                                            onClick={() => { logout(); setIsOpen(false); }}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            登出
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <User className="h-5 w-5" />
                                <span className="sr-only">個人設定</span>
                            </Button>
                            <Button variant="brand" size="sm" className="hidden sm:flex" asChild>
                                <Link href="/login">登入 / 註冊</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
