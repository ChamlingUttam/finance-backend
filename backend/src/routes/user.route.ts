import { register,login,logout } from "../controller/user.controller";

import express from 'express'
import { protectedRoute } from "../middleware/user.middleware";
import { isAdmin } from "../middleware/isAdmin";

const UserRouter  = express.Router()

UserRouter.post('/register',protectedRoute,isAdmin,register)
UserRouter.post('/login',login)
UserRouter.post('/logout',logout)


export default UserRouter




