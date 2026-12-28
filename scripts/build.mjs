// Cloudflare Workers Builds выставляет WORKERS_CI=1: тогда `npm run build` собирает и Worker,
// даже если в панели не указана команда `npm run cf:build`.
import { execSync } from "node:child_process";

const command = process.env.WORKERS_CI ? "opennextjs-cloudflare build" : "next build";
execSync(command, { stdio: "inherit" });
