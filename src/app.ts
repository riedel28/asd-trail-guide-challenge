import express from "express";
import nunjucks from "nunjucks";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { connectDB, closeDB } from "./db/database";
import regionsRoutes from "./routes/regions";
import trailsRoutes from "./routes/trails";
import adminRoutes from "./routes/admin";
import { logger } from './middleware/logger';
import apiRoutes from './routes/apiRoutes';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const viewsDir = path.resolve(__dirname, "views");

const app = express();
const port = process.env.PORT || 3000;

await connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

nunjucks.configure(viewsDir, { autoescape: true, express: app, noCache: true });
app.set("view engine", "html");
app.set("views", viewsDir);

app.use(logger);

app.get("/", (_req, res) => {
	res.redirect("/regions");
});
app.use("/regions", regionsRoutes);
app.use("/trails", trailsRoutes);
app.use("/admin", adminRoutes);
app.use('/api', apiRoutes)

app.listen(port, () => {
	console.log(`Server running at http://localhost:${port}`);
});

process.on("SIGINT", async () => {
	console.log("SIGINT received. Closing database connection...");
	await closeDB();
	process.exit(0);
});

process.on("SIGTERM", async () => {
	console.log("SIGTERM received. Closing database connection...");
	await closeDB();
	process.exit(0);
});
