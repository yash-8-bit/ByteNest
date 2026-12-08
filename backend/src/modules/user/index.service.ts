import type { Request, Response } from "express";
import User from "../../models/User.ts";

export const getUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const user = await User.findById(userId);
    res.json({
      name: user?.name,
      email: user?.email,
      picture: user?.picture,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
