import express, { type NextFunction, type Request, type Response } from "express";
import { ensureInitialized } from "./db.js";
import { router } from "./routes.js";

/**
 * Erstellt die gemeinsame Express-App für lokalen Server (server/index.ts)
 * und Vercel Serverless Functions (api/index.ts).
 */
export function createApp({ serverlessInit = false } = {}) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      status: "CyberLab Studio API operational",
      mode: serverlessInit ? "serverless" : "server",
    });
  });

  if (serverlessInit) {
    app.use("/api", async (_req: Request, res: Response, next: NextFunction) => {
      try {
        await ensureInitialized();
        next();
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error("[api]: DB-Init fehlgeschlagen:", msg);
        res.status(503).json({
          error: "Datenbank nicht erreichbar. Prüfe DATABASE_URL in Vercel.",
          details: msg,
        });
      }
    });
  }

  app.use("/api", router);
  return app;
}
