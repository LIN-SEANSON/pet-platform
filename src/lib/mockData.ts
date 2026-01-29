// Shared Mock Data for the entire platform
// This file contains all mock users, bookings, pets, and sitters

// ============ USERS ============
export const MOCK_OWNERS = Array.from({ length: 20 }, (_, i) => ({
    id: `owner_${(i + 1).toString().padStart(3, '0')}`,
    name: `飼主${i + 1}號`,
    email: `user${i + 1}@petstay.com`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Owner${i + 1}`,
    role: "owner" as const,
    joinedAt: "2025-12-01",
    status: "active" as const
}))

export const MOCK_SITTERS = Array.from({ length: 10 }, (_, i) => ({
    id: `sitter_${(i + 1).toString().padStart(3, '0')}`,
    name: `保姆${i + 1}號`,
    email: `nanny${i + 1}@petstay.com`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Nanny${i + 1}`,
    role: "sitter" as const,
    joinedAt: "2025-11-15",
    status: "active" as const,
    rating: 4.5 + Math.random() * 0.5,
    totalOrders: Math.floor(Math.random() * 50) + 10,
    space: {
        name: ["陽光貓咪公寓", "大安區狗狗樂園", "信義區貓咪旅館", "溫馨寵物之家", "新店狗狗渡假村",
            "中山區毛孩民宿", "板橋寵物天堂", "永和貓咪別墅", "三重狗狗之家", "士林動物旅館"][i],
        address: ["台北市大安區和平東路二段", "台北市大安區信義路四段", "台北市信義區忠孝東路五段",
            "台北市信義區松仁路", "新北市新店區北新路", "台北市中山區民生東路",
            "新北市板橋區文化路", "新北市永和區中正路", "新北市三重區重新路", "台北市士林區中正路"][i],
        pricePerDay: [600, 900, 800, 600, 800, 700, 550, 650, 500, 750][i]
    }
}))

// ============ PETS ============
export const MOCK_PETS = [
    { id: "pet_001", ownerId: "owner_003", name: "小橘", type: "cat", breed: "橘貓", age: 3, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Orange" },
    { id: "pet_002", ownerId: "owner_007", name: "Lucky", type: "dog", breed: "柴犬", age: 2, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Lucky" },
    { id: "pet_003", ownerId: "owner_012", name: "黑糖", type: "cat", breed: "黑貓", age: 4, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Heitang" },
    { id: "pet_004", ownerId: "owner_019", name: "Mochi", type: "cat", breed: "布偶貓", age: 1, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Mochi" },
    { id: "pet_005", ownerId: "owner_005", name: "豆豆", type: "dog", breed: "馬爾濟斯", age: 5, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Doudou" },
    { id: "pet_006", ownerId: "owner_008", name: "奶茶", type: "cat", breed: "英短", age: 2, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Milktea" },
    { id: "pet_007", ownerId: "owner_001", name: "皮皮", type: "dog", breed: "貴賓犬", age: 3, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Pipi" },
    { id: "pet_008", ownerId: "owner_015", name: "雪球", type: "cat", breed: "波斯貓", age: 2, avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Snowball" },
]

// ============ BOOKINGS ============
export type BookingStatus = "pending" | "confirmed" | "active" | "completed" | "cancelled" | "rejected"
export type TimelineStep = "booked" | "confirmed" | "paid" | "checkin" | "checkout" | "reviewed"

export interface Booking {
    id: string
    ownerId: string
    sitterId: string
    petId: string
    dates: { start: string; end: string }
    totalDays: number
    totalPrice: number
    commission: number
    sitterEarnings: number
    status: BookingStatus
    timeline: TimelineStep[]
    message: string
    requestedAt: string
    dailyReports?: { date: string; message: string; photo: string }[]
    hasReview?: boolean
}

export const MOCK_BOOKINGS: Booking[] = [
    // Pending requests (to sitter 1)
    {
        id: "BK-001",
        ownerId: "owner_003",
        sitterId: "sitter_001",
        petId: "pet_001",
        dates: { start: "2026-02-01", end: "2026-02-07" },
        totalDays: 7,
        totalPrice: 4200,
        commission: 504,
        sitterEarnings: 3696,
        status: "pending",
        timeline: ["booked"],
        message: "您好，我二月初要出國一週，想請您照顧我家小橘。牠很親人，不會亂叫。",
        requestedAt: "2026-01-29 09:15"
    },
    {
        id: "BK-002",
        ownerId: "owner_008",
        sitterId: "sitter_001",
        petId: "pet_006",
        dates: { start: "2026-02-10", end: "2026-02-12" },
        totalDays: 3,
        totalPrice: 1800,
        commission: 216,
        sitterEarnings: 1584,
        status: "pending",
        timeline: ["booked"],
        message: "週末要去高雄，請問可以幫忙照顧嗎？",
        requestedAt: "2026-01-29 10:45"
    },
    // Confirmed booking (owner view)
    {
        id: "BK-003",
        ownerId: "owner_001",
        sitterId: "sitter_002",
        petId: "pet_007",
        dates: { start: "2026-02-05", end: "2026-02-10" },
        totalDays: 6,
        totalPrice: 5400,
        commission: 648,
        sitterEarnings: 4752,
        status: "confirmed",
        timeline: ["booked", "confirmed", "paid"],
        message: "春節期間請幫忙照顧皮皮，謝謝！",
        requestedAt: "2026-01-25 14:30"
    },
    // Active booking (sitter is hosting)
    {
        id: "BK-004",
        ownerId: "owner_012",
        sitterId: "sitter_001",
        petId: "pet_003",
        dates: { start: "2026-01-27", end: "2026-02-03" },
        totalDays: 8,
        totalPrice: 4800,
        commission: 576,
        sitterEarnings: 4224,
        status: "active",
        timeline: ["booked", "confirmed", "paid", "checkin"],
        message: "麻煩照顧黑糖，牠比較怕生，需要一點時間適應。",
        requestedAt: "2026-01-20 11:00",
        dailyReports: [
            { date: "2026-01-28", message: "黑糖今天開始吃飯了，慢慢適應中！", photo: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200" },
            { date: "2026-01-27", message: "黑糖剛到還有點緊張，躲在角落。", photo: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200" }
        ]
    },
    // Completed bookings
    {
        id: "BK-005",
        ownerId: "owner_005",
        sitterId: "sitter_003",
        petId: "pet_005",
        dates: { start: "2026-01-10", end: "2026-01-15" },
        totalDays: 6,
        totalPrice: 5400,
        commission: 648,
        sitterEarnings: 4752,
        status: "completed",
        timeline: ["booked", "confirmed", "paid", "checkin", "checkout"],
        message: "出差期間請照顧豆豆。",
        requestedAt: "2026-01-05 09:00",
        hasReview: true
    },
    {
        id: "BK-006",
        ownerId: "owner_015",
        sitterId: "sitter_001",
        petId: "pet_008",
        dates: { start: "2026-01-15", end: "2026-01-20" },
        totalDays: 6,
        totalPrice: 3600,
        commission: 432,
        sitterEarnings: 3168,
        status: "completed",
        timeline: ["booked", "confirmed", "paid", "checkin", "checkout"],
        message: "雪球是第一次寄宿，請多關照！",
        requestedAt: "2026-01-10 16:00",
        hasReview: false
    },
    // Cancelled
    {
        id: "BK-007",
        ownerId: "owner_019",
        sitterId: "sitter_002",
        petId: "pet_004",
        dates: { start: "2025-12-20", end: "2025-12-25" },
        totalDays: 6,
        totalPrice: 4800,
        commission: 576,
        sitterEarnings: 4224,
        status: "cancelled",
        timeline: ["booked"],
        message: "行程取消了，抱歉！",
        requestedAt: "2025-12-15 10:00"
    }
]

// ============ HELPER FUNCTIONS ============
export function getOwnerById(id: string) {
    return MOCK_OWNERS.find(o => o.id === id)
}

export function getSitterById(id: string) {
    return MOCK_SITTERS.find(s => s.id === id)
}

export function getPetById(id: string) {
    return MOCK_PETS.find(p => p.id === id)
}

export function getPetsByOwnerId(ownerId: string) {
    return MOCK_PETS.filter(p => p.ownerId === ownerId)
}

export function getBookingsByOwnerId(ownerId: string) {
    return MOCK_BOOKINGS.filter(b => b.ownerId === ownerId)
}

export function getBookingsBySitterId(sitterId: string) {
    return MOCK_BOOKINGS.filter(b => b.sitterId === sitterId)
}

export function getBookingWithDetails(booking: Booking) {
    return {
        ...booking,
        owner: getOwnerById(booking.ownerId),
        sitter: getSitterById(booking.sitterId),
        pet: getPetById(booking.petId)
    }
}
