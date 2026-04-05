import express from "express"
import {
    getDashboardSummary,
    getCategoryTotals,
    getRecentActivity,
    getMonthlyTrends,
    getWeeklyTrends
} from "../controller/dashboardSummary.controller"
import { protectedRoute } from "../middleware/user.middleware"

const dashboardRouter = express.Router()

dashboardRouter.get("/summary",protectedRoute, getDashboardSummary)
dashboardRouter.get("/category-totals",protectedRoute, getCategoryTotals)
dashboardRouter.get("/recent",protectedRoute, getRecentActivity)
dashboardRouter.get("/monthly-trends",protectedRoute, getMonthlyTrends)
dashboardRouter.get("/weekly-trends",protectedRoute, getWeeklyTrends)

export default dashboardRouter