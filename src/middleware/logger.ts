import type { Request, Response, NextFunction } from "express";
import { appendFile, access, writeFile, constants, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.resolve(__dirname, '..', 'logs', 'access.log');

export async function logger(req: Request, res: Response, next: NextFunction) {
  const log = `${req.method} ${req.originalUrl} ${res.statusCode} ${new Date().toISOString()} \n`;

  const fileExists = await access(filePath, constants.F_OK).then(() => true).catch(() => false);
  
  if (!fileExists) {
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, log);
  }
  res.on("finish", () => {
    void appendFile(filePath, log);
  });
  next();
}