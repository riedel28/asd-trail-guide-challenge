import { getDB } from "../db/database";

export interface Region {
	id: number;
	name: string;
	slug: string;
	country: string;
	description?: string;
}

export async function getRegions(): Promise<Region[]> {
	const db = getDB();

	const regions = await db.all<Region[]>(`
      SELECT * FROM regions
    `);

	return regions;
}

export async function getRegionBySlug(slug: string): Promise<Region | null> {
	const db = getDB();

	const region = await db.get<Region>(
		`
      SELECT * FROM regions
      WHERE regions.slug = ?
    `,
		[slug],
	);

	return region ?? null;
}
