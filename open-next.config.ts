import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// build:next вызывается напрямую, чтобы `npm run build` не запускал сам себя.
const config = { ...defineCloudflareConfig(), buildCommand: "npm run build:next" };

export default config;
