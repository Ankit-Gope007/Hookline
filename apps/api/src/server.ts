import dotenv from "dotenv";
import path from "node:path"
import { fileURLToPath } from "node:url";
import { buildApp } from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({path: path.resolve(__dirname, '../../.env')});

const PORT = Number(process.env.port)||3001;
const HOST = process.env.host || "0.0.0.0";

const app = await buildApp();

try {
    await app.listen({port:PORT , host: HOST});
} catch (err) {
    app.log.error(err);
    process.exit(1);
}