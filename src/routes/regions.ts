import { Router } from "express";

import { listRegions, showRegion } from "../controllers/regionsController";

const router = Router();

router.get("/", listRegions);
router.get("/:slug", showRegion);

export default router;
