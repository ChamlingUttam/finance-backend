import { Request, Response, NextFunction } from "express";

export const isAdmin = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
    
    if (req.user?.role !== "admin") {
        return res.status(403).json({ 
            success: false,
            message: "Access denied. Admin only." 
        });
    }

    next();   // Only reach here if user is admin
};