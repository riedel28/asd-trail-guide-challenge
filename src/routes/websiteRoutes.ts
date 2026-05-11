import { Router } from "express";

import {
	listRegions,
	listTrailsByRegionId,
	showRegion,
} from "../controllers/regionsController";
import { listTrails, showTrailBySlug } from "../controllers/trailsController";

const router = Router();

router.get("/", (_req, res) => {
	res.redirect("/regions");
});

router.get("/regions", listRegions);
router.get("/regions/:slug", showRegion);
router.get("/regions/:slug/trails", listTrailsByRegionId);
router.get("/trails", listTrails);
router.get("/trails/:slug", showTrailBySlug);

export default router;
