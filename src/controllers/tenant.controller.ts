import { Request, Response } from 'express'
import { prisma } from '../lib/prisma.js'
import { createUserSchema } from '../validators/tenant.validators.js'
import { hashPassword } from '../utils/password.js'
export async function createTenantUser(req: Request, res: Response) {
if (!req.user?.tenantId) return res.status(400).json({ message: 'Missingtenant scope' })
const parsed = createUserSchema.safeParse(req.body)
if (!parsed.success) return res.status(400).json({ message:
parsed.error.errors })
const hashed = await hashPassword(parsed.data.password)
const user = await prisma.user.create({
data: {
email: parsed.data.email,
password: hashed,
role: 'APP_USER',tenantId: req.user.tenantId
}
})
res.status(201).json({ id: user.id, email: user.email, role: user.role,
tenantId: user.tenantId })
}
export async function listTenantUsers(req: Request, res: Response) {
if (!req.user?.tenantId) return res.status(400).json({ message: 'Missingtenant scope' })
const users = await prisma.user.findMany({
where: { tenantId: req.user.tenantId },
select: { id: true, email: true, role: true, tenantId: true, createdAt:
true }
})
res.json(users)}