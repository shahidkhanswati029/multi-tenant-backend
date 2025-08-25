import { Request, Response, NextFunction } from 'express'
import { verifyToken, JwtPayload } from '../utils/jwt.js'
declare global {
namespace Express {
interface Request { user?: JwtPayload }
}
}
export function auth(req: Request, res: Response, next: NextFunction) {
const header = req.headers.authorization
if (!header?.startsWith('Bearer ')) return res.status(401).json({ message:
'Unauthorized' })
try {
const token = header.split(' ')[1]
const payload = verifyToken(token)
req.user = payload
return next()
} catch {
return res.status(401).json({ message: 'Invalid token' })
}
}
export function requireRole(...roles:
Array<'SUPER_ADMIN'|'TENANT_ADMIN'|'APP_USER'>) {
return (req: Request, res: Response, next: NextFunction) => {
if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
if (!roles.includes(req.user.role)) return res.status(403).json({ message:
'Forbidden' })
return next()
}
}
