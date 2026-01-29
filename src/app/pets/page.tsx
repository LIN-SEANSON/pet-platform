import { Button } from "@/components/ui/button"
import { Dog, Plus } from "lucide-react"

export default function PetsPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 px-4">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <Dog className="text-orange-500" />
                    我的寵物
                </h1>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    新增寵物
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Mock Pet Card */}
                <div className="bg-white rounded-xl shadow-sm border p-6 flex items-start gap-4">
                    <div className="w-20 h-20 bg-slate-100 rounded-full overflow-hidden">
                        <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Nala" alt="Pet" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">橘子</h3>
                        <p className="text-slate-500">貓 • 米克斯 • 3歲</p>
                        <p className="text-sm text-slate-400 mt-2">個性膽小，喜歡吃罐頭</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-dashed p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer min-h-[160px]">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-3">
                        <Plus className="h-6 w-6" />
                    </div>
                    <p className="font-medium text-slate-900">新增另一隻寵物</p>
                </div>
            </div>
        </div>
    )
}
