import { Router } from 'express'
import authRoutes from './auth.routes.js'
import superRoutes from './super.routes.js'
import tenantRoutes from './tenant.routes.js'
import userRoutes from './user.routes.js'
const router = Router()
router.use('/auth', authRoutes)
router.use('/api/super', superRoutes)
router.use('/api/tenant', tenantRoutes)
router.use('/api/users', userRoutes)
export default router