"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Calendar, CheckCircle, MapPin, MessageCircle, Star, Camera, Dog, Cat,
    DollarSign, Clock, X, Check, Upload, TrendingUp, Home, Users, Bell,
    ChevronRight, Send, Eye
} from "lucide-react"
import { cn } from "@/lib/utils"

// Types
interface BookingRequest {
    id: string
    owner: { name: string; avatar: string }
    pet: { name: string; type: string; breed: string; avatar: string }
    dates: { start: string; end: string }
    totalDays: number
    totalPrice: number
    commission: number
    earnings: number
    message: string
    requestedAt: string
    status: "pending" | "accepted" | "rejected"
}

// Mock Data
const MOCK_REQUESTS: BookingRequest[] = [
    {
        id: "req_001",
        owner: { name: "飼主3號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner3" },
        pet: { name: "小橘", type: "cat", breed: "橘貓", avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Orange" },
        dates: { start: "2026-02-01", end: "2026-02-07" },
        totalDays: 7,
        totalPrice: 4200,
        commission: 504,
        earnings: 3696,
        message: "您好，我二月初要出國一週，想請您照顧我家小橘。牠很親人，不會亂叫。",
        requestedAt: "2026-01-29 09:15",
        status: "pending"
    },
    {
        id: "req_002",
        owner: { name: "飼主8號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner8" },
        pet: { name: "奶茶", type: "cat", breed: "英短", avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Milktea" },
        dates: { start: "2026-02-10", end: "2026-02-12" },
        totalDays: 3,
        totalPrice: 1800,
        commission: 216,
        earnings: 1584,
        message: "週末要去高雄，請問可以幫忙照顧嗎？",
        requestedAt: "2026-01-29 10:45",
        status: "pending"
    }
]

const MOCK_ACTIVE_BOOKINGS = [
    {
        id: "bk_active_001",
        owner: { name: "飼主12號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner12" },
        pet: { name: "黑糖", type: "cat", breed: "黑貓", avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Heitang" },
        dates: { start: "2026-01-27", end: "2026-02-03" },
        daysRemaining: 5,
        totalPrice: 4800,
        hasReportedToday: false
    }
]

const MOCK_EARNINGS = {
    thisMonth: 12500,
    pending: 3696,
    totalOrders: 8,
    rating: 4.92
}

// Chat Modal for Sitter
function ChatModal({ owner, onClose }: { owner: { name: string; avatar: string }; onClose: () => void }) {
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState([
        { from: "owner", text: "請問入住當天幾點可以送到？", time: "10:32" },
        { from: "sitter", text: "下午兩點後都可以，我會在家等您！", time: "10:33" },
        { from: "owner", text: "好的，謝謝您！", time: "10:35" }
    ])

    const handleSend = () => {
        if (message.trim()) {
            setMessages([...messages, { from: "sitter", text: message, time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }) }])
            setMessage("")
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between border-b bg-green-600 px-4 py-3 text-white">
                    <div className="flex items-center gap-3">
                        <img src={owner.avatar} className="h-10 w-10 rounded-full bg-white" />
                        <div>
                            <p className="font-bold">{owner.name}</p>
                            <p className="text-xs text-green-100">飼主</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-white/20">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="h-80 overflow-y-auto p-4 space-y-3 bg-slate-50">
                    {messages.map((msg, i) => (
                        <div key={i} className={cn("flex", msg.from === "sitter" ? "justify-end" : "justify-start")}>
                            <div className={cn(
                                "max-w-[75%] rounded-2xl px-4 py-2",
                                msg.from === "sitter"
                                    ? "bg-green-600 text-white rounded-br-none"
                                    : "bg-white text-slate-700 rounded-bl-none shadow"
                            )}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={cn("mt-1 text-xs", msg.from === "sitter" ? "text-green-200" : "text-slate-400")}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t p-3 flex gap-2">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="輸入訊息..."
                        className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm focus:border-green-500 focus:outline-none"
                    />
                    <Button onClick={handleSend} className="rounded-full bg-green-600 hover:bg-green-700" size="icon">
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

// Daily Report Modal
function DailyReportModal({ booking, onClose, onSubmit }: { booking: typeof MOCK_ACTIVE_BOOKINGS[0]; onClose: () => void; onSubmit: () => void }) {
    const [message, setMessage] = useState("")
    const [photoPreview, setPhotoPreview] = useState<string | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setPhotoPreview(URL.createObjectURL(file))
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between border-b bg-orange-600 px-4 py-3 text-white">
                    <div className="flex items-center gap-3">
                        <Camera className="h-6 w-6" />
                        <div>
                            <p className="font-bold">每日回報</p>
                            <p className="text-xs text-orange-100">{booking.pet.name} 的今日狀況</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-white/20">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    {/* Pet Info */}
                    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                        <img src={booking.pet.avatar} className="h-12 w-12 rounded-full" />
                        <div>
                            <p className="font-medium text-slate-900">{booking.pet.name}</p>
                            <p className="text-sm text-slate-500">飼主：{booking.owner.name}</p>
                        </div>
                    </div>

                    {/* Photo Upload */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">上傳照片</label>
                        {photoPreview ? (
                            <div className="relative">
                                <img src={photoPreview} className="w-full rounded-lg object-cover" style={{ maxHeight: 200 }} />
                                <button onClick={() => setPhotoPreview(null)} className="absolute right-2 top-2 rounded-full bg-black/50 p-1 text-white">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ) : (
                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 hover:border-orange-500 hover:bg-orange-50 transition-colors">
                                <Upload className="mb-2 h-8 w-8 text-slate-400" />
                                <span className="text-sm text-slate-500">點擊上傳照片</span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                            </label>
                        )}
                    </div>

                    {/* Message */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">今日回報內容</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="描述一下寵物今天的狀況..."
                            className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-orange-500 focus:outline-none"
                            rows={3}
                        />
                    </div>
                </div>

                <div className="flex gap-3 border-t bg-slate-50 px-6 py-4">
                    <Button variant="outline" className="flex-1" onClick={onClose}>取消</Button>
                    <Button className="flex-1 bg-orange-600 hover:bg-orange-700" onClick={onSubmit}>
                        <Camera className="mr-2 h-4 w-4" /> 發送回報
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default function SitterDashboardPage() {
    const [requests, setRequests] = useState(MOCK_REQUESTS)
    const [activeBookings, setActiveBookings] = useState(MOCK_ACTIVE_BOOKINGS)
    const [chatOwner, setChatOwner] = useState<{ name: string; avatar: string } | null>(null)
    const [reportBooking, setReportBooking] = useState<typeof MOCK_ACTIVE_BOOKINGS[0] | null>(null)

    const handleAccept = (id: string) => {
        setRequests(requests.map(r => r.id === id ? { ...r, status: "accepted" as const } : r))
    }

    const handleReject = (id: string) => {
        setRequests(requests.map(r => r.id === id ? { ...r, status: "rejected" as const } : r))
    }

    const handleReportSubmit = () => {
        if (reportBooking) {
            setActiveBookings(activeBookings.map(b => b.id === reportBooking.id ? { ...b, hasReportedToday: true } : b))
            setReportBooking(null)
        }
    }

    const pendingRequests = requests.filter(r => r.status === "pending")

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Modals */}
            {chatOwner && <ChatModal owner={chatOwner} onClose={() => setChatOwner(null)} />}
            {reportBooking && <DailyReportModal booking={reportBooking} onClose={() => setReportBooking(null)} onSubmit={handleReportSubmit} />}

            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">保姆工作台</h1>
                    <p className="text-slate-500">歡迎回來，保姆1號！</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="relative">
                        <Bell className="h-5 w-5" />
                        {pendingRequests.length > 0 && (
                            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                                {pendingRequests.length}
                            </span>
                        )}
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700" asChild>
                        <Link href="/sitter/listings">
                            <Home className="mr-2 h-4 w-4" /> 管理空間
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">本月收入</p>
                        <DollarSign className="h-5 w-5 text-green-500" />
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">${MOCK_EARNINGS.thisMonth.toLocaleString()}</h3>
                    <p className="mt-1 text-xs text-green-600">↑ 15% 較上月</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">待入帳</p>
                        <Clock className="h-5 w-5 text-orange-500" />
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">${MOCK_EARNINGS.pending.toLocaleString()}</h3>
                    <p className="mt-1 text-xs text-slate-500">1 筆待確認</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">累計訂單</p>
                        <Users className="h-5 w-5 text-blue-500" />
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">{MOCK_EARNINGS.totalOrders}</h3>
                    <p className="mt-1 text-xs text-slate-500">顧</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">平均評價</p>
                        <Star className="h-5 w-5 text-yellow-500" />
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">{MOCK_EARNINGS.rating}</h3>
                    <div className="mt-1 flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => (
                            <Star key={i} className={cn("h-3 w-3", i <= Math.round(MOCK_EARNINGS.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-200")} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Incoming Requests */}
                    <div className="rounded-xl border bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b px-6 py-4">
                            <h2 className="font-bold text-slate-900">新預約請求</h2>
                            {pendingRequests.length > 0 && (
                                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                                    {pendingRequests.length} 筆待處理
                                </span>
                            )}
                        </div>
                        <div className="divide-y">
                            {pendingRequests.length > 0 ? pendingRequests.map((request) => (
                                <div key={request.id} className="p-4">
                                    <div className="flex gap-4">
                                        {/* Pet & Owner Info */}
                                        <div className="flex-shrink-0">
                                            <div className="relative">
                                                <img src={request.pet.avatar} className="h-14 w-14 rounded-full bg-slate-100" />
                                                <img src={request.owner.avatar} className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-2 border-white" />
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                {request.pet.type === "cat" ? <Cat className="h-4 w-4 text-orange-500" /> : <Dog className="h-4 w-4 text-blue-500" />}
                                                <span className="font-bold text-slate-900">{request.pet.name}</span>
                                                <span className="text-sm text-slate-500">({request.pet.breed})</span>
                                            </div>
                                            <p className="text-sm text-slate-500">飼主：{request.owner.name}</p>
                                            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                                                <span className="flex items-center gap-1 text-slate-600">
                                                    <Calendar className="h-4 w-4" />
                                                    {request.dates.start} ~ {request.dates.end}
                                                </span>
                                                <span className="text-slate-400">|</span>
                                                <span className="font-medium text-green-600">${request.earnings.toLocaleString()} 入袋</span>
                                            </div>
                                            <div className="mt-2 rounded-lg bg-slate-50 p-2 text-sm text-slate-600">
                                                "{request.message}"
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-2">
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleAccept(request.id)}>
                                            <Check className="mr-1 h-4 w-4" /> 接受
                                        </Button>
                                        <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50" onClick={() => handleReject(request.id)}>
                                            <X className="mr-1 h-4 w-4" /> 拒絕
                                        </Button>
                                        <Button size="sm" variant="outline" onClick={() => setChatOwner(request.owner)}>
                                            <MessageCircle className="mr-1 h-4 w-4" /> 聯繫飼主
                                        </Button>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-12 text-center text-slate-500">
                                    目前沒有新的預約請求
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Active Bookings */}
                    <div className="rounded-xl border bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b px-6 py-4">
                            <h2 className="font-bold text-slate-900">目前照顧中</h2>
                            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                                {activeBookings.length} 隻
                            </span>
                        </div>
                        <div className="divide-y">
                            {activeBookings.map((booking) => (
                                <div key={booking.id} className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src={booking.pet.avatar} className="h-12 w-12 rounded-full bg-slate-100" />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-slate-900">{booking.pet.name}</span>
                                                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                                        還有 {booking.daysRemaining} 天
                                                    </span>
                                                </div>
                                                <p className="text-sm text-slate-500">飼主：{booking.owner.name}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" onClick={() => setChatOwner(booking.owner)}>
                                                <MessageCircle className="h-4 w-4" />
                                            </Button>
                                            {booking.hasReportedToday ? (
                                                <Button size="sm" variant="outline" disabled className="text-green-600">
                                                    <CheckCircle className="mr-1 h-4 w-4" /> 已回報
                                                </Button>
                                            ) : (
                                                <Button size="sm" className="bg-orange-600 hover:bg-orange-700" onClick={() => setReportBooking(booking)}>
                                                    <Camera className="mr-1 h-4 w-4" /> 每日回報
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* My Space Quick Link */}
                    <div className="rounded-xl border bg-gradient-to-br from-green-500 to-green-600 p-5 text-white shadow-sm">
                        <h3 className="mb-2 font-bold">我的空間</h3>
                        <p className="mb-4 text-sm text-green-100">陽光貓咪公寓</p>
                        <div className="flex gap-2">
                            <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0" asChild>
                                <Link href="/sitter/listings">
                                    <Eye className="mr-1 h-4 w-4" /> 查看
                                </Link>
                            </Button>
                            <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                                編輯
                            </Button>
                        </div>
                    </div>

                    {/* Recent Reviews */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <h3 className="mb-4 font-bold text-slate-900">最新評價</h3>
                        <div className="space-y-4">
                            <div className="rounded-lg bg-slate-50 p-3">
                                <div className="mb-2 flex items-center gap-2">
                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Review1" className="h-8 w-8 rounded-full" />
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">飼主15號</p>
                                        <div className="flex gap-0.5">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600">"超讚的保姆！我家貓咪很開心～"</p>
                            </div>
                            <div className="rounded-lg bg-slate-50 p-3">
                                <div className="mb-2 flex items-center gap-2">
                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Review2" className="h-8 w-8 rounded-full" />
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">飼主9號</p>
                                        <div className="flex gap-0.5">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className={cn("h-3 w-3", i <= 4 ? "fill-yellow-400 text-yellow-400" : "text-slate-200")} />)}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600">"每天都有照片回報，很放心！"</p>
                            </div>
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                        <h3 className="mb-2 font-bold text-blue-900">💡 小提醒</h3>
                        <ul className="space-y-2 text-sm text-blue-700">
                            <li>• 記得每天上傳照片回報</li>
                            <li>• 快速回覆可以提升評價</li>
                            <li>• 完整的空間介紹能吸引更多客人</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
