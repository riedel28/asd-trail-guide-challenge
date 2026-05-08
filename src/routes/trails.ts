import { Router } from "express";

import { listTrails, showTrailBySlug } from "../controllers/trailsController";

const router = Router();

router.get("/", listTrails);
router.get("/:slug", showTrailBySlug);

export default router;
