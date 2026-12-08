import multer from "multer";
import type { NextFunction, Request, Response } from "express";
import Asset from "../models/asset.ts";

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
});
export const uploadMulter = (req: Request, res: Response, next: NextFunction) => {
  upload.single("__file__")(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res
          .status(400)
          .json({ message: "File Size must be less than 5 MB" });
      }
      console.error(err);
      return res.status(500).json({ message: "Internal Server Error" });
    }
    next();
  });
};
export const countassets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const count = await Asset.countDocuments({ UserId: req.user?.userId });
    if (count >= 10) return res.status(400).json({ message: "Limit Reached" });
    next();
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}
