import { Request, Response } from 'express'
import { prisma } from '../lib/prisma.js'
export async function getMe(req: Request, res: Response) {
const id = req.user?.userId
if (!id) return res.status(401).json({ message: 'Unauthorized' })
const user = await prisma.user.findUnique({
where: { id },
select: { id: true, email: true, role: true, tenantId: true, createdAt:
true }
})
res.json(user)
}