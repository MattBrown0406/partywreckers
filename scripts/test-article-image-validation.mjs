import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { articleImageExists } from "./article-image-validation.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "article-images-"));
const dist = path.join(root, "dist");
const assets = path.join(root, "assets");
try {
  fs.mkdirSync(path.join(dist, "assets"), { recursive: true });
  fs.mkdirSync(assets);
  fs.writeFileSync(path.join(dist, "assets", "photo.jpg"), "fixture");
  fs.writeFileSync(path.join(assets, "photo.jpg.asset.json"), JSON.stringify({
    version: 1, asset_id: "test-image", content_type: "image/jpeg",
    url: "/__l5e/assets-v1/test-image/photo.jpg",
  }));
  const check = pathname => articleImageExists(new URL(pathname, "https://partywreckers.com"), dist, assets);
  assert.equal(check("/assets/photo.jpg"), true, "Emitted local images remain valid");
  assert.equal(check("/assets/missing.jpg"), false, "Missing local images still fail");
  assert.equal(check("/__l5e/assets-v1/test-image/photo.jpg"), true, "Registered hosted images pass without a local output file");
  assert.equal(check("/__l5e/assets-v1/unknown/photo.jpg"), false, "Unregistered hosted images still fail");
  assert.equal(check("/__l5e/assets-v1/test-image/missing.jpg"), false, "Hosted image filenames must match the pointer");
  const actualAssets = path.resolve("src/assets");
  const pointer = JSON.parse(fs.readFileSync(path.join(actualAssets, "blog-intervention-for-opioid-addiction.jpg.asset.json"), "utf8"));
  assert.equal(articleImageExists(new URL(pointer.url, "https://partywreckers.com"), dist, actualAssets), true, "The opioid article's hosted photo passes the publishing check");
  console.log("Article image validation passed: 6 checks.");
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}