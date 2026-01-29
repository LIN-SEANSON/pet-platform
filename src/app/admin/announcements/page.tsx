"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Megaphone, Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { cn } from "@/lib/utils"

const MOCK_ANNOUNCEMENTS = [
    {
        id: "a_001",
        title: "🎉 春節假期服務調整公告",
        content: "親愛的用戶您好，春節期間 (1/28 ~ 2/4) 客服回覆時間將延長至 48 小時，造成不便敬請見諒。",
        status: "active",
        createdAt: "2026-01-25",
        views: 1234
    },
    {
        id: "a_002",
        title: "新功能上線：即時聊天室",
        content: "現在您可以直接在平台上與保姆即時溝通，無需交換私人聯絡方式！",
        status: "draft",
        createdAt: "2026-01-28",
        views: 0
    }
]

export default function AnnouncementsPage() {
    const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS)
    const [isEditing, setIsEditing] = useState(false)
    const [editForm, setEditForm] = useState({ title: "", content: "" })

    const toggleStatus = (id: string) => {
        setAnnouncements(announcements.map(a => a.id === id ? { ...a, status: a.status === "active" ? "draft" : "active" } : a))
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">平台公告</h1>
                    <p className="text-slate-500">管理首頁的公告內容</p>
                </div>
                <Button className="bg-orange-600 hover:bg-orange-700" onClick={() => setIsEditing(true)}>
                    <Plus className="mr-2 h-4 w-4" /> 新增公告
                </Button>
            </div>

            {/* New Announcement Form */}
            {isEditing && (
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h3 className="mb-4 font-bold text-slate-900">新增公告</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">標題</label>
                            <input
                                type="text"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                                placeholder="輸入公告標題..."
                                value={editForm.title}
                                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">內容</label>
                            <textarea
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                                rows={4}
                                placeholder="輸入公告內容..."
                                value={editForm.content}
                                onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsEditing(false)}>取消</Button>
                            <Button className="bg-orange-600 hover:bg-orange-700" onClick={() => {
                                setAnnouncements([{ id: `a_${Date.now()}`, ...editForm, status: "draft", createdAt: new Date().toISOString().split('T')[0], views: 0 }, ...announcements])
                                setEditForm({ title: "", content: "" })
                                setIsEditing(false)
                            }}>發布公告</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Announcements List */}
            <div className="space-y-4">
                {announcements.map((announcement) => (
                    <div key={announcement.id} className={cn("rounded-xl border bg-white p-6 shadow-sm", announcement.status === "active" && "border-l-4 border-l-green-500")}>
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <div className="flex-1">
                                <div className="mb-2 flex items-center gap-2">
                                    <Megaphone className={cn("h-5 w-5", announcement.status === "active" ? "text-green-500" : "text-slate-400")} />
                                    <h3 className="font-bold text-slate-900">{announcement.title}</h3>
                                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", announcement.status === "active" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600")}>
                                        {announcement.status === "active" ? "已上線" : "草稿"}
                                    </span>
                                </div>
                                <p className="mb-2 text-slate-600">{announcement.content}</p>
                                <p className="text-xs text-slate-400">建立於 {announcement.createdAt} • {announcement.views} 次瀏覽</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" title="編輯">
                                    <Edit className="h-4 w-4 text-slate-500" />
                                </Button>
                                <Button variant="ghost" size="icon" title={announcement.status === "active" ? "下架" : "上線"} onClick={() => toggleStatus(announcement.id)}>
                                    {announcement.status === "active" ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-green-500" />}
                                </Button>
                                <Button variant="ghost" size="icon" title="刪除">
                                    <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
