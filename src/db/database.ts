import { open, type Database } from "sqlite";
import sqlite3 from "sqlite3";
import path from "node:path";

let db: Database | null = null;

const DB_PATH = path.resolve(process.env.DB_PATH || "src/db/trail-guide.db");

export async function connectDB(): Promise<Database> {
	db = await open({
		filename: DB_PATH,
		driver: sqlite3.Database,
	});

	return db;
}

export function getDB(): Database {
	if (!db) {
		throw new Error("Database not connected.");
	}

	return db;
}

export async function closeDB(): Promise<void> {
	if (db) {
		await db?.close();
		db = null;
	}
}
