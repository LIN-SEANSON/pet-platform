import { SearchFilters } from "@/components/features/SearchFilters"
import { SitterCard } from "@/components/features/SitterCard"
import { Button } from "@/components/ui/button"
import { SlidersHorizontal } from "lucide-react"

const MOCK_SITTERS = [
    {
        id: "1",
        name: "安娜的貓咪公寓",
        title: "松山區｜陽光充足的貓咪樂園",
        rating: 4.9,
        reviewCount: 32,
        location: "台北市松山區",
        price: 6500,
        imageUrl: "https://images.unsplash.com/photo-1516139008210-96e45dccd833?q=80&w=1000&auto=format&fit=crop",
        tags: ["限貓咪", "不關籠", "每天回報"]
    },
    {
        id: "2",
        name: "小傑的狗狗透天",
        title: "林口｜百坪草地，狗狗跑不完",
        rating: 5.0,
        reviewCount: 18,
        location: "新北市林口區",
        price: 9000,
        imageUrl: "https://images.unsplash.com/photo-1596272875729-ed2c21af7630?q=80&w=1000&auto=format&fit=crop",
        tags: ["大型犬OK", "有草地", "24hr有人"]
    },
    {
        id: "3",
        name: "溫馨老宅寄養",
        title: "台南中西區｜慢活陪伴",
        rating: 4.8,
        reviewCount: 45,
        location: "台南市中西區",
        price: 5500,
        imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000&auto=format&fit=crop",
        tags: ["老狗照護", "自製鮮食"]
    },
    {
        id: "4",
        name: "Alice's Pet House",
        title: "竹北｜專業獸醫助理照護",
        rating: 5.0,
        reviewCount: 22,
        location: "新竹縣竹北市",
        price: 8000,
        imageUrl: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1000&auto=format&fit=crop",
        tags: ["特殊護理", "醫療背景", "每日遛狗"]
    },
    {
        id: "5",
        name: "高雄貓旅館",
        title: "鼓山｜豪華貓咪度假村",
        rating: 4.7,
        reviewCount: 56,
        location: "高雄市鼓山區",
        price: 7500,
        imageUrl: "https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1000&auto=format&fit=crop",
        tags: ["貓屋設計", "監控攝影"]
    },
    {
        id: "6",
        name: "快樂狗窩",
        title: "大安區｜市中心的寵物綠洲",
        rating: 4.9,
        reviewCount: 12,
        location: "台北市大安區",
        price: 12000,
        imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=1000&auto=format&fit=crop",
        tags: ["精緻照護", "小型犬專屬"]
    }
]

export default function SearchPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Mobile Filters Toggle (Mock) */}
                <div className="md:hidden">
                    <Button variant="outline" className="w-full flex gap-2">
                        <SlidersHorizontal className="h-4 w-4" /> 篩選條件
                    </Button>
                </div>

                {/* Sidebar */}
                <aside className="hidden w-64 flex-shrink-0 md:block">
                    <div className="sticky top-24">
                        <h2 className="mb-6 text-lg font-semibold">搜尋條件</h2>
                        <SearchFilters />
                    </div>
                </aside>

                {/* Results */}
                <div className="flex-1">
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-xl font-bold text-slate-900">
                            找到 {MOCK_SITTERS.length} 位符合條件的保姆
                        </h1>
                        <select className="rounded-md border-slate-300 p-2 text-sm">
                            <option>評價最高</option>
                            <option>價格由低到高</option>
                            <option>離我最近</option>
                        </select>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {MOCK_SITTERS.map(sitter => (
                            <SitterCard key={sitter.id} {...sitter} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
