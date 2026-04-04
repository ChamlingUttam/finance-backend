import express from "express"
import { createRecord, deleteUser, getRecordsAll, getRecordsUsingFilters, updateRecord } from "../controller/record.controller"
import { protectedRoute } from "../middleware/user.middleware"
import { isAdmin } from "../middleware/isAdmin"

const recordRouter = express.Router()

recordRouter.post("/create",protectedRoute,isAdmin,createRecord)
recordRouter.get("/getRecordAll",protectedRoute,getRecordsAll)
recordRouter.get("/filter",protectedRoute,getRecordsUsingFilters)
recordRouter.delete("/delete/:id",protectedRoute,isAdmin,deleteUser)
recordRouter.put("/update/:id",protectedRoute,updateRecord)



export default recordRouter