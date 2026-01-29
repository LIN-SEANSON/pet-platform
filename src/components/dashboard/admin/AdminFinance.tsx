"use client"

import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, CreditCard, Download } from "lucide-react"

export function AdminFinance() {
    // Mock Data
    const recentTransactions = [
        { id: "tx_001", date: "2026-01-29", sitter: "王小美", amount: 6000, commission: 720, status: "completed" },
        { id: "tx_002", date: "2026-01-28", sitter: "陳大明", amount: 12000, commission: 1440, status: "completed" },
        { id: "tx_003", date: "2026-01-28", sitter: "林小華", amount: 4500, commission: 540, status: "pending" },
    ]

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">財務管理</h2>
                <Button variant="outline" className="border-slate-300">
                    <Download className="mr-2 h-4 w-4" /> 匯出月報表
                </Button>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                            <DollarSign className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">本月成交總額 (GMV)</p>
                            <h3 className="text-2xl font-bold text-slate-900">$22,500</h3>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">平台營收 (12%)</p>
                            <h3 className="text-2xl font-bold text-slate-900">$2,700</h3>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                            <CreditCard className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">待撥款項目</p>
                            <h3 className="text-2xl font-bold text-slate-900">1</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transaction List */}
            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <div className="border-b px-6 py-4">
                    <h2 className="text-lg font-bold text-slate-900">近期交易紀錄</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">交易日期</th>
                                <th className="px-6 py-4 font-medium">保姆姓名</th>
                                <th className="px-6 py-4 font-medium">訂單金額</th>
                                <th className="px-6 py-4 font-medium">平台分潤</th>
                                <th className="px-6 py-4 font-medium">狀態</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentTransactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-slate-900">{tx.date}</td>
                                    <td className="px-6 py-4 text-slate-600">{tx.sitter}</td>
                                    <td className="px-6 py-4 font-medium text-slate-900">${tx.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-green-600 font-medium">+${tx.commission.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        {tx.status === 'completed' ? (
                                            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                                已撥款
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                                                處理中
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="border-t bg-slate-50 px-6 py-3 text-center text-sm text-slate-500 hover:text-orange-600 cursor-pointer">
                    查看所有交易
                </div>
            </div>
        </div>
    )
}
