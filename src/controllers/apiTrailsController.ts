import type { Request, Response } from "express";
import {
	addTrail,
	deleteTrail,
	getTrailBySlug,
	getTrails,
	updateTrail,
} from "../models/trailModel";

import type { Trail } from "../models/trailModel";

export async function getApiTrails(
	req: Request<
		unknown,
		unknown,
		unknown,
		{ slug: Trail["slug"]; difficulty: Trail["difficulty"]; q: string }
	>,
	res: Response,
) {
	try {
		const { slug, difficulty, q } = req.query;
		const trails = await getTrails({ slug, difficulty, q });

		return res.status(200).json(trails);
	} catch (error) {
		console.error(`Get trails error: ${error}`);
		return res.status(500).json({ error: "Failed to fetch trails" });
	}
}

export async function getApiTrailBySlug(
	req: Request<{
		slug: string;
	}>,
	res: Response,
) {
	try {
		const { slug } = req.params;
		const trail = await getTrailBySlug(slug);

		if (!trail) {
			return res.status(404).json({
				error: "Could not find a trail",
			});
		}

		return res.status(200).json(trail);
	} catch (error) {
		console.error(`Get trail by slug: ${error}`);
		return res.status(500).json({ error: "Failed to fetch a trail" });
	}
}

export async function createApiTrail(req: Request, res: Response) {
	try {
		const { difficulty, region_id, distance_km } = req.body;

		if (!region_id) {
			return res.status(400).json({
				error: "Region ID is required",
			});
		}

		if (!distance_km) {
			return res.status(400).json({
				error: "Distance is required",
			});
		}

		if (!["easy", "moderate", "hard"].includes(difficulty)) {
			return res.status(400).json({
				error:
					"Invalid difficulty value. Must be 'easy', 'moderate', or 'hard'.",
			});
		}

		const newTrail = await addTrail(req.body);

		if (!newTrail) {
			return res.status(400).json({
				error: "Failed to create a new trail",
			});
		}

		return res.status(201).json(newTrail);
	} catch (error) {
		console.error(`Create trail error: ${error}`);
		return res.status(500).json({
			error: "Failed to create a new trail",
		});
	}
}

export async function updateApiTrail(req: Request, res: Response) {
	try {
		const { id } = req.params;
		const updates = req.body;

		if (!["easy", "moderate", "hard"].includes(updates.difficulty)) {
			return res.status(400).json({
				error:
					"Invalid difficulty value. Must be 'easy', 'moderate', or 'hard'.",
			});
		}
		const updatedTrail = await updateTrail(Number(id), updates);

		if (!updatedTrail) {
			return res.status(404).json({
				error: "Could not find a trail",
			});
		}

		return res.status(200).json(updatedTrail);
	} catch (error) {
		console.error(`Update trail error: ${error}`);
		return res.status(500).json({ error: "Failed to update the trail" });
	}
}

export async function deleteApiTrail(req: Request, res: Response) {
	const { id } = req.params;

	try {
		await deleteTrail(Number(id));

		return res.sendStatus(204);
	} catch (error) {
		console.error(`Delete trail error: ${error}`);
		return res.status(500).json({ error: "Failed to delete the trail" });
	}
}
