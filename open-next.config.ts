import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// build:next вызывается напрямую, чтобы `npm run build` не запускал сам себя.
export default { ...defineCloudflareConfig(), buildCommand: "npm run build:next" };
