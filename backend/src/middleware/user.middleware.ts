import User from "../models/user.model";
import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

export const protectedRoute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    //  Get token from header or cookie
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : req.cookies?.jwt;

    if (!token) return res.status(401).json({ message: "Token not found" });

    //  Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY !) as { userId: string };

    //  Find user in DB
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    //  Attach user to request
    req.user = user;

    //  Continue
    next();

  } catch (error: unknown) {
    if (error instanceof Error) return res.status(401).json({ message: error.message });
    return res.status(401).json({ message: "Invalid token" });
  }
};