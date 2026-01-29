"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calculator, Shield, Heart, Star, ChevronDown, ChevronUp, DollarSign, Calendar, Users } from "lucide-react"
import { useState } from "react"

export default function BecomeSitterPage() {
    // Calculator State
    const [nightsPerMonth, setNightsPerMonth] = useState(10)
    const [pricePerNight, setPricePerNight] = useState(800)
    const estimatedEarnings = nightsPerMonth * pricePerNight

    // FAQ State
    const [openFaq, setOpenFaq] = useState<number | null>(null)

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index)
    }

    const faqs = [
        {
            question: "我需要什麼資格才能成為保姆？",
            answer: "您需要年滿 20 歲，擁有愛心與耐心。我們會有基本的身份驗證以及居住環境審核，確保寵物能有安全的活動空間。有飼養經驗者優先審核通過！"
        },
        {
            question: "平台會抽取多少服務費？",
            answer: "PetStay 會向保姆收取 15% 的平台服務費，用於維護系統、行銷推廣以及提供寵物保險與 24 小時客服支援。您實拿的金額會在接單前清楚顯示。"
        },
        {
            question: "如果寵物在住宿期間生病怎麼辦？",
            answer: "我們與多家獸醫院合作，並提供每筆訂單最高 2 萬元的寵物醫療險。若發生緊急狀況，請立即聯繫飼主與平台客服，我們會協助安排就醫。"
        },
        {
            question: "我可以只接小型犬或貓咪嗎？",
            answer: "沒問題！您可以完全自訂您的服務偏好。包含接受的寵物體型、種類（只接貓、只接狗），以及您的可預約時間，都由您決定。"
        }
    ]

    const testimonials = [
        {
            name: "陳小姐",
            role: "兼職保姆 / 3年經驗",
            text: "原本只是因為喜歡狗狗，把家裡空房間拿來做寄宿，沒想到每個月能多出將近 2 萬元的收入！平台的介面很好用，飼主素質也都很高。",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica"
        },
        {
            name: "Ken",
            role: "全職保姆 / 5年經驗",
            text: "辭掉工作專心做寵物保姆是我做過最好的決定。PetStay 的保險機制讓我很放心，不用擔心意外發生時求助無門。現在我有更多時間陪伴自己的毛孩。",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ken"
        }
    ]

    return (
        <div className="flex min-h-screen flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-slate-900 py-24 text-center text-white sm:py-32">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?q=80&w=2671&auto=format&fit=crop"
                        className="h-full w-full object-cover"
                        alt="Happy dog"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                </div>
                <div className="container relative z-10 mx-auto px-4">
                    <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                        把對寵物的愛<br />
                        <span className="text-orange-500 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">變換成實際收入</span>
                    </h1>
                    <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
                        全台最大的寵物保姆平台，提供完善保險與 24/7 客服支援。<br className="hidden sm:block" />
                        利用閒置空間，開啟您的斜槓寵物事業。
                    </p>
                    <div className="flex flex-col justify-center gap-4 sm:flex-row">
                        <Button size="lg" className="bg-orange-600 px-8 text-lg font-bold hover:bg-orange-700 shadow-lg shadow-orange-900/20" asChild>
                            <Link href="/register?role=sitter">立即免費註冊</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-slate-500 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10 hover:text-white hover:border-white" asChild>
                            <Link href="#how-it-works">了解運作方式</Link>
                        </Button>
                    </div>
                    <div className="mt-12 flex justify-center gap-8 text-slate-400 text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-orange-500" /> 免費刊登
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-orange-500" /> 包含寵物保險
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-orange-500" /> 實名認證保障
                        </div>
                    </div>
                </div>
            </section>

            {/* Income Calculator */}
            <section className="bg-white py-20 relative -mt-10 mx-4 sm:mx-0 z-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-2xl border border-slate-100">
                        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                                    <Calculator className="h-6 w-6 text-orange-500" />
                                    收入試算
                                </h2>
                                <p className="text-slate-500 mb-8">拖曳滑桿，看看您每個月能賺多少？</p>

                                <div className="space-y-8">
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <label className="font-medium text-slate-700">每月接單天數</label>
                                            <span className="font-bold text-orange-600">{nightsPerMonth} 天</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="1"
                                            max="30"
                                            value={nightsPerMonth}
                                            onChange={(e) => setNightsPerMonth(parseInt(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <label className="font-medium text-slate-700">每晚收費</label>
                                            <span className="font-bold text-orange-600">${pricePerNight}</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="300"
                                            max="2000"
                                            step="50"
                                            value={pricePerNight}
                                            onChange={(e) => setPricePerNight(parseInt(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-orange-50 p-8 text-center border border-orange-100">
                                <p className="text-slate-600 font-medium mb-2">預估每月收入</p>
                                <div className="text-5xl font-extrabold text-orange-600 mb-2">
                                    ${estimatedEarnings.toLocaleString()}
                                </div>
                                <p className="text-sm text-slate-400">*此為扣除服務費前的預估金額</p>
                                <Button className="w-full mt-6 bg-orange-600 hover:bg-orange-700" size="lg" asChild>
                                    <Link href="/register?role=sitter">開始賺取收入</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section id="how-it-works" className="bg-slate-50 py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-16 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">為什麼選擇 PetStay？</h2>
                        <p className="text-slate-600">我們致力於打造對保姆最友善的平台，提供全方位的支援與保障，讓您無後顧之憂。</p>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                <DollarSign className="h-6 w-6" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900">每週自動撥款</h3>
                            <p className="text-slate-600 leading-relaxed">不必擔心收款問題。訂單完成後，系統會自動結算並每週將款項匯入您的指定帳戶。</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                                <Shield className="h-6 w-6" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900">千萬責任險保障</h3>
                            <p className="text-slate-600 leading-relaxed">除了寵物醫療險，我們還投保了第三方責任險，保障您在照顧期間可能發生的意外損害。</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                                <Calendar className="h-6 w-6" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900">彈性的接單系統</h3>
                            <p className="text-slate-600 leading-relaxed">透過我們強大的行事曆與篩選功能，您可以輕鬆管理可預約時間，只接您想接的單。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-white py-24 border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">聽聽其他保姆怎麼說</h2>
                    <div className="grid gap-8 md:grid-cols-2">
                        {testimonials.map((item, index) => (
                            <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-2xl">
                                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-full bg-slate-200" />
                                <div>
                                    <div className="flex mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                                        ))}
                                    </div>
                                    <p className="text-slate-700 italic mb-4">"{item.text}"</p>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{item.name}</h4>
                                        <p className="text-sm text-slate-500">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="bg-slate-50 py-24">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">常見問題</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-medium text-slate-900 text-lg">{faq.question}</span>
                                    {openFaq === index ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                                </button>
                                {openFaq === index && (
                                    <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mt-4">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-orange-600 py-20 text-center text-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">準備好成為寵物保姆了嗎？</h2>
                    <p className="text-orange-100 text-lg mb-10 max-w-2xl mx-auto">
                        加入數千位快樂保姆的行列，把對毛孩的熱愛轉化為您的事業。現在註冊完全免費！
                    </p>
                    <Button size="lg" variant="secondary" className="px-10 py-6 text-lg text-orange-600 font-bold hover:bg-white" asChild>
                        <Link href="/register?role=sitter">立即申請，開始接單</Link>
                    </Button>
                </div>
            </section>
        </div>
    )
}
