"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Check, ChevronRight, ChevronLeft, Upload, Dog, Cat } from "lucide-react"
import { cn } from "@/lib/utils"

const STEPS = [
    { id: 1, title: "基本資訊" },
    { id: 2, title: "空間環境" },
    { id: 3, title: "服務設定" },
    { id: 4, title: "價格與照片" }
]

export default function CreateSitterPage() {
    const router = useRouter()
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        city: "台北市",
        district: "",
        propertyType: "apartment",
        hasYard: false,
        petTypes: [] as string[],
        petSize: [] as string[],
        price: 6000,
        photos: [] as string[]
    })

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length))
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

    const handleSubmit = () => {
        // Mock submission
        setTimeout(() => {
            router.push("/dashboard")
        }, 1000)
    }

    return (
        <div className="container mx-auto max-w-3xl px-4 py-8">
            {/* Progress */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    {STEPS.map((step) => (
                        <div key={step.id} className="flex flex-col items-center gap-2">
                            <div
                                className={cn(
                                    "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors",
                                    currentStep >= step.id
                                        ? "bg-orange-600 text-white"
                                        : "bg-slate-100 text-slate-400"
                                )}
                            >
                                {currentStep > step.id ? <Check className="h-4 w-4" /> : step.id}
                            </div>
                            <span className={cn("text-xs font-medium", currentStep >= step.id ? "text-slate-900" : "text-slate-400")}>
                                {step.title}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="relative mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="absolute left-0 top-0 h-full bg-orange-600 transition-all duration-300"
                        style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
                    />
                </div>
            </div>

            <div className="rounded-2xl border bg-white p-8 shadow-sm">
                {/* Step 1: Basic Info */}
                {currentStep === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">幫您的空間取個響亮的名字</h2>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">空間標題</label>
                            <input
                                type="text"
                                placeholder="例如：安娜的貓咪公寓｜陽光充足｜每天回報"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:ring-2 focus:ring-orange-500"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">詳細介紹</label>
                            <textarea
                                rows={6}
                                placeholder="請介紹您的環境、照顧經驗，以及為什麼想成為保姆..."
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:ring-2 focus:ring-orange-500"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </div>
                )}

                {/* Step 2: Location & Space */}
                {currentStep === 2 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">您的空間在哪裡？</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">縣市</label>
                                <select
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                >
                                    <option value="台北市">台北市</option>
                                    <option value="新北市">新北市</option>
                                    <option value="桃園市">桃園市</option>
                                    <option value="台中市">台中市</option>
                                    <option value="高雄市">高雄市</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">區域</label>
                                <input
                                    type="text"
                                    placeholder="例如：大安區"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                                    value={formData.district}
                                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">詳細地址</label>
                            <input
                                type="text"
                                placeholder="預約成功後才會顯示給飼主"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2"
                            />
                        </div>

                        <div className="space-y-4 pt-4">
                            <h3 className="font-medium text-slate-900">空間類型</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {[{ id: 'apartment', label: '公寓/大樓' }, { id: 'house', label: '透天/別墅' }].map((type) => (
                                    <div
                                        key={type.id}
                                        onClick={() => setFormData({ ...formData, propertyType: type.id })}
                                        className={cn(
                                            "flex cursor-pointer items-center justify-center rounded-xl border p-4 transition-all hover:bg-slate-50",
                                            formData.propertyType === type.id ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500" : ""
                                        )}
                                    >
                                        {type.label}
                                    </div>
                                ))}
                            </div>

                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={formData.hasYard}
                                    onChange={(e) => setFormData({ ...formData, hasYard: e.target.checked })}
                                    className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-slate-700">我有庭院或草地</span>
                            </label>
                        </div>
                    </div>
                )}

                {/* Step 3: Service Settings */}
                {currentStep === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">您想接待什麼樣的毛孩？</h2>

                        <div className="space-y-4">
                            <label className="text-sm font-medium text-slate-700">接受的寵物類型</label>
                            <div className="grid grid-cols-2 gap-4">
                                <div
                                    onClick={() => {
                                        const types = formData.petTypes.includes('cat')
                                            ? formData.petTypes.filter(t => t !== 'cat')
                                            : [...formData.petTypes, 'cat']
                                        setFormData({ ...formData, petTypes: types })
                                    }}
                                    className={cn(
                                        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-6 transition-all",
                                        formData.petTypes.includes('cat') ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500" : "hover:bg-slate-50"
                                    )}
                                >
                                    <Cat className="h-8 w-8 text-slate-600" />
                                    <span>貓咪</span>
                                </div>
                                <div
                                    onClick={() => {
                                        const types = formData.petTypes.includes('dog')
                                            ? formData.petTypes.filter(t => t !== 'dog')
                                            : [...formData.petTypes, 'dog']
                                        setFormData({ ...formData, petTypes: types })
                                    }}
                                    className={cn(
                                        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-6 transition-all",
                                        formData.petTypes.includes('dog') ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500" : "hover:bg-slate-50"
                                    )}
                                >
                                    <Dog className="h-8 w-8 text-slate-600" />
                                    <span>狗狗</span>
                                </div>
                            </div>
                        </div>

                        {formData.petTypes.includes('dog') && (
                            <div className="space-y-4 animate-accordion-down">
                                <label className="text-sm font-medium text-slate-700">接受的體型（可複選）</label>
                                <div className="space-y-2">
                                    {['小型犬 (<10kg)', '中型犬 (10-25kg)', '大型犬 (>25kg)'].map((size) => (
                                        <label key={size} className="flex items-center gap-2 rounded-lg border p-3 hover:bg-slate-50">
                                            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500" />
                                            <span className="text-slate-700">{size}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 4: Pricing & Photos */}
                {currentStep === 4 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">最後一步，設定價格與照片</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">每月寄養底價 (TWD)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-slate-500">$</span>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                    className="w-full rounded-lg border border-slate-300 pl-8 pr-3 py-2 text-lg font-medium focus:ring-2 focus:ring-orange-500"
                                />
                            </div>
                            <p className="text-xs text-slate-500">平台將收取 12% 服務費，您將實收 ${Math.round(formData.price * 0.88).toLocaleString()}</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">上傳空間照片</label>
                            <div className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition-colors hover:bg-slate-100">
                                <Upload className="mb-2 h-8 w-8 text-slate-400" />
                                <p className="text-sm font-medium text-slate-600">點擊上傳照片</p>
                                <p className="text-xs text-slate-400">支援 JPG, PNG</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation Actions */}
                <div className="mt-8 flex items-center justify-between border-t pt-6">
                    {currentStep > 1 ? (
                        <Button variant="outline" onClick={prevStep}>
                            <ChevronLeft className="mr-2 h-4 w-4" /> 上一步
                        </Button>
                    ) : (
                        <div />
                    )}

                    {currentStep < STEPS.length ? (
                        <Button onClick={nextStep} className="bg-orange-600 hover:bg-orange-700">
                            下一步 <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 px-8">
                            提交審核
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}
