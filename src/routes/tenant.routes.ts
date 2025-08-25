import { Router } from 'express'
import { auth, requireRole } from '../middleware/auth.js'
import { createTenantUser, listTenantUsers } from '../controllers/tenant.controller.js'
const router = Router()
router.use(auth, requireRole('TENANT_ADMIN'))
router.post('/users', createTenantUser)
router.get('/users', listTenantUsers)
export default router