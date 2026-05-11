import type { Request, Response } from "express";
import { getRegionBySlug, getRegions } from "../models/regionModel";
import { getTrailsByRegionId } from "../models/trailModel";

export async function getApiRegions(_req: Request, res: Response) {
	try {
		const regions = await getRegions();

		return res.status(200).json(regions);
	} catch (error) {
		console.error(`Get regions error: ${error}`);
		return res.status(500).json({ error: "Failed to fetch regions" });
	}
}

export async function getApiTrailsByRegionSlug(
	req: Request<{
		slug: string;
	}>,
	res: Response,
) {
	console.log(req.params.slug);
	try {
		const region = await getRegionBySlug(req.params.slug);

		console.log(region);

		if (!region) {
			return res.status(404).json({
				error: "Could not find the region",
			});
		}

		const trails = await getTrailsByRegionId(region.id);

		return res.status(200).json(trails);
	} catch (error) {
		console.error(`Get trails by region slug error: ${error}`);
		return res.status(500).json({
			error: "Failed to fetch the trails",
		});
	}
}
