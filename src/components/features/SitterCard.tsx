import Link from "next/link"
import { Star, MapPin } from "lucide-react"

interface SitterCardProps {
    id: string
    name: string
    title: string
    rating: number
    reviewCount: number
    location: string
    price: number
    imageUrl: string
    tags?: string[]
}

export function SitterCard({
    id,
    name,
    title,
    rating,
    reviewCount,
    location,
    price,
    imageUrl,
    tags = []
}: SitterCardProps) {
    return (
        <Link href={`/sitter/${id}`} className="group block h-full overflow-hidden rounded-xl border bg-white shadow-sm transition-all hover:shadow-md">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                    src={imageUrl}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-sm">
                    長期優惠
                </div>
            </div>

            <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                    <h3 className="line-clamp-1 font-semibold text-slate-900">{title}</h3>
                    <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="font-medium">{rating}</span>
                        <span className="text-slate-500">({reviewCount})</span>
                    </div>
                </div>

                <div className="mb-3 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {location}
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                    {tags.map(tag => (
                        <span key={tag} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-slate-200" /> {/* Avatar Placeholder */}
                        <span className="text-sm text-slate-600">{name}</span>
                    </div>
                    <div className="text-right">
                        <span className="text-lg font-bold text-orange-600">${price.toLocaleString()}</span>
                        <span className="text-xs text-slate-500"> /月起</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}
