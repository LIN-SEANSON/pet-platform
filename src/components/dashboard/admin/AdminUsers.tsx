"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Search, Mail, User, CheckCircle, Ban } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock Data
const MOCK_USERS = [
    { id: "u001", name: "王小美", email: "wang@example.com", role: "sitter", status: "active", joinDate: "2026-01-15" },
    { id: "u002", name: "陳大明", email: "chen@example.com", role: "owner", status: "active", joinDate: "2026-01-20" },
    { id: "u003", name: "林小華", email: "lin@example.com", role: "owner", status: "banned", joinDate: "2026-01-22" },
    { id: "u004", name: "張志豪", email: "chang@example.com", role: "sitter", status: "pending", joinDate: "2026-01-28" },
    { id: "u005", name: "李雅婷", email: "lee@example.com", role: "owner", status: "active", joinDate: "2026-01-29" },
]

export function AdminUsers() {
    const [users, setUsers] = useState(MOCK_USERS)
    const [searchQuery, setSearchQuery] = useState("")
    const [filterRole, setFilterRole] = useState("all")

    // Filter logic
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.includes(searchQuery) || user.email.includes(searchQuery)
        const matchesRole = filterRole === "all" || user.role === filterRole
        return matchesSearch && matchesRole
    })

    // Mock Ban Action
    const toggleBan = (userId: string) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                return { ...user, status: user.status === "banned" ? "active" : "banned" }
            }
            return user
        }))
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold text-slate-900">會員管理</h2>
                <Button className="bg-orange-600 hover:bg-orange-700">
                    匯出報表
                </Button>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="搜尋姓名或 Email..."
                        className="w-full rounded-lg border border-slate-300 pl-9 pr-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                    >
                        <option value="all">所有角色</option>
                        <option value="owner">飼主</option>
                        <option value="sitter">保姆</option>
                    </select>
                </div>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">會員資訊</th>
                                <th className="px-6 py-4 font-medium">角色</th>
                                <th className="px-6 py-4 font-medium">狀態</th>
                                <th className="px-6 py-4 font-medium">註冊日期</th>
                                <th className="px-6 py-4 font-medium text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                                <User className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-slate-900">{user.name}</div>
                                                <div className="text-xs text-slate-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.role === 'sitter' ? (
                                            <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800">
                                                保姆
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                                                飼主
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.status === 'active' && <span className="text-green-600 flex items-center gap-1"><CheckCircle className="h-3 w-3" /> 正常</span>}
                                        {user.status === 'pending' && <span className="text-orange-600 flex items-center gap-1">待審核</span>}
                                        {user.status === 'banned' && <span className="text-red-600 flex items-center gap-1"><Ban className="h-3 w-3" /> 已停權</span>}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">
                                        {user.joinDate}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button variant="ghost" size="icon" title="寄信">
                                                <Mail className="h-4 w-4 text-slate-400" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className={cn(user.status === 'banned' ? "text-green-600 hover:text-green-700 hover:bg-green-50" : "text-red-600 hover:text-red-700 hover:bg-red-50")}
                                                onClick={() => toggleBan(user.id)}
                                            >
                                                {user.status === 'banned' ? '解除' : '停權'}
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredUsers.length === 0 && (
                    <div className="p-12 text-center text-slate-500">
                        沒有找到符合的會員資料
                    </div>
                )}
            </div>
        </div>
    )
}
