import { createApp } from "../server/app.js";

/**
 * Vercel Serverless Function Entry-Point für alle /api/*-Anfragen.
 * Vercel erkennt diese Datei automatisch, wenn das Root Directory auf `studio` steht.
 */
const app = createApp({ serverlessInit: true });

export default app;
