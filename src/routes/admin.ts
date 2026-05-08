import { Router } from "express";
import { createAdminTrail, deleteAdminTrail, listTrails, newTrail, showAdminTrail, updateAdminTrail } from '../controllers/adminController';

const router = Router();

router.get("/", listTrails);
router.get("/trails/new", newTrail);
router.post("/trails", createAdminTrail);
router.get("/trails/:id/edit", showAdminTrail);

router.post("/trails/:id", updateAdminTrail);
router.get("/trails/:id/delete", deleteAdminTrail);

export default router;