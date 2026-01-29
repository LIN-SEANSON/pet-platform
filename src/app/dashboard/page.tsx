"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import {
    Calendar, CheckCircle, MapPin, MessageCircle, Star, Camera, Dog, Cat,
    Plus, Edit, X, ChevronRight, CalendarDays, Send, AlertTriangle, Upload,
    DollarSign, Clock, Check, TrendingUp, Home, Users, Bell, Eye, CreditCard,
    Ban, Settings, Image, ChevronLeft, Award, Megaphone, Lightbulb, Reply
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
    MOCK_BOOKINGS, MOCK_PETS, MOCK_SITTERS, MOCK_OWNERS,
    getOwnerById, getSitterById, getPetById, getBookingsByOwnerId, getBookingsBySitterId,
    type Booking
} from "@/lib/mockData"
import { AdminOverview } from "@/components/dashboard/admin/AdminOverview"
import { AdminUsers } from "@/components/dashboard/admin/AdminUsers"
import { AdminDisputes } from "@/components/dashboard/admin/AdminDisputes"
import { AdminFinance } from "@/components/dashboard/admin/AdminFinance"
import { AdminSettings } from "@/components/dashboard/admin/AdminSettings"

// ============ SHARED MODALS ============
// ============ SHARED MODALS ============
function ChatModal({ target, onClose, isSitter }: { target: { name: string; avatar: string }; onClose: () => void; isSitter: boolean }) {
    const [message, setMessage] = useState("")
    const myRole = isSitter ? "sitter" : "owner"
    const [messages, setMessages] = useState([
        { from: isSitter ? "owner" : "sitter", text: "請問入住當天幾點可以送到？", time: "10:32" },
        { from: myRole, text: "下午兩點後都可以，我會在家等您！", time: "10:33" },
        { from: isSitter ? "owner" : "sitter", text: "好的，謝謝您！", time: "10:35" }
    ])

    const handleSend = () => {
        if (message.trim()) {
            setMessages([...messages, { from: myRole, text: message, time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }) }])
            setMessage("")
        }
    }

    const bgColor = isSitter ? "bg-green-600" : "bg-orange-600"
    const hoverColor = isSitter ? "hover:bg-green-700" : "hover:bg-orange-700"

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className={cn("flex items-center justify-between border-b px-4 py-3 text-white", bgColor)}>
                    <div className="flex items-center gap-3">
                        <img src={target.avatar} className="h-10 w-10 rounded-full bg-white" />
                        <div>
                            <p className="font-bold">{target.name}</p>
                            <p className="text-xs opacity-80">{isSitter ? "飼主" : "保姆"}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-white/20"><X className="h-5 w-5" /></button>
                </div>
                <div className="h-80 overflow-y-auto p-4 space-y-3 bg-slate-50">
                    {messages.map((msg, i) => (
                        <div key={i} className={cn("flex", msg.from === myRole ? "justify-end" : "justify-start")}>
                            <div className={cn("max-w-[75%] rounded-2xl px-4 py-2", msg.from === myRole ? `${bgColor} text-white rounded-br-none` : "bg-white text-slate-700 rounded-bl-none shadow")}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={cn("mt-1 text-xs", msg.from === myRole ? "opacity-70" : "text-slate-400")}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="border-t p-3 flex gap-2">
                    <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="輸入訊息..." className={cn("flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm focus:outline-none", isSitter ? "focus:border-green-500" : "focus:border-orange-500")} />
                    <Button onClick={handleSend} className={cn("rounded-full", bgColor, hoverColor)} size="icon"><Send className="h-4 w-4" /></Button>
                </div>
            </div>
        </div>
    )
}

function CancelModal({ booking, onClose, onConfirm }: { booking: Booking; onClose: () => void; onConfirm: () => void }) {
    const [reason, setReason] = useState("")
    const daysUntilStart = Math.ceil((new Date(booking.dates.start).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    const refundAmount = daysUntilStart >= 3 ? booking.totalPrice : Math.round(booking.totalPrice * 0.5)
    const refundPercent = daysUntilStart >= 3 ? 100 : 50
    const sitter = getSitterById(booking.sitterId)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className="flex items-center gap-3 border-b bg-red-50 px-6 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100"><AlertTriangle className="h-5 w-5 text-red-600" /></div>
                    <div><h3 className="font-bold text-slate-900">取消預約</h3><p className="text-sm text-slate-500">確定要取消這筆預約嗎？</p></div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                        <img src={sitter?.avatar} className="h-12 w-12 rounded-lg" />
                        <div><p className="font-medium text-slate-900">{sitter?.space.name}</p><p className="text-sm text-slate-500">{booking.dates.start} ~ {booking.dates.end}</p></div>
                    </div>
                    <div className={cn("rounded-lg p-4", refundPercent === 100 ? "bg-green-50 border border-green-200" : "bg-yellow-50 border border-yellow-200")}>
                        <p className={cn("text-sm font-medium", refundPercent === 100 ? "text-green-700" : "text-yellow-700")}>{refundPercent === 100 ? "✓ 可獲得全額退款" : "⚠ 超過免費取消期限"}</p>
                        <div className="mt-2 flex items-center justify-between"><span className="text-sm text-slate-600">退款金額</span><span className="text-lg font-bold text-slate-900">${refundAmount.toLocaleString()} ({refundPercent}%)</span></div>
                    </div>
                    <div><label className="mb-1 block text-sm font-medium text-slate-700">取消原因 (選填)</label><textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="請告訴我們您取消的原因..." className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-orange-500 focus:outline-none" rows={3} /></div>
                </div>
                <div className="flex gap-3 border-t bg-slate-50 px-6 py-4"><Button variant="outline" className="flex-1" onClick={onClose}>返回</Button><Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={onConfirm}>確認取消</Button></div>
            </div>
        </div>
    )
}

function DailyReportModal({ booking, onClose, onSubmit }: { booking: Booking; onClose: () => void; onSubmit: () => void }) {
    const [message, setMessage] = useState("")
    const [photoPreview, setPhotoPreview] = useState<string | null>(null)
    const pet = getPetById(booking.petId)
    const owner = getOwnerById(booking.ownerId)
    const quickMessages = ["今天吃得很好！", "睡得很香～", "玩得很開心！", "狀況穩定", "有點想家"]

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between border-b bg-orange-600 px-4 py-3 text-white flex-shrink-0">
                    <div className="flex items-center gap-3"><Camera className="h-6 w-6" /><div><p className="font-bold">每日回報</p><p className="text-xs text-orange-100">{pet?.name} 的今日狀況</p></div></div>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-white/20"><X className="h-5 w-5" /></button>
                </div>
                <div className="p-6 space-y-4 overflow-y-auto flex-1">
                    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3"><img src={pet?.avatar} className="h-12 w-12 rounded-full" /><div><p className="font-medium text-slate-900">{pet?.name}</p><p className="text-sm text-slate-500">飼主：{owner?.name}</p></div></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">上傳照片</label>{photoPreview ? (<div className="relative"><img src={photoPreview} className="w-full rounded-lg object-cover" style={{ maxHeight: 200 }} /><button onClick={() => setPhotoPreview(null)} className="absolute right-2 top-2 rounded-full bg-black/50 p-1 text-white"><X className="h-4 w-4" /></button></div>) : (<label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 hover:border-orange-500 hover:bg-orange-50 transition-colors"><Upload className="mb-2 h-8 w-8 text-slate-400" /><span className="text-sm text-slate-500">點擊上傳照片</span><input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) setPhotoPreview(URL.createObjectURL(file)) }} /></label>)}</div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">快速選擇</label><div className="flex flex-wrap gap-2">{quickMessages.map((msg, i) => (<button key={i} onClick={() => setMessage(msg)} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 hover:border-orange-500 hover:bg-orange-50">{msg}</button>))}</div></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">今日回報內容</label><textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="描述一下寵物今天的狀況..." className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-orange-500 focus:outline-none" rows={3} /></div>
                </div>
                <div className="flex gap-3 border-t bg-slate-50 px-6 py-4 flex-shrink-0"><Button variant="outline" className="flex-1" onClick={onClose}>取消</Button><Button className="flex-1 bg-orange-600 hover:bg-orange-700" onClick={onSubmit}><Camera className="mr-2 h-4 w-4" /> 發送回報</Button></div>
            </div>
        </div>
    )
}

function WithdrawModal({ balance, onClose }: { balance: number; onClose: () => void }) {
    const [amount, setAmount] = useState(balance.toString())
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between border-b bg-green-600 px-4 py-3 text-white"><div className="flex items-center gap-3"><CreditCard className="h-6 w-6" /><div><p className="font-bold">申請提領</p><p className="text-xs text-green-100">可提領餘額：${balance.toLocaleString()}</p></div></div><button onClick={onClose} className="rounded-full p-1 hover:bg-white/20"><X className="h-5 w-5" /></button></div>
                <div className="p-6 space-y-4">
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">提領金額</label><input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full rounded-lg border border-slate-300 p-3 text-lg font-bold focus:border-green-500 focus:outline-none" /></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">轉入帳戶</label><div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><div className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-slate-400" /><span className="font-medium text-slate-700">**** **** **** 1234</span></div><Button variant="ghost" size="sm">變更</Button></div></div>
                    <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-3 text-sm text-yellow-700">⚠️ 提領將於 1-3 個工作天內匯入您的帳戶</div>
                </div>
                <div className="flex gap-3 border-t bg-slate-50 px-6 py-4"><Button variant="outline" className="flex-1" onClick={onClose}>取消</Button><Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={onClose}>確認提領</Button></div>
            </div>
        </div>
    )
}

function SpaceManageModal({ sitter, onClose }: { sitter: typeof MOCK_SITTERS[0]; onClose: () => void }) {
    const [price, setPrice] = useState(sitter.space.pricePerDay.toString())
    const [isPaused, setIsPaused] = useState(false)
    const [services, setServices] = useState({ feeding: true, grooming: false, medication: true, walking: false, webcam: true })
    const serviceList = [{ key: "feeding", label: "餵食", icon: "🍽️" }, { key: "grooming", label: "梳毛", icon: "🪮" }, { key: "medication", label: "餵藥", icon: "💊" }, { key: "walking", label: "遛狗", icon: "🦮" }, { key: "webcam", label: "即時視訊", icon: "📹" }]

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between border-b bg-slate-900 px-4 py-3 text-white flex-shrink-0"><div className="flex items-center gap-3"><Settings className="h-6 w-6" /><div><p className="font-bold">空間管理</p><p className="text-xs text-slate-300">{sitter.space.name}</p></div></div><button onClick={onClose} className="rounded-full p-1 hover:bg-white/20"><X className="h-5 w-5" /></button></div>
                <div className="p-6 space-y-6 overflow-y-auto flex-1">
                    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4"><div><p className="font-medium text-slate-900">暫停接單</p><p className="text-sm text-slate-500">暫時不接受新預約</p></div><button onClick={() => setIsPaused(!isPaused)} className={cn("relative h-6 w-11 rounded-full transition-colors", isPaused ? "bg-red-500" : "bg-slate-300")}><span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", isPaused ? "translate-x-5" : "translate-x-0.5")} /></button></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">每日價格</label><div className="flex items-center gap-2"><span className="text-lg text-slate-500">$</span><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-32 rounded-lg border border-slate-300 p-2 text-lg font-bold focus:border-green-500 focus:outline-none" /><span className="text-slate-500">/ 天</span></div></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">提供服務</label><div className="space-y-2">{serviceList.map((s) => (<label key={s.key} className="flex items-center justify-between rounded-lg bg-slate-50 p-3 cursor-pointer hover:bg-slate-100"><span className="flex items-center gap-2"><span>{s.icon}</span><span className="text-slate-700">{s.label}</span></span><input type="checkbox" checked={services[s.key as keyof typeof services]} onChange={(e) => setServices({ ...services, [s.key]: e.target.checked })} className="h-5 w-5 rounded border-slate-300 text-green-600 focus:ring-green-500" /></label>))}</div></div>
                    <div><label className="mb-2 block text-sm font-medium text-slate-700">空間照片</label><div className="grid grid-cols-3 gap-2">{[1, 2, 3].map((i) => (<div key={i} className="aspect-square rounded-lg bg-slate-100 flex items-center justify-center"><Image className="h-8 w-8 text-slate-300" /></div>))}<label className="aspect-square rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 hover:bg-green-50"><Plus className="h-6 w-6 text-slate-400" /><span className="text-xs text-slate-400">新增</span><input type="file" accept="image/*" className="hidden" /></label></div></div>
                </div>
                <div className="flex gap-3 border-t bg-slate-50 px-6 py-4 flex-shrink-0"><Button variant="outline" className="flex-1" onClick={onClose}>取消</Button><Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={onClose}>儲存變更</Button></div>
            </div>
        </div>
    )
}

// ============ SITTER SIDEBAR COMPONENTS ============
function CalendarView({ bookings, blockedDates, onBlockDate }: { bookings: Booking[]; blockedDates: string[]; onBlockDate: (date: string) => void }) {
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1, 1))
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()
    const days = Array.from({ length: daysInMonth }, (_, i) => { const date = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`; const hasBooking = bookings.some(b => { const start = new Date(b.dates.start); const end = new Date(b.dates.end); const current = new Date(date); return current >= start && current <= end && (b.status === "confirmed" || b.status === "active") }); const isBlocked = blockedDates.includes(date); return { date, day: i + 1, hasBooking, isBlocked } })
    const monthNames = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]

    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))} className="p-1 hover:bg-slate-100 rounded"><ChevronLeft className="h-5 w-5" /></button><h3 className="font-bold text-slate-900">{currentMonth.getFullYear()} {monthNames[currentMonth.getMonth()]}</h3><button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))} className="p-1 hover:bg-slate-100 rounded"><ChevronRight className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500 mb-2">{["日", "一", "二", "三", "四", "五", "六"].map(d => <div key={d}>{d}</div>)}</div>
            <div className="grid grid-cols-7 gap-1">{Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}{days.map(({ date, day, hasBooking, isBlocked }) => (<button key={date} onClick={() => !hasBooking && onBlockDate(date)} className={cn("aspect-square rounded-lg text-sm flex items-center justify-center transition-colors", hasBooking ? "bg-green-500 text-white cursor-default" : isBlocked ? "bg-red-100 text-red-600" : "hover:bg-slate-100 text-slate-700")}>{day}</button>))}</div>
            <div className="mt-4 flex gap-4 text-xs text-slate-500"><span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-green-500" /> 有預約</span><span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-red-100" /> 已封鎖</span></div>
        </div>
    )
}

function IncomeChart() {
    const data = [{ month: "11月", amount: 8500 }, { month: "12月", amount: 12000 }, { month: "1月", amount: 15200 }]
    const maxAmount = Math.max(...data.map(d => d.amount))
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-4 font-bold text-slate-900">收入趨勢</h3>
            <div className="flex items-end gap-4 h-32">{data.map((d, i) => (<div key={i} className="flex-1 flex flex-col items-center"><div className="w-full bg-slate-100 rounded-t relative" style={{ height: 100 }}><div className="absolute bottom-0 w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t transition-all" style={{ height: `${(d.amount / maxAmount) * 100}%` }} /></div><span className="mt-2 text-xs text-slate-500">{d.month}</span><span className="text-sm font-bold text-slate-900">${(d.amount / 1000).toFixed(1)}k</span></div>))}</div>
        </div>
    )
}

function ReviewsSection() {
    const reviews = [{ id: 1, owner: "飼主15號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner15", rating: 5, text: "超讚的保姆！我家貓咪很開心～", date: "2026-01-25", replied: false }, { id: 2, owner: "飼主9號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner9", rating: 4, text: "每天都有照片回報，很放心！", date: "2026-01-20", replied: true }, { id: 3, owner: "飼主12號", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Owner12", rating: 5, text: "非常細心照顧，下次還會選擇！", date: "2026-01-15", replied: false }]
    const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-slate-900">評價管理</h3><div className="flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /><span className="font-bold">{avgRating}</span><span className="text-slate-500">({reviews.length} 則)</span></div></div>
            <div className="space-y-4">{reviews.map((review) => (<div key={review.id} className="rounded-lg bg-slate-50 p-3"><div className="mb-2 flex items-center justify-between"><div className="flex items-center gap-2"><img src={review.avatar} className="h-8 w-8 rounded-full" /><div><p className="text-sm font-medium text-slate-900">{review.owner}</p><div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(i => (<Star key={i} className={cn("h-3 w-3", i <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-200")} />))}</div></div></div><span className="text-xs text-slate-400">{review.date}</span></div><p className="text-sm text-slate-600 mb-2">"{review.text}"</p>{review.replied ? (<span className="text-xs text-green-600">✓ 已回覆</span>) : (<Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-50 p-0 h-auto"><Reply className="mr-1 h-3 w-3" /> 回覆評價</Button>)}</div>))}</div>
        </div>
    )
}

function TransactionsList() {
    const transactions = [{ id: 1, type: "income", amount: 3696, description: "BK-006 入帳", date: "2026-01-20", status: "completed" }, { id: 2, type: "income", amount: 4224, description: "BK-004 待入帳", date: "2026-02-03", status: "pending" }, { id: 3, type: "withdraw", amount: -8000, description: "提領至銀行", date: "2026-01-18", status: "completed" }]
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-4 font-bold text-slate-900">交易明細</h3>
            <div className="space-y-3">{transactions.map((t) => (<div key={t.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"><div className="flex items-center gap-3"><div className={cn("h-8 w-8 rounded-full flex items-center justify-center", t.type === "income" ? "bg-green-100" : "bg-red-100")}>{t.type === "income" ? <TrendingUp className="h-4 w-4 text-green-600" /> : <CreditCard className="h-4 w-4 text-red-600" />}</div><div><p className="text-sm font-medium text-slate-900">{t.description}</p><p className="text-xs text-slate-400">{t.date}</p></div></div><div className="text-right"><p className={cn("font-bold", t.amount > 0 ? "text-green-600" : "text-red-600")}>{t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toLocaleString()}</p><span className={cn("text-xs", t.status === "pending" ? "text-orange-500" : "text-slate-400")}>{t.status === "pending" ? "處理中" : "已完成"}</span></div></div>))}</div>
        </div>
    )
}

// ============ TIMELINE ============
const TIMELINE_STEPS = [{ key: "booked", label: "已預約" }, { key: "confirmed", label: "保姆確認" }, { key: "paid", label: "付款完成" }, { key: "checkin", label: "入住中" }, { key: "checkout", label: "已完成" }, { key: "reviewed", label: "已評價" }]

function BookingTimeline({ timeline }: { timeline: string[] }) {
    return (
        <div className="flex items-center justify-between">{TIMELINE_STEPS.map((step, index) => { const isCompleted = timeline.includes(step.key); const isCurrent = timeline[timeline.length - 1] === step.key; return (<div key={step.key} className="flex flex-1 items-center"><div className="flex flex-col items-center"><div className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs", isCompleted ? "bg-green-500 text-white" : "bg-slate-200 text-slate-400", isCurrent && "ring-2 ring-green-300")}>{isCompleted ? <CheckCircle className="h-3 w-3" /> : index + 1}</div><span className={cn("mt-1 text-xs", isCompleted ? "text-green-600" : "text-slate-400")}>{step.label}</span></div>{index < TIMELINE_STEPS.length - 1 && (<div className={cn("flex-1 h-0.5 mx-1", isCompleted && timeline.includes(TIMELINE_STEPS[index + 1]?.key) ? "bg-green-500" : "bg-slate-200")} />)}</div>) })}</div>
    )
}

// ============ MAIN DASHBOARD ============
export default function UnifiedDashboardPage() {
    const { user } = useAuth()
    const isSitter = user?.role === "sitter"
    const isAdmin = user?.role === "admin"
    const [activeTab, setActiveTab] = useState(isAdmin ? "overview" : isSitter ? "pending" : "upcoming")
    const [bookings, setBookings] = useState(MOCK_BOOKINGS)
    const [chatTarget, setChatTarget] = useState<{ name: string; avatar: string } | null>(null)
    const [cancelBooking, setCancelBooking] = useState<Booking | null>(null)
    const [reportBooking, setReportBooking] = useState<Booking | null>(null)
    const [showDailyReport, setShowDailyReport] = useState<string | null>(null)
    const [showWithdraw, setShowWithdraw] = useState(false)
    const [showSpaceManage, setShowSpaceManage] = useState(false)
    const [blockedDates, setBlockedDates] = useState<string[]>(["2026-02-14", "2026-02-15"])

    const currentSitter = MOCK_SITTERS[0]
    const userBookings = isAdmin ? [] : isSitter ? bookings.filter(b => b.sitterId === "sitter_001") : bookings.filter(b => ["owner_001", "owner_003", "owner_012", "owner_015"].includes(b.ownerId))

    const adminTabs = [
        { id: "overview", label: "總覽", filter: () => true },
        { id: "users", label: "會員管理", filter: () => true },
        { id: "disputes", label: "爭議處理", filter: () => true },
        { id: "finance", label: "財務管理", filter: () => true },
        { id: "settings", label: "系統設定", filter: () => true },
    ]
    const ownerTabs = [{ id: "upcoming", label: "即將到來", filter: (b: Booking) => b.status === "confirmed" }, { id: "active", label: "進行中", filter: (b: Booking) => b.status === "active" }, { id: "completed", label: "歷史紀錄", filter: (b: Booking) => b.status === "completed" }, { id: "cancelled", label: "已取消", filter: (b: Booking) => b.status === "cancelled" }]
    const sitterTabs = [{ id: "pending", label: "新請求", filter: (b: Booking) => b.status === "pending" }, { id: "active", label: "照顧中", filter: (b: Booking) => b.status === "active" }, { id: "upcoming", label: "即將到來", filter: (b: Booking) => b.status === "confirmed" }, { id: "completed", label: "歷史紀錄", filter: (b: Booking) => b.status === "completed" }]
    const tabs = isAdmin ? adminTabs : isSitter ? sitterTabs : ownerTabs
    const getFilteredBookings = () => { const tab = tabs.find(t => t.id === activeTab); return tab ? userBookings.filter(tab.filter) : userBookings }

    const handleAccept = (id: string) => setBookings(bookings.map(b => b.id === id ? { ...b, status: "confirmed" as const, timeline: [...b.timeline, "confirmed"] } : b))
    const handleReject = (id: string) => setBookings(bookings.map(b => b.id === id ? { ...b, status: "rejected" as const } : b))
    const handleCancel = () => { if (cancelBooking) { setBookings(bookings.map(b => b.id === cancelBooking.id ? { ...b, status: "cancelled" as const } : b)); setCancelBooking(null) } }
    const handleBlockDate = (date: string) => blockedDates.includes(date) ? setBlockedDates(blockedDates.filter(d => d !== date)) : setBlockedDates([...blockedDates, date])

    const activeCount = userBookings.filter(b => b.status === "active").length
    const pendingCount = userBookings.filter(b => b.status === "pending" || b.status === "confirmed").length
    const completedEarnings = isSitter ? userBookings.filter(b => b.status === "completed").reduce((sum, b) => sum + b.sitterEarnings, 0) : userBookings.filter(b => b.status === "completed").reduce((sum, b) => sum + b.totalPrice, 0)
    const pendingEarnings = isSitter ? userBookings.filter(b => b.status === "active" || b.status === "confirmed").reduce((sum, b) => sum + b.sitterEarnings, 0) : 0

    return (
        <div className="container mx-auto px-4 py-8">
            {chatTarget && <ChatModal target={chatTarget} onClose={() => setChatTarget(null)} isSitter={isSitter} />}
            {cancelBooking && <CancelModal booking={cancelBooking} onClose={() => setCancelBooking(null)} onConfirm={handleCancel} />}
            {reportBooking && <DailyReportModal booking={reportBooking} onClose={() => setReportBooking(null)} onSubmit={() => setReportBooking(null)} />}
            {showWithdraw && <WithdrawModal balance={completedEarnings} onClose={() => setShowWithdraw(false)} />}
            {showSpaceManage && <SpaceManageModal sitter={currentSitter} onClose={() => setShowSpaceManage(false)} />}

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div><h1 className="text-2xl font-bold text-slate-900">{isAdmin ? "管理員中控台" : isSitter ? "保姆工作台" : "我的行程"}</h1><p className="text-slate-500">歡迎回來，{user?.name || "用戶"}！</p></div>
                <div className="flex gap-2">{isSitter ? (<><Button variant="outline" onClick={() => setShowSpaceManage(true)}><Settings className="mr-2 h-4 w-4" /> 空間管理</Button><Button className="bg-green-600 hover:bg-green-700" onClick={() => setShowWithdraw(true)}><CreditCard className="mr-2 h-4 w-4" /> 申請提領</Button></>) : (<Button className="bg-orange-600 hover:bg-orange-700" asChild><Link href="/search"><Plus className="mr-2 h-4 w-4" /> 新增預約</Link></Button>)}</div>
            </div>

            {/* Stats */}
            {!isAdmin && (
                <div className="mb-8 grid gap-4 grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{isSitter ? "照顧中" : "進行中"}</p><Dog className="h-5 w-5 text-blue-500" /></div><h3 className="mt-2 text-2xl font-bold text-slate-900">{activeCount}</h3></div>
                    <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{isSitter ? "待處理" : "待確認"}</p><Clock className="h-5 w-5 text-orange-500" /></div><h3 className="mt-2 text-2xl font-bold text-slate-900">{pendingCount}</h3></div>
                    <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{isSitter ? "可提領" : "本月消費"}</p><DollarSign className="h-5 w-5 text-green-500" /></div><h3 className={cn("mt-2 text-2xl font-bold", isSitter ? "text-green-600" : "text-slate-900")}>${completedEarnings.toLocaleString()}</h3></div>
                    {isSitter ? (<div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">待入帳</p><TrendingUp className="h-5 w-5 text-purple-500" /></div><h3 className="mt-2 text-2xl font-bold text-slate-900">${pendingEarnings.toLocaleString()}</h3></div>) : (<div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">累計訂單</p><Calendar className="h-5 w-5 text-purple-500" /></div><h3 className="mt-2 text-2xl font-bold text-slate-900">{userBookings.length}</h3></div>)}
                </div>
            )}

            <div className={cn("grid gap-8", isSitter ? "lg:grid-cols-3" : "")}>
                <div className={cn(isSitter ? "lg:col-span-2" : "", "space-y-6")}>
                    {/* Tabs */}
                    <div className="flex gap-2 overflow-x-auto pb-2">{tabs.map((tab) => { const count = userBookings.filter(tab.filter).length; return (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors", activeTab === tab.id ? (isSitter ? "bg-green-600 text-white" : isAdmin ? "bg-purple-600 text-white" : "bg-orange-600 text-white") : "bg-white border text-slate-600 hover:bg-slate-50")}>{tab.label}{!isAdmin && <span className={cn("rounded-full px-2 py-0.5 text-xs", activeTab === tab.id ? "bg-white/20" : "bg-slate-100")}>{count}</span>}</button>) })}</div>

                    {isAdmin ? (
                        <div className="animate-in fade-in duration-300">
                            {activeTab === "overview" && <AdminOverview />}
                            {activeTab === "users" && <AdminUsers />}
                            {activeTab === "disputes" && <AdminDisputes />}
                            {activeTab === "finance" && <AdminFinance />}
                            {activeTab === "settings" && <AdminSettings />}
                        </div>
                    ) : (
                        /* Booking Cards */
                        <div className="space-y-4">
                            {getFilteredBookings().map((booking) => {
                                const owner = getOwnerById(booking.ownerId)
                                const sitter = getSitterById(booking.sitterId)
                                const pet = getPetById(booking.petId)
                                const daysUntilStart = Math.ceil((new Date(booking.dates.start).getTime() - Date.now()) / (1000 * 60 * 60 * 24))

                                return (
                                    <div key={booking.id} className={cn("rounded-xl border bg-white shadow-sm overflow-hidden", booking.status === "pending" && "border-l-4 border-l-orange-500")}>
                                        <div className="flex items-center justify-between border-b bg-slate-50 px-4 py-2"><span className="text-sm text-slate-500">預約編號：{booking.id}</span><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", booking.status === "pending" ? "bg-orange-100 text-orange-700" : booking.status === "confirmed" ? "bg-blue-100 text-blue-700" : booking.status === "active" ? "bg-green-100 text-green-700" : booking.status === "completed" ? "bg-slate-100 text-slate-700" : "bg-red-100 text-red-700")}>{booking.status === "pending" ? "待確認" : booking.status === "confirmed" ? "已確認" : booking.status === "active" ? "進行中" : booking.status === "completed" ? "已完成" : "已取消"}</span></div>
                                        <div className="p-4 space-y-4">
                                            <div className="flex gap-4"><img src={isSitter ? pet?.avatar : sitter?.avatar} alt="avatar" className="h-16 w-16 rounded-xl bg-slate-100 flex-shrink-0" /><div className="flex-1 min-w-0"><h3 className="font-bold text-slate-900 truncate">{isSitter ? pet?.name : sitter?.space.name}</h3><p className="text-sm text-slate-500">{isSitter ? `飼主：${owner?.name}` : sitter?.name}</p>{!isSitter && sitter && (<div className="mt-1 flex items-center gap-1 text-xs text-slate-400"><MapPin className="h-3 w-3" /><span className="truncate">{sitter.space.address}</span></div>)}{isSitter && pet && (<div className="mt-1 flex items-center gap-1 text-xs text-slate-500">{pet.type === "cat" ? <Cat className="h-3 w-3 text-orange-500" /> : <Dog className="h-3 w-3 text-blue-500" />}<span>{pet.breed} • {pet.age}歲</span></div>)}</div>{!isSitter && pet && (<div className="flex items-center gap-2 flex-shrink-0"><img src={pet.avatar} alt={pet.name} className="h-10 w-10 rounded-full bg-slate-100 border-2 border-white shadow" /><div className="flex items-center gap-1">{pet.type === "cat" ? <Cat className="h-3 w-3 text-orange-500" /> : <Dog className="h-3 w-3 text-blue-500" />}<span className="text-sm font-medium text-slate-700">{pet.name}</span></div></div>)}</div>
                                            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3"><div className="flex items-center gap-2 text-sm"><CalendarDays className="h-4 w-4 text-slate-400" /><span className="text-slate-700">{booking.dates.start} ~ {booking.dates.end}</span>{daysUntilStart > 0 && booking.status !== "completed" && booking.status !== "cancelled" && (<span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">{daysUntilStart} 天後</span>)}</div><div className={cn("text-lg font-bold", isSitter ? "text-green-600" : "text-slate-900")}>${isSitter ? booking.sitterEarnings.toLocaleString() : booking.totalPrice.toLocaleString()}{isSitter && <span className="text-xs font-normal text-slate-500 ml-1">入袋</span>}</div></div>
                                            {booking.status === "pending" && booking.message && (<div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">"{booking.message}"</div>)}
                                            {booking.status !== "pending" && booking.status !== "cancelled" && <BookingTimeline timeline={booking.timeline} />}
                                            {booking.status === "active" && booking.dailyReports && !isSitter && (<div className="rounded-lg border border-orange-200 bg-orange-50 p-3"><button onClick={() => setShowDailyReport(showDailyReport === booking.id ? null : booking.id)} className="flex w-full items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium text-orange-700"><Camera className="h-4 w-4" />每日回報 ({booking.dailyReports.length} 則)</div><ChevronRight className={cn("h-4 w-4 text-orange-500 transition-transform", showDailyReport === booking.id && "rotate-90")} /></button>{showDailyReport === booking.id && (<div className="mt-3 space-y-3">{booking.dailyReports.map((report, i) => (<div key={i} className="flex gap-3 rounded-lg bg-white p-3"><img src={report.photo} alt="Daily report" className="h-16 w-16 rounded-lg object-cover" /><div><p className="text-xs text-slate-400">{report.date}</p><p className="text-sm text-slate-700">{report.message}</p></div></div>))}</div>)}</div>)}
                                            <div className="flex flex-wrap gap-2">
                                                {isSitter && booking.status === "pending" && (<><Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleAccept(booking.id)}><Check className="mr-1 h-4 w-4" /> 接受</Button><Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50" onClick={() => handleReject(booking.id)}><X className="mr-1 h-4 w-4" /> 拒絕</Button><Button size="sm" variant="outline" onClick={() => owner && setChatTarget(owner)}><MessageCircle className="mr-1 h-4 w-4" /> 聯繫飼主</Button></>)}
                                                {isSitter && booking.status === "active" && (<><Button size="sm" className="bg-orange-600 hover:bg-orange-700" onClick={() => setReportBooking(booking)}><Camera className="mr-1 h-4 w-4" /> 每日回報</Button><Button size="sm" variant="outline" onClick={() => owner && setChatTarget(owner)}><MessageCircle className="mr-1 h-4 w-4" /> 聯繫飼主</Button></>)}
                                                {!isSitter && booking.status === "confirmed" && (<><Button variant="outline" size="sm" onClick={() => sitter && setChatTarget({ name: sitter.name, avatar: sitter.avatar })}><MessageCircle className="mr-1 h-4 w-4" /> 聯繫保姆</Button><Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => setCancelBooking(booking)}><X className="mr-1 h-4 w-4" /> 取消預約</Button></>)}
                                                {!isSitter && booking.status === "active" && (<Button variant="outline" size="sm" onClick={() => sitter && setChatTarget({ name: sitter.name, avatar: sitter.avatar })}><MessageCircle className="mr-1 h-4 w-4" /> 聯繫保姆</Button>)}
                                                {!isSitter && booking.status === "completed" && !booking.hasReview && (<Button size="sm" className="bg-orange-600 hover:bg-orange-700"><Star className="mr-1 h-4 w-4" /> 撰寫評價</Button>)}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                            {getFilteredBookings().length === 0 && (<div className="flex flex-col items-center justify-center rounded-xl border bg-white py-16 text-center"><div className="mb-4 rounded-full bg-slate-100 p-4"><Calendar className="h-8 w-8 text-slate-400" /></div><h3 className="text-lg font-medium text-slate-900">沒有相關資料</h3><p className="mb-4 text-slate-500">{isSitter ? "目前沒有新的請求" : "開始尋找適合的保姆吧！"}</p>{!isSitter && (<Button className="bg-orange-600 hover:bg-orange-700" asChild><Link href="/search">去逛逛</Link></Button>)}</div>)}
                        </div>
                    )}
                </div>

                {/* Sitter Sidebar */}
                {isSitter && (
                    <div className="space-y-6">
                        <CalendarView bookings={userBookings} blockedDates={blockedDates} onBlockDate={handleBlockDate} />
                        <IncomeChart />
                        <ReviewsSection />
                        <TransactionsList />
                        <div className="rounded-xl border bg-gradient-to-br from-purple-500 to-purple-600 p-4 text-white shadow-sm"><div className="mb-3 flex items-center gap-2"><Award className="h-5 w-5" /><h3 className="font-bold">成就徽章</h3></div><div className="flex gap-2"><div className="flex flex-col items-center rounded-lg bg-white/20 p-2"><span className="text-2xl">🌟</span><span className="text-xs">新星保姆</span></div><div className="flex flex-col items-center rounded-lg bg-white/20 p-2"><span className="text-2xl">💯</span><span className="text-xs">好評滿滿</span></div><div className="flex flex-col items-center rounded-lg bg-white/20 p-2"><span className="text-2xl">📸</span><span className="text-xs">勤勞回報</span></div></div></div>
                        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="mb-2 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-blue-600" /><h3 className="font-bold text-blue-900">技巧提示</h3></div><ul className="space-y-2 text-sm text-blue-700"><li>• 每天上傳照片可提升好評率 15%</li><li>• 30 分鐘內回覆訊息能吸引更多客人</li><li>• 完整的空間介紹可增加 40% 瀏覽量</li></ul></div>
                        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4"><div className="mb-2 flex items-center gap-2"><Megaphone className="h-5 w-5 text-orange-600" /><h3 className="font-bold text-orange-900">平台公告</h3></div><p className="text-sm text-orange-700">🎉 春節期間（2/1-2/5）接單可獲得 20% 獎金加成！</p></div>
                    </div>
                )}
            </div>
        </div>
    )
}
