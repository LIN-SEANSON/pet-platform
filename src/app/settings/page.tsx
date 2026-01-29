import { Button } from "@/components/ui/button"
import { Settings, User, Lock, Bell } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="container mx-auto max-w-3xl py-12 px-4">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
                <Settings className="text-slate-600" />
                帳號設定
            </h1>

            <div className="bg-white rounded-xl shadow-sm border divide-y">
                <div className="p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <User className="h-5 w-5 text-orange-500" />
                        基本資料
                    </h2>
                    <div className="grid gap-4 max-w-md">
                        <div className="grid gap-1">
                            <label className="text-sm font-medium text-slate-700">顯示名稱</label>
                            <input type="text" defaultValue="飼主1號" className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                        </div>
                        <div className="grid gap-1">
                            <label className="text-sm font-medium text-slate-700">Email</label>
                            <input type="email" defaultValue="user1@petstay.com" className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" disabled />
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Lock className="h-5 w-5 text-orange-500" />
                        安全性
                    </h2>
                    <Button variant="outline">修改密碼</Button>
                </div>

                <div className="p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Bell className="h-5 w-5 text-orange-500" />
                        通知設定
                    </h2>
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="email-notif" defaultChecked className="h-4 w-4 text-orange-600 rounded border-slate-300 focus:ring-orange-500" />
                        <label htmlFor="email-notif" className="text-sm text-slate-700">接收 Email 通知</label>
                    </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-b-xl flex justify-end">
                    <Button>儲存變更</Button>
                </div>
            </div>
        </div>
    )
}
