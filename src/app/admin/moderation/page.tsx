"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Flag, Image, MessageCircle, Trash2, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const MOCK_REPORTS = [
    {
        id: "r_001",
        type: "photo",
        reporter: "匿名用戶",
        target: "王小美的空間照片",
        reason: "照片模糊，疑似盜圖",
        status: "pending",
        reportedAt: "2026-01-28",
        imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: "r_002",
        type: "review",
        reporter: "林小華",
        target: "陳大明對王小美的評論",
        reason: "人身攻擊、不實指控",
        status: "pending",
        reportedAt: "2026-01-29",
        content: "這個保姆根本不會照顧動物，態度差，千萬不要選！！！"
    },
    {
        id: "r_003",
        type: "photo",
        reporter: "系統自動偵測",
        target: "新申請空間照片",
        reason: "疑似包含不當內容",
        status: "resolved",
        reportedAt: "2026-01-27",
        resolution: "照片已下架"
    }
]

export default function ModerationPage() {
    const [reports, setReports] = useState(MOCK_REPORTS)
    const [filter, setFilter] = useState("pending")

    const filteredReports = reports.filter(r => filter === "all" || r.status === filter)

    const handleAction = (id: string, action: "approve" | "remove") => {
        setReports(reports.map(r => r.id === id ? { ...r, status: "resolved", resolution: action === "approve" ? "內容保留" : "已下架" } : r))
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">內容審核</h1>
                    <p className="text-slate-500">審核被舉報的照片、評論與其他內容</p>
                </div>
            </div>

            <div className="flex gap-2">
                <Button variant={filter === "pending" ? "default" : "outline"} size="sm" onClick={() => setFilter("pending")} className={filter === "pending" ? "bg-orange-600" : ""}>
                    待審核 ({reports.filter(r => r.status === "pending").length})
                </Button>
                <Button variant={filter === "resolved" ? "default" : "outline"} size="sm" onClick={() => setFilter("resolved")} className={filter === "resolved" ? "bg-green-600" : ""}>
                    已處理 ({reports.filter(r => r.status === "resolved").length})
                </Button>
                <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")} className={filter === "all" ? "bg-slate-900" : ""}>
                    全部
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredReports.map((report) => (
                    <div key={report.id} className={cn("rounded-xl border bg-white shadow-sm overflow-hidden", report.status === "pending" && "border-orange-200")}>
                        {report.imageUrl && (
                            <div className="aspect-video w-full bg-slate-100">
                                <img src={report.imageUrl} alt="Reported content" className="h-full w-full object-cover" />
                            </div>
                        )}
                        <div className="p-4">
                            <div className="mb-2 flex items-center gap-2">
                                {report.type === "photo" ? <Image className="h-4 w-4 text-blue-500" /> : <MessageCircle className="h-4 w-4 text-purple-500" />}
                                <span className="text-sm font-medium text-slate-900">{report.type === "photo" ? "照片" : "評論"}</span>
                                <span className={cn("ml-auto rounded-full px-2 py-0.5 text-xs", report.status === "pending" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700")}>
                                    {report.status === "pending" ? "待處理" : "已處理"}
                                </span>
                            </div>

                            <p className="mb-1 text-sm text-slate-700"><strong>對象：</strong>{report.target}</p>
                            <p className="mb-2 text-sm text-slate-500"><strong>檢舉原因：</strong>{report.reason}</p>

                            {report.content && (
                                <div className="mb-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-600 italic">
                                    "{report.content}"
                                </div>
                            )}

                            <p className="mb-3 text-xs text-slate-400">舉報人：{report.reporter} • {report.reportedAt}</p>

                            {report.status === "pending" ? (
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="flex-1" onClick={() => handleAction(report.id, "approve")}>
                                        <CheckCircle className="mr-1 h-4 w-4 text-green-600" /> 保留
                                    </Button>
                                    <Button size="sm" variant="outline" className="flex-1 text-red-600 hover:bg-red-50" onClick={() => handleAction(report.id, "remove")}>
                                        <Trash2 className="mr-1 h-4 w-4" /> 下架
                                    </Button>
                                </div>
                            ) : (
                                <p className="text-sm text-green-600">✓ {report.resolution}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
