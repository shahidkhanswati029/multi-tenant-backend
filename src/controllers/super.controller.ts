import { Request, Response } from 'express'
import { prisma } from '../lib/prisma.js'
import { createTenantSchema, createTenantAdminSchema } from '../validators/super.validators.js'
import { hashPassword } from '../utils/password.js'
export async function createTenant(req: Request, res: Response) {
const parsed = createTenantSchema.safeParse(req.body)
if (!parsed.success) return res.status(400).json({ message:
parsed.error.errors })
const tenant = await prisma.tenant.create({ data: { name:
parsed.data.name } })
res.status(201).json(tenant)
}



export async function createTenantAdmin(req: Request, res: Response) {
const parsed = createTenantAdminSchema.safeParse(req.body)
if (!parsed.success) return res.status(400).json({ message:
parsed.error.errors })
const { email, password, tenantId } = parsed.data
const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } })
if (!tenant) return res.status(404).json({ message: 'Tenant not found' })
const hashed = await hashPassword(password)
const user = await prisma.user.create({
data: { email, password: hashed, role: 'TENANT_ADMIN', tenantId }
})
res.status(201).json({ id: user.id, email: user.email, role: user.role,
tenantId: user.tenantId })
}
