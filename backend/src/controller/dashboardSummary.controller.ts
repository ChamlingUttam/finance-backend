import { Request, Response } from "express";
import Record from "../models/record.model";
import mongoose from "mongoose";

// helper function to build the match filter based on role
const getMatchFilter = (req: Request) => {
    const role = req.user?.role

    // viewer always sees only their own records
    if(role === "viewer"){
        return { user: new mongoose.Types.ObjectId(req.user?._id) }
    }

    // admin and analyst with specific userId — view that user's records
    if(req.query.userId){
        return { user: new mongoose.Types.ObjectId(req.query.userId as string) }
    }

    // admin and analyst with no userId — view ALL users' records
    return {} // 👈 empty filter = no restriction = all records
}

// ─── Main Dashboard Summary ───────────────────────────────────────────────────
export const getDashboardSummary = async (req: Request, res: Response) => {
  try {
    const filter = getMatchFilter(req) // 👈 use helper

    const totals = await Record.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const income  = totals.find(t => t._id === "income")?.total  || 0;
    const expense = totals.find(t => t._id === "expense")?.total || 0;
    const balance = income - expense;

    res.status(200).json({
      totalIncome:  income,
      totalExpense: expense,
      netBalance:   balance,
    });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch summary";
    res.status(500).json({ message });
  }
};

// ─── Category Wise Totals ─────────────────────────────────────────────────────
export const getCategoryTotals = async (req: Request, res: Response) => {
  try {
    const filter = getMatchFilter(req) 
console.log("Filter used:", filter)          
    console.log("Query userId:", req.query.userId)


    const categoryTotals = await Record.aggregate([
      { $match: filter },
      {
        $group: {
          _id: { type: "$type", category: "$category" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } }
    ]);

    res.status(200).json(categoryTotals);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch category totals";
    res.status(500).json({ message });
  }
};

// ─── Recent Activity ──────────────────────────────────────────────────────────
export const getRecentActivity = async (req: Request, res: Response) => {
  try {
    const filter = getMatchFilter(req) // 👈 use helper

    const recent = await Record.find(filter)
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json(recent);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch recent activity";
    res.status(500).json({ message });
  }
};

// ─── Monthly Trends ───────────────────────────────────────────────────────────
export const getMonthlyTrends = async (req: Request, res: Response) => {
  try {
    const filter = getMatchFilter(req) // 👈 use helper

    const trends = await Record.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            year:  { $year: "$date" },
            month: { $month: "$date" },
            type:  "$type"
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } }
    ]);

    res.status(200).json(trends);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch monthly trends";
    res.status(500).json({ message });
  }
};

// ─── Weekly Trends ────────────────────────────────────────────────────────────
export const getWeeklyTrends = async (req: Request, res: Response) => {
  try {
    const filter = getMatchFilter(req) // 👈 use helper

    const trends = await Record.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            week: { $week: "$date" },
            type: "$type"
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": -1, "_id.week": -1 } }
    ]);

    res.status(200).json(trends);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch weekly trends";
    res.status(500).json({ message });
  }
};