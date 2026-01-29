"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageSquareWarning, ArrowRight, Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

const MOCK_DISPUTES = [
    {
        id: "d_001",
        orderId: "#1234",
        status: "pending",
        createdAt: "2026-01-28",
        owner: { name: "林小華", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lin" },
        sitter: { name: "王小美", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Wang" },
        issue: "保姆未按時回報寵物狀況，且照片中環境髒亂。",
        amount: 6000
    },
    {
        id: "d_002",
        orderId: "#1189",
        status: "resolved",
        createdAt: "2026-01-25",
        owner: { name: "張志豪", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang" },
        sitter: { name: "陳大明", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chen" },
        issue: "飼主取消預約後要求全額退款，但已超過取消期限。",
        amount: 4500,
        resolution: "部分退款 50%"
    }
]

export function AdminDisputes() {
    const [disputes] = useState(MOCK_DISPUTES)
    const [filter, setFilter] = useState("all")

    const filteredDisputes = disputes.filter(d => filter === "all" || d.status === filter)

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">爭議處理中心</h2>
                    <p className="text-slate-500">處理飼主與保姆之間的糾紛</p>
                </div>
            </div>

            <div className="flex gap-2">
                <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")} className={filter === "all" ? "bg-slate-900" : ""}>
                    全部 ({disputes.length})
                </Button>
                <Button variant={filter === "pending" ? "default" : "outline"} size="sm" onClick={() => setFilter("pending")} className={filter === "pending" ? "bg-orange-600" : ""}>
                    待處理 ({disputes.filter(d => d.status === "pending").length})
                </Button>
                <Button variant={filter === "resolved" ? "default" : "outline"} size="sm" onClick={() => setFilter("resolved")} className={filter === "resolved" ? "bg-green-600" : ""}>
                    已解決 ({disputes.filter(d => d.status === "resolved").length})
                </Button>
            </div>

            <div className="space-y-4">
                {filteredDisputes.map((dispute) => (
                    <div key={dispute.id} className={cn("rounded-xl border bg-white p-6 shadow-sm", dispute.status === "pending" && "border-l-4 border-l-orange-500")}>
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="flex-1">
                                <div className="mb-2 flex items-center gap-2">
                                    <MessageSquareWarning className={cn("h-5 w-5", dispute.status === "pending" ? "text-orange-500" : "text-green-500")} />
                                    <span className="font-bold text-slate-900">訂單 {dispute.orderId}</span>
                                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", dispute.status === "pending" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700")}>
                                        {dispute.status === "pending" ? "待處理" : "已解決"}
                                    </span>
                                </div>

                                <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                                    <div className="flex items-center gap-1">
                                        <img src={dispute.owner.avatar} className="h-5 w-5 rounded-full" />
                                        <span>{dispute.owner.name}</span>
                                    </div>
                                    <ArrowRight className="h-3 w-3" />
                                    <div className="flex items-center gap-1">
                                        <img src={dispute.sitter.avatar} className="h-5 w-5 rounded-full" />
                                        <span>{dispute.sitter.name}</span>
                                    </div>
                                    <span>•</span>
                                    <span>訂單金額: ${dispute.amount.toLocaleString()}</span>
                                </div>

                                <p className="text-slate-700">{dispute.issue}</p>

                                {dispute.resolution && (
                                    <p className="mt-2 text-sm text-green-600">✓ 處理結果：{dispute.resolution}</p>
                                )}
                            </div>

                            {dispute.status === "pending" && (
                                <div className="flex gap-2 lg:flex-col">
                                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                        <Check className="mr-1 h-4 w-4" /> 全額退款
                                    </Button>
                                    <Button size="sm" variant="outline">
                                        部分退款
                                    </Button>
                                    <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                                        <X className="mr-1 h-4 w-4" /> 駁回
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
