import {Router} from "express";
import { verifyGoogleToken } from "./index.service.ts";

const router = Router();

router.post("/", verifyGoogleToken);

export default router;