"use client"

import { Button } from "@/components/ui/button"

export function SearchFilters() {
    return (
        <div className="space-y-8">
            <div>
                <h3 className="mb-4 text-sm font-medium text-slate-900">住宿類型</h3>
                <div className="space-y-3">
                    {["公寓大廈", "透天別墅", "有庭院", "獨立房間"].map((item) => (
                        <label key={item} className="flex items-center gap-2 text-sm text-slate-600">
                            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500" />
                            {item}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-sm font-medium text-slate-900">寵物類型</h3>
                <div className="space-y-3">
                    {["限貓咪", "限小型犬", "大型犬OK", "特殊護理"].map((item) => (
                        <label key={item} className="flex items-center gap-2 text-sm text-slate-600">
                            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500" />
                            {item}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-sm font-medium text-slate-900">價格範圍 (月)</h3>
                <div className="flex items-center gap-2">
                    <input type="number" placeholder="最低" className="w-full rounded-md border px-3 py-2 text-sm" />
                    <span className="text-slate-400">-</span>
                    <input type="number" placeholder="最高" className="w-full rounded-md border px-3 py-2 text-sm" />
                </div>
            </div>

            <Button className="w-full bg-orange-600 hover:bg-orange-700">
                套用篩選
            </Button>
        </div>
    )
}
