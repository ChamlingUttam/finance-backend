import { register,login,logout } from "../controller/user.controller";

import express from 'express'

const UserRouter  = express.Router()

UserRouter.post('/register',register)
UserRouter.post('/login',login)
UserRouter.post('/logout',logout)

export default UserRouter




