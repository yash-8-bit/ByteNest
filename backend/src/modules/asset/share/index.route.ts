import { Router } from "express";
import verifyToken from "../../../middleware/verifyToken.ts";
import { assetShareCreate, assetShareDelete, assetShareGetByAssetID, getAssetByToken } from "./index.service.ts";

const router = Router();

router.get("/:token", getAssetByToken);
router.use(verifyToken);
router.get("/get/:id", assetShareGetByAssetID);
router.post("/:id",assetShareCreate);
router.delete("/:id",assetShareDelete);


export default router;
