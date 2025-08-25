import { Router } from 'express'
import { auth } from '../middleware/auth.js'
import { getMe } from '../controllers/user.controller.js'
const router = Router()
router.use(auth)
router.get('/me', getMe)
export default router