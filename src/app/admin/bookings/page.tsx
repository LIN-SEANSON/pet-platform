"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Dog, Cat, Check, X, MessageCircle, Clock, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock random bookings from owners to sitters
const MOCK_BOOKINGS = [
    {
        id: "bk_001",
        owner: { id: "owner_003", name: "飼主3號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner3" },
        sitter: { id: "sitter_001", name: "保姆1號", spaceName: "陽光貓咪公寓", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny1" },
        pet: { name: "小橘", type: "cat", breed: "橘貓" },
        dates: { start: "2026-02-01", end: "2026-02-07" },
        totalDays: 7,
        totalPrice: 4200,
        status: "pending",
        requestedAt: "2026-01-29 09:15",
        message: "您好，我二月初要出國一週，想請您照顧我家小橘。牠很親人，不會亂叫。"
    },
    {
        id: "bk_002",
        owner: { id: "owner_007", name: "飼主7號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner7" },
        sitter: { id: "sitter_003", name: "保姆3號", spaceName: "大安區狗狗樂園", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny3" },
        pet: { name: "Lucky", type: "dog", breed: "柴犬" },
        dates: { start: "2026-02-10", end: "2026-02-15" },
        totalDays: 6,
        totalPrice: 5400,
        status: "pending",
        requestedAt: "2026-01-29 10:32",
        message: "春節期間想請您幫忙照顧Lucky，牠很乖，每天需要外出散步兩次。"
    },
    {
        id: "bk_003",
        owner: { id: "owner_012", name: "飼主12號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner12" },
        sitter: { id: "sitter_005", name: "保姆5號", spaceName: "溫馨寵物之家", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny5" },
        pet: { name: "黑糖", type: "cat", breed: "黑貓" },
        dates: { start: "2026-02-03", end: "2026-02-05" },
        totalDays: 3,
        totalPrice: 1800,
        status: "pending",
        requestedAt: "2026-01-28 16:45",
        message: "週末要去台中，想找人幫忙照顧黑糖兩三天。"
    },
    {
        id: "bk_004",
        owner: { id: "owner_019", name: "飼主19號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner19" },
        sitter: { id: "sitter_002", name: "保姆2號", spaceName: "信義區貓咪旅館", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny2" },
        pet: { name: "Mochi", type: "cat", breed: "布偶貓" },
        dates: { start: "2026-02-14", end: "2026-02-21" },
        totalDays: 8,
        totalPrice: 6400,
        status: "approved",
        requestedAt: "2026-01-27 11:20",
        message: "情人節要和另一半出國，拜託保姆幫忙照顧Mochi一週！"
    },
    {
        id: "bk_005",
        owner: { id: "owner_005", name: "飼主5號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner5" },
        sitter: { id: "sitter_007", name: "保姆7號", spaceName: "新店狗狗渡假村", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny7" },
        pet: { name: "豆豆", type: "dog", breed: "馬爾濟斯" },
        dates: { start: "2026-01-30", end: "2026-02-02" },
        totalDays: 4,
        totalPrice: 3200,
        status: "rejected",
        requestedAt: "2026-01-26 14:00",
        message: "臨時要出差，希望能找到照顧狗狗的地方。"
    }
]

export default function BookingsReviewPage() {
    const [bookings, setBookings] = useState(MOCK_BOOKINGS)
    const [filter, setFilter] = useState("pending")

    const filteredBookings = bookings.filter(b => filter === "all" || b.status === filter)

    const handleAction = (id: string, action: "approved" | "rejected") => {
        setBookings(bookings.map(b => b.id === id ? { ...b, status: action } : b))
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending": return "bg-orange-100 text-orange-700"
            case "approved": return "bg-green-100 text-green-700"
            case "rejected": return "bg-red-100 text-red-700"
            default: return "bg-slate-100 text-slate-700"
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "pending": return "待審核"
            case "approved": return "已核准"
            case "rejected": return "已拒絕"
            default: return status
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">預約審核</h1>
                    <p className="text-slate-500">審核飼主的預約申請</p>
                </div>
            </div>

            <div className="flex gap-2">
                <Button variant={filter === "pending" ? "default" : "outline"} size="sm" onClick={() => setFilter("pending")} className={filter === "pending" ? "bg-orange-600" : ""}>
                    待審核 ({bookings.filter(b => b.status === "pending").length})
                </Button>
                <Button variant={filter === "approved" ? "default" : "outline"} size="sm" onClick={() => setFilter("approved")} className={filter === "approved" ? "bg-green-600" : ""}>
                    已核准 ({bookings.filter(b => b.status === "approved").length})
                </Button>
                <Button variant={filter === "rejected" ? "default" : "outline"} size="sm" onClick={() => setFilter("rejected")} className={filter === "rejected" ? "bg-red-600" : ""}>
                    已拒絕 ({bookings.filter(b => b.status === "rejected").length})
                </Button>
                <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")} className={filter === "all" ? "bg-slate-900" : ""}>
                    全部
                </Button>
            </div>

            <div className="space-y-4">
                {filteredBookings.map((booking) => (
                    <div key={booking.id} className={cn("rounded-xl border bg-white shadow-sm overflow-hidden", booking.status === "pending" && "border-l-4 border-l-orange-500")}>
                        <div className="p-6">
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                {/* Left: Booking Info */}
                                <div className="flex-1 space-y-4">
                                    {/* Header */}
                                    <div className="flex items-center gap-3">
                                        <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium", getStatusBadge(booking.status))}>
                                            {getStatusText(booking.status)}
                                        </span>
                                        <span className="text-sm text-slate-500">預約編號：{booking.id}</span>
                                        <span className="text-sm text-slate-400">• {booking.requestedAt}</span>
                                    </div>

                                    {/* Owner -> Sitter */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <img src={booking.owner.avatar} className="h-10 w-10 rounded-full bg-slate-100" />
                                            <div>
                                                <p className="font-medium text-slate-900">{booking.owner.name}</p>
                                                <p className="text-xs text-slate-500">飼主</p>
                                            </div>
                                        </div>
                                        <div className="text-slate-300">→</div>
                                        <div className="flex items-center gap-2">
                                            <img src={booking.sitter.avatar} className="h-10 w-10 rounded-full bg-slate-100" />
                                            <div>
                                                <p className="font-medium text-slate-900">{booking.sitter.name}</p>
                                                <p className="text-xs text-slate-500">{booking.sitter.spaceName}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pet & Dates */}
                                    <div className="flex flex-wrap items-center gap-4 text-sm">
                                        <div className="flex items-center gap-1 text-slate-600">
                                            {booking.pet.type === "cat" ? <Cat className="h-4 w-4 text-orange-500" /> : <Dog className="h-4 w-4 text-blue-500" />}
                                            <span>{booking.pet.name} ({booking.pet.breed})</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-slate-600">
                                            <Calendar className="h-4 w-4" />
                                            <span>{booking.dates.start} ~ {booking.dates.end}</span>
                                            <span className="text-slate-400">({booking.totalDays} 天)</span>
                                        </div>
                                        <div className="font-bold text-slate-900">
                                            ${booking.totalPrice.toLocaleString()}
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="rounded-lg bg-slate-50 p-3">
                                        <div className="mb-1 flex items-center gap-1 text-xs text-slate-500">
                                            <MessageCircle className="h-3 w-3" /> 飼主留言
                                        </div>
                                        <p className="text-sm text-slate-700">{booking.message}</p>
                                    </div>
                                </div>

                                {/* Right: Actions */}
                                {booking.status === "pending" && (
                                    <div className="flex gap-2 lg:flex-col lg:w-32">
                                        <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => handleAction(booking.id, "approved")}>
                                            <Check className="mr-1 h-4 w-4" /> 核准
                                        </Button>
                                        <Button variant="outline" className="flex-1 text-red-600 hover:bg-red-50" onClick={() => handleAction(booking.id, "rejected")}>
                                            <X className="mr-1 h-4 w-4" /> 拒絕
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {filteredBookings.length === 0 && (
                    <div className="rounded-xl border bg-white p-12 text-center text-slate-500">
                        沒有符合條件的預約申請
                    </div>
                )}
            </div>
        </div>
    )
}
