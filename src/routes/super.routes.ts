import { Router } from 'express'
import { requireRole, auth } from '../middleware/auth.js'
import { createTenant, createTenantAdmin } from '../controllers/super.controller.js'
const router = Router()
router.use(auth, requireRole('SUPER_ADMIN'))
router.post('/tenants', createTenant)
router.post('/tenant-admins', createTenantAdmin)
export default router