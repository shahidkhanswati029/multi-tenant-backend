import { Request, Response } from 'express'
import { prisma } from '../lib/prisma.js'
import { comparePassword } from '../utils/password.js'
import { signToken } from '../utils/jwt.js'
import { loginSchema } from '../validators/auth.validators.js'
export async function login(req: Request, res: Response) {
const parsed = loginSchema.safeParse(req.body)
if (!parsed.success) return res.status(400).json({ message:
parsed.error.errors })
const { email, password } = parsed.data
const user = await prisma.user.findUnique({ where: { email } })
if (!user) return res.status(401).json({ message: 'Invalid credentials' })
const ok = await comparePassword(password, user.password)
if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
const token = signToken({ userId: user.id, role: user.role, tenantId:
user.tenantId ?? null })
return res.json({ token, user: { id: user.id, email: user.email, role:
user.role, tenantId: user.tenantId } })
}
