import { Router } from "express";
import {
    deleteAsset,
    //  generateCloudinarySignatureAction,
    getAssets, uploadAsset
} from "./index.service.ts";
import verifyToken from "../../middleware/verifyToken.ts";
import { countassets, uploadMulter } from "../../middleware/asset.ts";

const router = Router();

router.use(verifyToken);

// router.post("/generate-key", generateCloudinarySignatureAction);
router.post("/", countassets, uploadMulter, uploadAsset);
router.delete("/:id", deleteAsset);
router.get("/", getAssets);

export default router;
