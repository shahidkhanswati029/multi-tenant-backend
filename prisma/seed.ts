import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.SUPER_ADMIN_EMAIL!
  const password = process.env.SUPER_ADMIN_PASSWORD!
  const hashed = await bcrypt.hash(password, 10)

  const existing = await prisma.user.findUnique({ where: { email } })
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password: hashed,
        role: 'SUPER_ADMIN'
      }
    })
    console.log('Seeded SUPER_ADMIN:', email)
  } else {
    console.log('SUPER_ADMIN already exists:', email)
  }
}

main().finally(async () => prisma.$disconnect())
