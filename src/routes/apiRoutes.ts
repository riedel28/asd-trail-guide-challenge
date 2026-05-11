import { Router } from "express";

import {
	createApiTrail,
	deleteApiTrail,
	getApiTrails,
	getApiTrailBySlug,
	updateApiTrail,
} from "../controllers/apiTrailsController";
import {
	getApiRegions,
	getApiTrailsByRegionSlug,
} from "../controllers/apiRegionsController";
import { apiKey } from "../middleware/apiKey";

const router = Router();

router.get("/trails", getApiTrails);
router.get("/trails/:slug", getApiTrailBySlug);
router.post("/trails", apiKey, createApiTrail);
router.patch("/trails/:id", apiKey, updateApiTrail);
router.delete("/trails/:id", apiKey, deleteApiTrail);

router.get("/regions", getApiRegions);
router.get("/regions/:slug/trails", getApiTrailsByRegionSlug);

export default router;
