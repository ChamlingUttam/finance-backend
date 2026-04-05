import "dotenv/config"
import { dbConnect } from './db/db'
import express from 'express'
import UserRouter from './routes/user.route'
import cookieParser from 'cookie-parser'
import adminRouter from './routes/admin.route'
import recordRouter from "./routes/record.route"
import dashboardRouter from './routes/dashboardSummary.route'

 
const PORT = Number (process.env.PORT) || 5000
const app = express()

app.use(express.json())
app.use(cookieParser())
app.use('/api/user',UserRouter)
app.use('/api/admin',adminRouter)
app.use('/api/records',recordRouter)
app.use("/api/dashboard", dashboardRouter)


dbConnect()
app.listen(PORT,()=>{
    console.log("server is running")
})


