# CyberLab Studio

Simulations- & Monitoring-IDE für Systemintegratoren (React + Vite + Tailwind v4 + Express + PostgreSQL/Neon).

## Lokal starten

```bash
cd studio
npm install
npm run dev
```

Frontend läuft unter `http://localhost:5174`, API unter `http://localhost:3001`.
Ohne erreichbares Neon-PostgreSQL fällt die lokale Entwicklung automatisch auf die eingebettete PGlite-Datenbank (`studio/.pgdata`) zurück.

## Deployment über GitHub + Vercel

1. Änderungen in das GitHub-Repository pushen (`.env` wird durch `.gitignore` ausgeschlossen).
2. In **Vercel** → *Add New Project* → das GitHub-Repository `CyberLab` auswählen.
3. **Root Directory** auf `studio` setzen (wichtig!).
4. Framework Preset: **Vite** (Build Command `npm run build` und Output Directory `dist` stehen auch in `vercel.json`).
5. Unter **Environment Variables** eintragen:
   - `DATABASE_URL` = deine Neon PostgreSQL Connection-URL (mit `?sslmode=require`).
6. **Deploy** klicken.

### Wie funktioniert die Live-Simulation auf Vercel?

Vercel Serverless Functions haben keine dauerhaft laufenden Hintergrund-Timer (`setInterval` / `setTimeout`). Deshalb:
- **Lokal / Docker:** unverändert über `startSimulator()` und `armBoot()`.
- **Vercel (`VERCEL=1`):** automatisch on-demand beim Polling (`GET /api/devices`) über `maybeSimulateServerless()` und `completeDueBoots()`, koordiniert über die Tabelle `sim_state` (atomare Zeitstempel verhindern Race-Conditions).
- **Datenbank:** Auf Vercel ist `DATABASE_URL` (Neon Cloud-PostgreSQL) Pflicht – die lokale PGlite-DB wird dort nicht verwendet.

### Wichtige Hinweise

- Der aktuelle Login (`LoginScreen.tsx`) ist ein reiner Demo-Login (akzeptiert beliebige Zugangsdaten).
- Die API-Endpunkte unter `/api/*` laufen als Vercel Serverless Function (`studio/api/index.ts`).
- Health-Check nach dem Deploy: `https://<deine-domain>.vercel.app/api/health`
