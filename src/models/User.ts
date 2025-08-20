import prisma from '../lib/database';

export async function createUser(username: string, email: string, passwordHash: string, profileData: object) {
  return prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
      profileData
    }
  });
}

export async function getUserById(id: number) {
  return prisma.user.findUnique({
    where: { id }
  });
}

export async function updateUser(id: number, data: Partial<{ username: string, email: string, passwordHash: string, profileData: object }>) {
  return prisma.user.update({
    where: { id },
    data
  });
}

export async function deleteUser(id: number) {
  return prisma.user.delete({
    where: { id }
  });
}