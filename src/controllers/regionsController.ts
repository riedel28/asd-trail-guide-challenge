import type { Request, Response } from "express";

import { getRegions, getRegionBySlug } from "../models/regionModel";
import { getTrailsByRegionId } from "../models/trailModel";

export async function listRegions(_req: Request, res: Response) {
	const regions = await getRegions();

	res.render("index", { regions });
}

export async function showRegion(
	req: Request<{ slug: string }>,
	res: Response,
) {
	const { slug } = req.params;
	const region = await getRegionBySlug(slug);

	if (!region) {
		return res.status(404).render("404", {
			title: "Region Not Found",
			message: "The region you are looking for does not exist.",
		});
	}
	const trails = await getTrailsByRegionId(region.id);

	

	res.render("region", {
		region,
		trails,
	});
}

export async function listTrailsByRegionId(
	req: Request<{ regionId: string }>,
	res: Response,
) {
	const { regionId } = req.params;
	const trails = await getTrailsByRegionId(Number(regionId));


	res.render("trails", {
		trails,
	});
}
