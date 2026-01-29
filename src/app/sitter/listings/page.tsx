"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Edit, Eye, MapPin, MoreHorizontal, Plus, Star } from "lucide-react"

export default function SitterListingsPage() {
    // Mock data for sitter listings
    const listings = [
        {
            id: "1",
            title: "安娜的貓咪公寓｜陽光充足｜每天回報",
            address: "台北市大安區和平東路二段",
            rating: 4.9,
            reviews: 12,
            status: "active",
            views: 342,
            price: 6000,
            image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?q=80&w=2671&auto=format&fit=crop"
        }
    ]

    return (
        <div className="container mx-auto max-w-5xl px-4 py-8">
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">我的空間管理</h1>
                <Button className="bg-orange-600 hover:bg-orange-700" asChild>
                    <Link href="/sitter/create">
                        <Plus className="mr-2 h-4 w-4" /> 新增空間
                    </Link>
                </Button>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="mb-6 flex gap-4 border-b pb-4">
                    <button className="border-b-2 border-orange-500 pb-2 text-sm font-semibold text-orange-600">已上架 (1)</button>
                    <button className="pb-2 text-sm font-medium text-slate-500 hover:text-slate-800">審核中 (0)</button>
                    <button className="pb-2 text-sm font-medium text-slate-500 hover:text-slate-800">已下架 (0)</button>
                </div>

                <div className="space-y-4">
                    {listings.map((listing) => (
                        <div key={listing.id} className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center">
                            <div className="h-32 w-full flex-shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-32 bg-slate-100">
                                <img src={listing.image} alt={listing.title} className="h-full w-full object-cover" />
                            </div>

                            <div className="flex-1">
                                <div className="mb-2 flex items-start justify-between">
                                    <h3 className="text-lg font-bold text-slate-900">{listing.title}</h3>
                                    <button className="text-slate-400 hover:text-slate-600">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="mb-3 flex items-center gap-4 text-sm text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" /> {listing.address}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Star className="h-3 w-3 text-yellow-400" /> {listing.rating} ({listing.reviews})
                                    </span>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                        營業中
                                    </div>
                                    <span className="text-sm font-medium text-slate-900">${listing.price}/月</span>
                                    <span className="flex items-center gap-1 text-sm text-slate-500">
                                        <Eye className="h-3 w-3" /> {listing.views} 瀏覽
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 sm:items-end">
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/sitter/edit/${listing.id}`}>
                                            <Edit className="mr-2 h-3 w-3" /> 編輯
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/sitter/${listing.id}`}>
                                            <Eye className="mr-2 h-3 w-3" /> 預覽
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
