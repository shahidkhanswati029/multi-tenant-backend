import { z } from 'zod'
export const createTenantSchema = z.object({
name: z.string().min(2).max(100)
})
export const createTenantAdminSchema = z.object({
email: z.string().email(),
password: z.string().min(8),
tenantId: z.string().uuid()
})
