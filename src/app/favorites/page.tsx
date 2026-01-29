import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import Link from "next/link"

export default function FavoritesPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 px-4">
            <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <Heart className="text-red-500 fill-current" />
                我的收藏
            </h1>
            <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
                <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Heart className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">還沒有收藏的保姆</h3>
                <p className="text-slate-500 mb-6">看到喜歡的保姆時，點擊愛心圖示即可加入收藏清單。</p>
                <Button asChild>
                    <Link href="/search">去逛逛保姆</Link>
                </Button>
            </div>
        </div>
    )
}
