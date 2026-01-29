import { Button } from "@/components/ui/button"
import { HelpCircle, FileQuestion, MessageCircle } from "lucide-react"

export default function HelpPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold mb-4">需要幫忙嗎？</h1>
                <p className="text-slate-500">搜尋常見問題或聯繫客服</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
                    <FileQuestion className="h-8 w-8 text-orange-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">常見問題</h3>
                    <p className="text-slate-500 mb-4">查看關於預約、付款、保姆審核等常見問題的解答。</p>
                    <Button variant="outline" className="w-full">查看 FAQ</Button>
                </div>

                <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
                    <MessageCircle className="h-8 w-8 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">聯繫客服</h3>
                    <p className="text-slate-500 mb-4">找不到答案？我們的客服團隊隨時為您服務。</p>
                    <Button variant="outline" className="w-full">聯絡我們</Button>
                </div>
            </div>
        </div>
    )
}
