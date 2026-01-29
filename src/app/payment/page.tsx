import { Button } from "@/components/ui/button"
import { CreditCard, Plus } from "lucide-react"

export default function PaymentPage() {
    return (
        <div className="container mx-auto max-w-3xl py-12 px-4">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
                <CreditCard className="text-slate-600" />
                付款方式
            </h1>

            <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium">已儲存的卡片</h2>
                    <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        新增信用卡
                    </Button>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-6 bg-slate-200 rounded flex items-center justify-center text-xs font-bold text-slate-500">VISA</div>
                            <div>
                                <p className="font-medium">Visa •••• 4242</p>
                                <p className="text-xs text-slate-500">到期日 12/28</p>
                            </div>
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">預設</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
