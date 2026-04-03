import express from 'express'
import { protectedRoute } from '../middleware/user.middleware'
import { isAdmin } from '../middleware/isAdmin'
import { updateRoleAndStatus } from '../controller/admin.controller'

const adminRouter = express.Router()

adminRouter.put('/update/:userId',protectedRoute,isAdmin,updateRoleAndStatus)

export default adminRouter