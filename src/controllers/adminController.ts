import type { Request, Response } from "express";

import {
  addTrail,
  deleteTrail,
  getTrailById,
  getTrails,
  updateTrail,
} from "../models/trailModel";
import { getRegions } from "../models/regionModel";

export async function listTrails(_req: Request, res: Response) {
  const trails = await getTrails();

  res.status(200).render("admin/list", { trails });
}

export async function newTrail(_req: Request, res: Response) {
  const regions = await getRegions();

  res.status(200).render("admin/form", { regions });
}

export async function createAdminTrail(req: Request, res: Response) {
  const { region_id, title, difficulty, distance_km, description, image_url } =
    req.body;
  await addTrail({
    region_id,
    title,
    difficulty,
    distance_km,
    description,
    image_url,
  });

  res.status(201).redirect(`/admin`);
}

export async function showAdminTrail(req: Request, res: Response) {
  const { id } = req.params;
  const trail = await getTrailById(Number(id));
  if (!trail) {
    return res.status(404).render("404", {
      title: "Trail Not Found",
      message: "The trail you are looking for does not exist.",
    });
  }
  const regions = await getRegions();
  res.status(200).render("admin/form", { trail, regions });
}

export async function updateAdminTrail(req: Request, res: Response) {
  const { id } = req.params;
  const { region_id, title, difficulty, distance_km, description, image_url } =
    req.body;
  await updateTrail(Number(id), {
    region_id,
    title,
    difficulty,
    distance_km,
    description,
    image_url,
  });

  res.status(200).redirect(`/admin`);
}

export async function deleteAdminTrail(req: Request, res: Response) {
  const { id } = req.params;
  await deleteTrail(Number(id));
  res.status(200).redirect(`/admin`);
}
