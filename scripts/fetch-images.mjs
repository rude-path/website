// Скачивает демо-фотографии Unsplash (https://unsplash.com/license), если их ещё нет.
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const dir = "public/images/demo";
const photos = {
  hero: "1570172619644-dfd03ed5d881",
  about: "1761718209793-cb6d348831e0",
  "gallery-1": "1616394584738-fc6e612e71b9",
  "gallery-2": "1761718209835-c8586b7dcac0",
  "gallery-3": "1552693673-1bf958298935",
  "gallery-4": "1761718209708-9ab9ba1c7252",
  "gallery-5": "1555820585-c5ae44394b79",
  "gallery-6": "1596462502278-27bfdc403348",
};

await mkdir(dir, { recursive: true });
for (const [name, id] of Object.entries(photos)) {
  const file = `${dir}/${name}.jpg`;
  if (existsSync(file)) continue;
  try {
    const url = `https://images.unsplash.com/photo-${id}?w=1400&q=78&fm=jpg&fit=max`;
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
    console.log(`скачано: ${file}`);
  } catch (error) {
    console.warn(`не удалось скачать ${file}: ${error.message}`);
  }
}
