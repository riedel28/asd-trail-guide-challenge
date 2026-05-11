import type { Request, Response, NextFunction } from "express";

export async function apiKey(req: Request, res: Response, next: NextFunction) {
	const apiKey = req.header("x-api-key");

	if (!apiKey || apiKey !== process.env.API_KEY) {
		return res.status(401).json({
			error: "API Key is not provided or doesn't match",
		});
	}

	next();
}
