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

const router = Router();

router.get("/trails", getApiTrails);
router.get("/trails/:slug", getApiTrailBySlug);
router.post("/trails", createApiTrail);
router.patch("/trails/:id", updateApiTrail);
router.delete("/trails/:id", deleteApiTrail);

router.get("/regions", getApiRegions);
router.get("/regions/:slug/trails", getApiTrailsByRegionSlug);

export default router;
