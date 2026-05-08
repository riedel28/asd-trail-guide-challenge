import { Router } from "express";

import {
	listRegions,
	listTrailsByRegionId,
	showRegion,
} from "../controllers/regionsController";

const router = Router();

router.get("/", listRegions);
router.get("/:slug", showRegion);

export default router;
