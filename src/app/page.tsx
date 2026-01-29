import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SitterCard } from "@/components/features/SitterCard"
import { Search, ShieldCheck, Heart, Home as HomeIcon, ArrowRight } from "lucide-react"

const FEATURED_SITTERS = [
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
  }
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] flex-col justify-center overflow-hidden bg-slate-900 px-4 py-20 text-center text-white lg:text-left">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=2500&auto=format&fit=crop"
            className="h-full w-full object-cover"
            alt="Pet Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              出國留學、長期出差？<br />
              <span className="text-orange-500">幫毛孩找第二個家</span>
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              全台最大的長期寵物寄養平台。家庭式環境、實名認證保姆，讓您安心出遠門，毛孩也像在家一樣自在。
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 h-12 px-8 text-lg" asChild>
                <Link href="/search">開始尋找保姆</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 border-slate-600 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
                <Link href="/become-sitter">成為寄養保姆</Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-orange-500" /> 100% 實名認證
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-orange-500" /> 滿意度 4.9/5
              </div>
            </div>
          </div>

          {/* Quick Search Widget (Mock) */}
          <div className="hidden rounded-2xl bg-white/10 p-6 backdrop-blur-md lg:block border border-white/10">
            <h3 className="mb-4 text-xl font-semibold">快速搜尋</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">地區</label>
                <select className="w-full rounded-lg bg-slate-800/50 border border-slate-600 p-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>台北市</option>
                  <option>新北市</option>
                  <option>台中市</option>
                  <option>高雄市</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">寵物類型</label>
                <div className="flex gap-4">
                  <label className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-slate-600 bg-slate-800/50 p-3 hover:bg-slate-700 peer-checked:bg-orange-600">
                    <input type="radio" name="pet" className="sr-only" /> 貓咪
                  </label>
                  <label className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-slate-600 bg-slate-800/50 p-3 hover:bg-slate-700">
                    <input type="radio" name="pet" className="sr-only" /> 狗狗
                  </label>
                </div>
              </div>
              <Button className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                搜尋空房
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">與傳統旅館有什麼不同？</h2>
            <p className="mt-4 text-lg text-slate-600">我們專注於「長期寄養」，提供更人性化、更親民的選擇</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <HomeIcon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">家庭式生活環境</h3>
              <p className="text-slate-600">不再關在冷冰冰的狹小籠子。您的毛孩將在保姆家中自由活動，享受沙發、陽光與全天候的陪伴。</p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <div className="text-2xl font-bold">$</div>
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">更親民的長期價格</h3>
              <p className="text-slate-600">相比寵物旅館動輒 1.5 ~ 3 萬的月費，我們的共享模式平均可省下 40% 以上的費用。</p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">嚴格審核與保障</h3>
              <p className="text-slate-600">所有保姆皆通過實名認證與環境審核。平台提供完善的評價機制與合約保障，讓您托付更安心。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sitters */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">熱門優質保姆</h2>
              <p className="mt-4 text-lg text-slate-600">受到飼主以最高評價推薦的長期寄養家庭</p>
            </div>
            <Link href="/search" className="hidden flex-center gap-1 font-semibold text-orange-600 hover:text-orange-700 sm:flex">
              查看全部 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SITTERS.map(sitter => (
              <SitterCard key={sitter.id} {...sitter} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/search" className="font-semibold text-orange-600 hover:text-orange-700">
              查看全部保姆 &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold sm:text-4xl">您家也有閒置空間嗎？</h2>
          <p className="mb-8 text-lg text-orange-100 max-w-2xl mx-auto">
            加入我們的保姆行列，不僅能賺取額外收入，還能享受毛孩的溫馨陪伴。現在註冊享 0% 平台手續費優惠！
          </p>
          <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-semibold text-orange-600 hover:bg-white" asChild>
            <Link href="/become-sitter">免費註冊成為保姆</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
