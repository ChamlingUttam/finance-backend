import "dotenv/config"
import { dbConnect } from './db/db'
import express from 'express'
import UserRouter from './routes/user.route'
 
const PORT = Number (process.env.PORT) || 5000
const app = express()

app.use(express.json())
app.use('/api/user',UserRouter)

dbConnect()
app.listen(PORT,()=>{
    console.log("server is running")
})