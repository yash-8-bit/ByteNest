import {Router} from "express";
import { getUser } from "./index.service.ts";
import verifyToken from "../../middleware/verifyToken.ts";

const router = Router();

router.use(verifyToken);

router.get("/", getUser);

export default router;