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
export type AddTrailPayload = Omit<Trail, "id" | "slug" | "created_at">;
export type UpdateTrailPayload = Partial<Trail>;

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

export async function addTrail(
  trail: Omit<Trail, "id" | "slug" | "created_at">,
): Promise<number> {
  const db = getDB();

  const result = await db.run(
    `
      INSERT INTO trails 
      (region_id, title, slug, difficulty, distance_km, description, image_url, created_at)
      VALUES ($region_id, $title, $slug, $difficulty, $distance_km, $description, $image_url, $created_at)
    `,
    {
      $region_id: trail.region_id,
      $title: trail.title,
      $slug: slugify(trail.title),
      $difficulty: trail.difficulty,
      $distance_km: trail.distance_km,
      $description: trail.description,
      $image_url: trail.image_url,
      $created_at: Date.now(),
    },
  );

  return result.lastID!;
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
  const updatedTrail = await db.get<Trail>(
    `UPDATE trails 
     SET region_id = $region_id, 
     title = $title, 
     difficulty = $difficulty, 
     distance_km = $distance_km, 
     description = $description, 
     image_url = $image_url
     WHERE id = $id
     RETURNING *
     `,
    {
      $id: id,
      $region_id: updates.region_id,
      $title: updates.title,
      $difficulty: updates.difficulty,
      $distance_km: updates.distance_km,
      $description: updates.description,
      $image_url: updates.image_url,
    },
  );

  return updatedTrail ?? null;
}

export async function deleteTrail(id: number): Promise<void> {
  const db = getDB();
  await db.run(`DELETE FROM trails WHERE id = ?`, [id]);
}