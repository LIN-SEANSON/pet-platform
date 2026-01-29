"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Save, Shield, AlertTriangle, Phone, Mail, DollarSign, CreditCard, Megaphone } from "lucide-react"
import { cn } from "@/lib/utils"

export function AdminSettings() {
    const [commission, setCommission] = useState("15")
    const [referralBonus, setReferralBonus] = useState("100")
    const [minWithdraw, setMinWithdraw] = useState("1000")
    const [maintenanceMode, setMaintenanceMode] = useState(false)
    const [announcement, setAnnouncement] = useState("")
    const [supportPhone, setSupportPhone] = useState("02-1234-5678")
    const [supportEmail, setSupportEmail] = useState("support@petstay.com")

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">系統設定</h2>
                    <p className="text-slate-500">調整平台參數與全域設定</p>
                </div>
                <Button className="bg-orange-600 hover:bg-orange-700">
                    <Save className="mr-2 h-4 w-4" /> 儲存變更
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Operational Settings */}
                <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                    <div className="border-b bg-slate-50 px-6 py-4">
                        <div className="flex items-center gap-2">
                            <DollarSign className="h-5 w-5 text-green-600" />
                            <h3 className="font-bold text-slate-900">營運參數</h3>
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">平台服務費率 (%)</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={commission}
                                    onChange={(e) => setCommission(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                                />
                                <span className="text-slate-500">%</span>
                            </div>
                            <p className="mt-1 text-xs text-slate-500">每筆訂單平台收取的抽成比例</p>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">最低提領金額 (TWD)</label>
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">$</span>
                                <input
                                    type="number"
                                    value={minWithdraw}
                                    onChange={(e) => setMinWithdraw(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                                />
                            </div>
                            <p className="mt-1 text-xs text-slate-500">保姆申請提領的最低門檻</p>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">推薦獎金 (TWD)</label>
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">$</span>
                                <input
                                    type="number"
                                    value={referralBonus}
                                    onChange={(e) => setReferralBonus(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                                />
                            </div>
                            <p className="mt-1 text-xs text-slate-500">邀請新用戶的獎勵金額</p>
                        </div>
                    </div>
                </div>

                {/* System Control */}
                <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                    <div className="border-b bg-slate-50 px-6 py-4">
                        <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-purple-600" />
                            <h3 className="font-bold text-slate-900">系統控制</h3>
                        </div>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="flex items-center justify-between rounded-lg border border-red-100 bg-red-50 p-4">
                            <div>
                                <h4 className="font-bold text-red-900">維護模式</h4>
                                <p className="text-xs text-red-700">開啟後，一般用戶將無法訪問網站</p>
                            </div>
                            <button
                                onClick={() => setMaintenanceMode(!maintenanceMode)}
                                className={cn(
                                    "relative h-6 w-11 rounded-full transition-colors focus:outline-none",
                                    maintenanceMode ? "bg-red-600" : "bg-slate-300"
                                )}
                            >
                                <span
                                    className={cn(
                                        "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                                        maintenanceMode ? "translate-x-5" : "translate-x-0"
                                    )}
                                />
                            </button>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700 flex items-center gap-2">
                                <Megaphone className="h-4 w-4 text-orange-500" /> 全站公告 (Banner)
                            </label>
                            <textarea
                                value={announcement}
                                onChange={(e) => setAnnouncement(e.target.value)}
                                placeholder="輸入公告內容，留空則不顯示..."
                                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                                rows={3}
                            />
                            <p className="mt-1 text-xs text-slate-500">將顯示在網站頂部的黃色橫幅，可用於發布緊急通知。</p>
                        </div>
                    </div>
                </div>

                {/* Platform Info */}
                <div className="md:col-span-2 rounded-xl border bg-white shadow-sm overflow-hidden">
                    <div className="border-b bg-slate-50 px-6 py-4">
                        <div className="flex items-center gap-2">
                            <Mail className="h-5 w-5 text-blue-600" />
                            <h3 className="font-bold text-slate-900">聯絡資訊</h3>
                        </div>
                    </div>
                    <div className="p-6 grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">客服專線</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    value={supportPhone}
                                    onChange={(e) => setSupportPhone(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 pl-9 pr-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">客服信箱</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="email"
                                    value={supportEmail}
                                    onChange={(e) => setSupportEmail(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 pl-9 pr-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
