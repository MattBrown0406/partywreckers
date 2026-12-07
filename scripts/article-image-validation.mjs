import fs from "node:fs";
import path from "node:path";

// Hosted assets are served by Lovable, not emitted into the Vite output.
// Require a matching project pointer instead of exempting arbitrary URLs.
export function articleImageExists(image, dist, assetsDir) {
  if (!image.pathname.startsWith("/__l5e/assets-v1/")) {
    return fs.existsSync(path.join(dist, image.pathname));
  }
  const pointers = fs.readdirSync(assetsDir, { recursive: true })
    .filter(file => file.endsWith(".asset.json"));
  return pointers.some(file => {
    const pointer = JSON.parse(fs.readFileSync(path.join(assetsDir, file), "utf8"));
    return pointer.version === 1
      && typeof pointer.asset_id === "string"
      && typeof pointer.content_type === "string"
      && pointer.content_type.startsWith("image/")
      && pointer.url === image.pathname
      && image.pathname.startsWith(`/__l5e/assets-v1/${pointer.asset_id}/`);
  });
}