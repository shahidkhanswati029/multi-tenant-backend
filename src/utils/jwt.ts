import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
export type JwtPayload = { userId: string; role:
'SUPER_ADMIN'|'TENANT_ADMIN'|'APP_USER'; tenantId?: string|null }
export function signToken(payload: JwtPayload) {
return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d' })
}
5
export function verifyToken(token: string) {
return jwt.verify(token, env.JWT_SECRET) as JwtPayload
}