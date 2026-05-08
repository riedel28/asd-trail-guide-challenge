import { getDB } from "../db/database";

export interface Trail {
	id: number;
	region_id: number;
	title: string;
	slug: string;
	difficulty: "easy" | "moderate" | "hard";
	distance_km: number;
	description?: string;
	image_url?: string;
	created_at: number;
	region_name?: string;
	region_slug?: string;
}

export async function getTrails(): Promise<Trail[]> {
	const db = getDB();

	const trails = await db.all<Trail[]>(`
      SELECT t.id, t.region_id, t.title, t.slug, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at, r.name AS region_name, r.slug AS region_slug
      FROM trails t
      JOIN regions r ON t.region_id = r.id
    `);

	return trails;
}

export async function getTrailBySlug(slug: string): Promise<Trail | null> {
	const db = getDB();

	const trail = await db.get<Trail>(
		`
      SELECT t.id, t.title, t.slug, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at, r.slug AS region_slug FROM trails t
      JOIN regions r ON t.region_id = r.id
      WHERE t.slug = ?
    `,
		[slug],
	);

	return trail ?? null;
}

export async function getTrailsByRegionId(regionId: number): Promise<Trail[]> {
	const db = getDB();

	const trails = await db.all<Trail[]>(
		`
      SELECT t.id, t.title, t.slug, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at, r.slug AS region_slug FROM trails t
      JOIN regions r ON t.region_id = r.id
      WHERE t.region_id = ?
    `,
		[regionId],
	);

	return trails;
}
