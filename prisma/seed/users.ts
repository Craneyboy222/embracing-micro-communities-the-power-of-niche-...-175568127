import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedUsers() {
    await prisma.user.createMany({
        data: [
            { username: 'alice', email: 'alice@example.com', password_hash: 'hashedpassword1', profile_data: {} },
            { username: 'bob', email: 'bob@example.com', password_hash: 'hashedpassword2', profile_data: {} }
        ]
    });
}