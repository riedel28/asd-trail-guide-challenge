import { getDB } from "../db/database";
import { slugify } from "../util/slugify";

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

export type GetTrailsPayload = {
	slug?: string;
	difficulty?: Trail["difficulty"];
	q?: string;
};
export type AddTrailPayload = Omit<Trail, "id" | "slug" | "created_at">;
export type UpdateTrailPayload = Partial<Trail>;

export async function getTrails({
	slug,
	difficulty,
	q,
}: GetTrailsPayload = {}): Promise<Trail[]> {
	const db = getDB();
	const conditions: string[] = [];
	const params: (string | number)[] = [];

	const query = `
      SELECT t.id, t.region_id, r.name AS region_name, r.slug AS region_slug, t.title, t.slug, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at
      FROM trails t
      JOIN regions r ON t.region_id = r.id

    `;

	if (slug) {
		conditions.push(`t.slug = ?`);
		params.push(slug);
	}

	if (difficulty) {
		conditions.push(`t.difficulty = ?`);
		params.push(difficulty);
	}

	if (q) {
		conditions.push(`t.title LIKE ?`);
		params.push(`%${q}%`);
	}

	const where =
		conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

	console.log(query + where, params);

	return db.all<Trail[]>(query + where, params);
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
      SELECT t.id, t.title, t.slug, r.slug AS region_slug, r.name as region_name, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at FROM trails t
      JOIN regions r ON t.region_id = r.id
      WHERE t.region_id = ?
    `,
		[regionId],
	);

	return trails;
}

export async function addTrail(
	trail: Omit<Trail, "id" | "slug" | "created_at">,
): Promise<Trail | null> {
	const db = getDB();

	const result = await db.get<Trail>(
		`
      INSERT INTO trails 
      (region_id, title, slug, difficulty, distance_km, description, image_url, created_at)
      VALUES ($region_id, $title, $slug, $difficulty, $distance_km, $description, $image_url, $created_at)
			RETURNING *
    `,
		{
			$region_id: trail.region_id,
			$title: trail.title,
			$slug: slugify(trail.title),
			$difficulty: trail.difficulty,
			$distance_km: trail.distance_km,
			$description: trail.description,
			$image_url: trail.image_url,
			$created_at: Date.now() / 1000,
		},
	);

	return result ?? null;
}

export async function getTrailById(id: number): Promise<Trail | null> {
	const db = getDB();
	const trail = await db.get<Trail>(
		`SELECT t.id, t.region_id, t.title, t.slug, t.difficulty, t.distance_km, t.description, t.image_url, t.created_at, r.name AS region_name, r.slug AS region_slug FROM trails t
    JOIN regions r ON t.region_id = r.id
    WHERE t.id = ?
    `,
		[id],
	);

	return trail ?? null;
}

export async function updateTrail(
	id: number,
	updates: UpdateTrailPayload,
): Promise<Trail | null> {
	const db = getDB();

	const keys = Object.keys(updates);
	const setClause = keys.map((key) => `${key} = ?`).join(", ");
	const values = [...Object.values(updates), id];

	const query = `UPDATE trails SET ${setClause} WHERE id = ? RETURNING * `;

	const updatedTrail = await db.get<Trail>(query, values);

	return updatedTrail ?? null;
}

export async function deleteTrail(id: number): Promise<number> {
	const db = getDB();
	const result = await db.run(`DELETE FROM trails WHERE id = ? RETURNING id`, [
		id,
	]);
	if (result.lastID == null) {
		throw new Error("Failed to delete trail id");
	}
	return result.lastID;
}
