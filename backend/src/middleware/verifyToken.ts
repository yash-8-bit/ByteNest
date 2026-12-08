import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import env from "../config/env.ts";

async function verifyToken(req: Request, res: Response, next: NextFunction) {
  try {
    const cookie = req.cookies["__token__"];
    if (!cookie) return res.status(401).json({ message: "Access Denied" });
    const decoded = jwt.verify(cookie, env.JWT_SECRET);
    req.user = decoded as { userId: string };
    next();
  } catch (err) {
    res.status(401).json({ message: "Access Denied" });
  }
}

export default verifyToken;
