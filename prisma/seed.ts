import "dotenv/config"
import { PrismaClient } from '@prisma/client'
import { MOCK_OWNERS, MOCK_SITTERS, MOCK_PETS, MOCK_BOOKINGS } from '../src/lib/mockData'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // 1. Seed Owners
    for (const owner of MOCK_OWNERS) {
        await prisma.user.upsert({
            where: { email: owner.email },
            update: {},
            create: {
                id: owner.id,
                name: owner.name,
                email: owner.email,
                role: 'owner',
                avatar: owner.avatar,
                createdAt: new Date(owner.joinedAt),
            },
        })
    }

    // 2. Seed Sitters
    for (const sitter of MOCK_SITTERS) {
        const user = await prisma.user.upsert({
            where: { email: sitter.email },
            update: {},
            create: {
                id: sitter.id,
                name: sitter.name,
                email: sitter.email,
                role: 'sitter',
                avatar: sitter.avatar,
                createdAt: new Date(sitter.joinedAt),
            },
        })

        // Create Sitter Profile
        await prisma.sitterProfile.upsert({
            where: { userId: user.id },
            update: {},
            create: {
                userId: user.id,
                spaceName: sitter.space.name,
                address: sitter.space.address,
                pricePerDay: sitter.space.pricePerDay,
                rating: sitter.rating,
                totalOrders: sitter.totalOrders,
                verified: true,
            },
        })
    }

    // 3. Admin User (Account: user@gmail.com / 588587)
    await prisma.user.upsert({
        where: { email: "user@gmail.com" },
        update: {},
        create: {
            id: "admin_001",
            name: "管理員",
            email: "user@gmail.com",
            role: "admin"
        }
    })

    // 4. Seed Pets
    for (const pet of MOCK_PETS) {
        await prisma.pet.upsert({
            where: { id: pet.id },
            update: {},
            create: {
                id: pet.id,
                ownerId: pet.ownerId,
                name: pet.name,
                type: pet.type,
                breed: pet.breed,
                age: pet.age,
                avatar: pet.avatar,
            },
        })
    }

    // 5. Seed Bookings
    for (const booking of MOCK_BOOKINGS) {
        await prisma.booking.upsert({
            where: { id: booking.id },
            update: {},
            create: {
                id: booking.id,
                ownerId: booking.ownerId,
                sitterId: booking.sitterId,
                petId: booking.petId,
                status: booking.status,
                startDate: new Date(booking.dates.start),
                endDate: new Date(booking.dates.end),
                totalDays: booking.totalDays,
                totalPrice: booking.totalPrice,
                commission: booking.commission,
                sitterEarnings: booking.sitterEarnings,
                message: booking.message,
                createdAt: new Date(booking.requestedAt), // Adjust format if needed, mockData uses "YYYY-MM-DD HH:mm" string which Date() usually parses ok
            },
        })
    }

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
