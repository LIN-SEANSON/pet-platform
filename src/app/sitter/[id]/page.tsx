
import { Button } from "@/components/ui/button"
import { Star, MapPin, Shield, Check, Calendar, Heart } from "lucide-react"

export default function SitterDetailPage({ params }: { params: { id: string } }) {
    // Mock data fetching based on ID
    const sitter = {
        id: params.id,
        name: "安娜",
        title: "松山區｜陽光充足的貓咪樂園",
        rating: 4.9,
        reviewCount: 32,
        location: "台北市松山區",
        price: 6500,
        description: "嗨！我是安娜，一位全職的插畫家。家裡有兩隻親人的橘貓。我的空間位於松山區靜巷，有大面的落地窗，下午陽光灑落時貓咪最愛在窗邊曬太陽。我提供全天候的陪伴，並且每天都會傳送照片給您。",
        amenities: ["不關籠", "每天回報", "全天陪伴", "有陽台", "提供鮮食"],
        images: [
            "https://images.unsplash.com/photo-1516139008210-96e45dccd833?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1000&auto=format&fit=crop"
        ],
        reviews: [
            { user: "王小美", rating: 5, content: "安娜非常細心，每天都會傳好幾張照片給我，讓我出國真的很放心！" },
            { user: "陳大明", rating: 5, content: "家裡環境真的很乾淨，貓咪回來都變胖了 XD" }
        ]
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Gallery */}
            <div className="mb-8 grid h-[300px] gap-4 sm:h-[400px] sm:grid-cols-2 md:grid-cols-4">
                <div className="col-span-2 row-span-2 overflow-hidden rounded-2xl">
                    <img src={sitter.images[0]} className="h-full w-full object-cover" alt="Main photo" />
                </div>
                <div className="overflow-hidden rounded-2xl">
                    <img src={sitter.images[1]} className="h-full w-full object-cover" alt="Photo 2" />
                </div>
                <div className="overflow-hidden rounded-2xl">
                    <img src={sitter.images[2]} className="h-full w-full object-cover" alt="Photo 3" />
                </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <div className="mb-6 flex items-start justify-between">
                        <div>
                            <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">{sitter.title}</h1>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {sitter.rating} ({sitter.reviewCount} 則評價)</span>
                                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {sitter.location}</span>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="h-14 w-14 overflow-hidden rounded-full bg-slate-200">
                                {/* Avatar Mock */}
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anna" alt="Avatar" />
                            </div>
                            <div className="mt-1 text-xs font-medium">{sitter.name}</div>
                        </div>
                    </div>

                    <div className="mb-8 border-y py-6">
                        <h3 className="mb-4 text-lg font-semibold">關於這個空間</h3>
                        <p className="whitespace-pre-line text-slate-600 leading-relaxed">
                            {sitter.description}
                        </p>
                    </div>

                    <div className="mb-8">
                        <h3 className="mb-4 text-lg font-semibold">提供的服務與設施</h3>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {sitter.amenities.map(item => (
                                <div key={item} className="flex items-center gap-2 text-slate-600">
                                    <Check className="h-5 w-5 text-orange-600" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <h3 className="mb-4 text-lg font-semibold">評價 ({sitter.reviewCount})</h3>
                        <div className="space-y-6">
                            {sitter.reviews.map((review, i) => (
                                <div key={i} className="rounded-xl bg-slate-50 p-4">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="font-semibold">{review.user}</span>
                                        <div className="flex">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-slate-600">{review.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Booking Widget */}
                <div className="relative">
                    <div className="sticky top-24 rounded-2xl border bg-white p-6 shadow-lg">
                        <div className="mb-6 flex items-end justify-between">
                            <div>
                                <span className="text-2xl font-bold text-orange-600">${sitter.price.toLocaleString()}</span>
                                <span className="text-slate-500"> / 月</span>
                            </div>
                            <div className="text-sm text-slate-500">
                                最低租期 3 個月
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2">
                                <div className="rounded-lg border p-3">
                                    <label className="block text-xs text-slate-500">入住日期</label>
                                    <div className="font-medium">2026/02/01</div>
                                </div>
                                <div className="rounded-lg border p-3">
                                    <label className="block text-xs text-slate-500">退房日期</label>
                                    <div className="font-medium">2026/05/01</div>
                                </div>
                            </div>

                            <div className="rounded-lg border p-3">
                                <label className="block text-xs text-slate-500">寵物</label>
                                <div className="font-medium">1 隻貓咪</div>
                            </div>

                            <Button className="w-full bg-orange-600 hover:bg-orange-700 h-12 text-lg">
                                申請預約
                            </Button>

                            <Button variant="outline" className="w-full h-12">
                                <Heart className="mr-2 h-4 w-4" /> 加入收藏
                            </Button>

                            <p className="text-center text-xs text-slate-500 mt-2">
                                您暫時不會被扣款
                            </p>
                        </div>

                        <div className="mt-6 space-y-3 border-t pt-4 text-sm">
                            <div className="flex justify-between">
                                <span>$6,500 x 3 個月</span>
                                <span>$19,500</span>
                            </div>
                            <div className="flex justify-between">
                                <span>長期折扣 (95折)</span>
                                <span className="text-green-600">-$975</span>
                            </div>
                            <div className="flex justify-between font-bold text-slate-900 pt-2 border-t">
                                <span>總計</span>
                                <span>$18,525</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
