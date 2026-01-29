"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { History, User, Search, Download } from "lucide-react"
import { cn } from "@/lib/utils"

const MOCK_LOGS = [
    { id: 1, action: "核准保姆申請", target: "王小美 - 陽光溫馨貓咪房", admin: "Admin", timestamp: "2026-01-29 14:32:15", type: "approve" },
    { id: 2, action: "停權會員", target: "林小華 (u003)", admin: "Admin", timestamp: "2026-01-29 13:20:45", type: "ban" },
    { id: 3, action: "下架內容", target: "評論 #r_002 - 內容違規", admin: "Admin", timestamp: "2026-01-29 11:15:30", type: "remove" },
    { id: 4, action: "處理爭議", target: "訂單 #1234 - 全額退款", admin: "Admin", timestamp: "2026-01-28 16:45:00", type: "dispute" },
    { id: 5, action: "修改系統設定", target: "平台抽成: 12% → 15%", admin: "Admin", timestamp: "2026-01-28 10:00:00", type: "setting" },
    { id: 6, action: "發布公告", target: "春節假期服務調整公告", admin: "Admin", timestamp: "2026-01-25 09:30:00", type: "announce" },
]

export default function AuditLogPage() {
    const [logs] = useState(MOCK_LOGS)
    const [searchQuery, setSearchQuery] = useState("")

    const filteredLogs = logs.filter(log =>
        log.action.includes(searchQuery) ||
        log.target.includes(searchQuery) ||
        log.admin.includes(searchQuery)
    )

    const getActionColor = (type: string) => {
        switch (type) {
            case "approve": return "bg-green-100 text-green-700"
            case "ban": return "bg-red-100 text-red-700"
            case "remove": return "bg-orange-100 text-orange-700"
            case "dispute": return "bg-purple-100 text-purple-700"
            case "setting": return "bg-blue-100 text-blue-700"
            case "announce": return "bg-yellow-100 text-yellow-700"
            default: return "bg-slate-100 text-slate-700"
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">操作日誌</h1>
                    <p className="text-slate-500">追蹤所有管理員操作紀錄</p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" /> 匯出日誌
                </Button>
            </div>

            <div className="flex items-center gap-4 rounded-xl border bg-white p-4 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="搜尋操作、目標或管理員..."
                        className="w-full rounded-lg border border-slate-300 pl-9 pr-4 py-2 text-sm focus:border-orange-500 focus:outline-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-6 py-4 font-medium">時間</th>
                            <th className="px-6 py-4 font-medium">操作</th>
                            <th className="px-6 py-4 font-medium">對象</th>
                            <th className="px-6 py-4 font-medium">執行者</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <History className="h-4 w-4" />
                                        {log.timestamp}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium", getActionColor(log.type))}>
                                        {log.action}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-900">{log.target}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                                            <User className="h-3 w-3" />
                                        </div>
                                        <span className="text-slate-700">{log.admin}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredLogs.length === 0 && (
                    <div className="p-12 text-center text-slate-500">
                        沒有找到符合的操作紀錄
                    </div>
                )}
            </div>
        </div>
    )
}
