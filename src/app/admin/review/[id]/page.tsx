"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle, XCircle, MapPin, Home, User, Shield } from "lucide-react"

export default function ReviewPage({ params }: { params: { id: string } }) {
    const router = useRouter()

    // Mock data fetching based on ID
    const application = {
        id: params.id,
        name: "王小美",
        email: "wang@example.com",
        spaceName: "陽光溫馨貓咪房",
        description: "我家有一隻橘貓，非常親人。希望能幫忙照顧其他貓咪朋友，透天厝有足夠的垂直跑跳空間。",
        location: "台北市信義區忠孝東路五段",
        propertyType: "透天/別墅",
        services: ["貓咪寄養", "不關籠"],
        price: 6000,
        photos: [
            "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2666&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?q=80&w=2671&auto=format&fit=crop"
        ]
    }

    const handleApprove = () => {
        // In a real app, API call here
        alert("已核准申請！該空間現在已上架。")
        router.push("/admin")
    }

    const handleReject = () => {
        // In a real app, API call here
        alert("已退回申請。")
        router.push("/admin")
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-slate-900 px-6 py-4 text-white">
                <div className="container mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xl font-bold">
                        <Shield className="h-6 w-6 text-orange-500" />
                        PetStay 後台管理
                    </div>
                    <Link href="/admin" className="text-sm text-slate-400 hover:text-white">
                        回列表
                    </Link>
                </div>
            </nav>

            <div className="container mx-auto max-w-4xl p-6">
                <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-orange-600" asChild>
                    <Link href="/admin">
                        <ArrowLeft className="mr-2 h-4 w-4" /> 返回待審核列表
                    </Link>
                </Button>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                            <div className="aspect-video w-full bg-slate-100">
                                <img src={application.photos[0]} className="h-full w-full object-cover" />
                            </div>
                            <div className="p-6">
                                <h1 className="mb-2 text-2xl font-bold text-slate-900">{application.spaceName}</h1>
                                <div className="mb-4 flex items-center text-slate-500">
                                    <MapPin className="mr-1 h-4 w-4" /> {application.location}
                                </div>

                                <div className="mb-6 space-y-4">
                                    <div>
                                        <h3 className="mb-2 font-bold text-slate-900">空間介紹</h3>
                                        <p className="text-slate-600 leading-relaxed">{application.description}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="rounded-lg bg-slate-50 p-4">
                                            <div className="mb-1 text-xs text-slate-500">住宿類型</div>
                                            <div className="font-medium text-slate-900">{application.propertyType}</div>
                                        </div>
                                        <div className="rounded-lg bg-slate-50 p-4">
                                            <div className="mb-1 text-xs text-slate-500">每月價格</div>
                                            <div className="font-medium text-slate-900">${application.price}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Actions */}
                    <div className="space-y-6">
                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3 className="mb-4 font-bold text-slate-900">申請人資訊</h3>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                                    <User className="h-5 w-5 text-slate-500" />
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900">{application.name}</div>
                                    <div className="text-sm text-slate-500">{application.email}</div>
                                </div>
                            </div>
                            <div className="text-xs text-slate-400">
                                申請時間：2026-01-28 14:30
                            </div>
                        </div>

                        <div className="rounded-xl bg-white p-6 shadow-sm space-y-3">
                            <h3 className="font-bold text-slate-900">審核操作</h3>
                            <p className="text-sm text-slate-500 mb-4">請確認資料無誤且符合平台規範。</p>

                            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleApprove}>
                                <CheckCircle className="mr-2 h-4 w-4" /> 核准上架
                            </Button>
                            <Button variant="outline" className="w-full text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200" onClick={handleReject}>
                                <XCircle className="mr-2 h-4 w-4" /> 退回申請
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
