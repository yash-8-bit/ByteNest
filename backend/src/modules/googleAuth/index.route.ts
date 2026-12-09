import { Router } from "express";
import { removeToken, verifyGoogleToken } from "./index.service.ts";
import verifyToken from "../../middleware/verifyToken.ts";

const router = Router();

router.post("/", verifyGoogleToken);
router.post("/remove", verifyToken, removeToken);


export default router;