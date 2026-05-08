import type { Request, Response } from "express";

import { getTrails, getTrailBySlug } from "../models/trailModel";
import { formatDate } from '../util/formatDate';

export async function listTrails(_req: Request, res: Response) {
	const trails = await getTrails();
	console.log(trails);

	if (trails.length === 0) {
		return res.status(404).send("No trails found");
	}

	return res.status(200).render("trails", { trails });
}

export async function showTrailBySlug(
	req: Request<{ slug: string }>,
	res: Response,
) {
	const { slug } = req.params;
	const trail = await getTrailBySlug(slug);
  console.log("trail", trail);

  if (!trail) {
    return res.status(404).render("404", {
      title: "Trail Not Found",
      message: "The trail you are looking for does not exist.",
    });
  }

	console.log("showTrailBySlug", trail);

	res.render("trail", {
		trail,
    date: formatDate(trail.created_at),
	});
}
