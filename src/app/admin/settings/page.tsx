"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Settings, Save, RotateCcw } from "lucide-react"

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        commissionRate: 12,
        minPrice: 500,
        maxPrice: 50000,
        newUserDiscount: 10,
        cancellationWindow: 48
    })

    const [saved, setSaved] = useState(true)

    const handleChange = (key: string, value: number) => {
        setSettings({ ...settings, [key]: value })
        setSaved(false)
    }

    const handleSave = () => {
        // In real app, would call API
        setSaved(true)
        alert("設定已儲存！")
    }

    const handleReset = () => {
        setSettings({
            commissionRate: 12,
            minPrice: 500,
            maxPrice: 50000,
            newUserDiscount: 10,
            cancellationWindow: 48
        })
        setSaved(true)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">系統設定</h1>
                    <p className="text-slate-500">調整平台的費率與規則</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleReset}>
                        <RotateCcw className="mr-2 h-4 w-4" /> 重置
                    </Button>
                    <Button className="bg-orange-600 hover:bg-orange-700" onClick={handleSave} disabled={saved}>
                        <Save className="mr-2 h-4 w-4" /> 儲存變更
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Commission Settings */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                        <Settings className="h-5 w-5 text-orange-500" />
                        費率設定
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">平台抽成比例 (%)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="5"
                                    max="25"
                                    value={settings.commissionRate}
                                    onChange={(e) => handleChange("commissionRate", parseInt(e.target.value))}
                                    className="flex-1"
                                />
                                <span className="w-12 rounded-lg bg-slate-100 px-2 py-1 text-center font-bold text-slate-900">{settings.commissionRate}%</span>
                            </div>
                            <p className="mt-1 text-xs text-slate-500">平台從每筆交易中抽取的比例</p>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">新用戶首單折扣 (%)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="0"
                                    max="30"
                                    value={settings.newUserDiscount}
                                    onChange={(e) => handleChange("newUserDiscount", parseInt(e.target.value))}
                                    className="flex-1"
                                />
                                <span className="w-12 rounded-lg bg-slate-100 px-2 py-1 text-center font-bold text-slate-900">{settings.newUserDiscount}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Price Limits */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">價格限制</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">最低價格 (TWD)</label>
                            <input
                                type="number"
                                value={settings.minPrice}
                                onChange={(e) => handleChange("minPrice", parseInt(e.target.value))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">最高價格 (TWD)</label>
                            <input
                                type="number"
                                value={settings.maxPrice}
                                onChange={(e) => handleChange("maxPrice", parseInt(e.target.value))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Cancellation Policy */}
                <div className="rounded-xl border bg-white p-6 shadow-sm md:col-span-2">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">取消政策</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">免費取消期限 (小時)</label>
                            <input
                                type="number"
                                value={settings.cancellationWindow}
                                onChange={(e) => handleChange("cancellationWindow", parseInt(e.target.value))}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                            />
                            <p className="mt-1 text-xs text-slate-500">預約開始前多少小時內可免費取消</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
