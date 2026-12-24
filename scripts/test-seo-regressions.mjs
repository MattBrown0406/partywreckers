import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { articleImageExists } from "./article-image-validation.mjs";
import { blogSummaryTitles } from "./blog-summary-titles.mjs";

// Publishing must recognize an existing summary in either valid property style.
for (const quoted of [false, true]) {
  const key = name => quoted ? JSON.stringify(name) : name;
  const source = `export const articleAnswerSummaries = {
  "being-present-in-recovery": {
    ${key("eyebrow")}: "Article answer",
    ${key("title")}: "What does being present in recovery actually mean?",
  },
};`;
  assert.equal(blogSummaryTitles(source).get("being-present-in-recovery"),
    "What does being present in recovery actually mean?",
    `Summary not recognized with ${quoted ? "quoted" : "unquoted"} properties`);
  assert.equal(blogSummaryTitles(source).has("missing-article"), false);
}
assert.equal(blogSummaryTitles("export const unrelated = {};").size, 0);

const assetsDir = fileURLToPath(new URL("../src/assets/", import.meta.url));

// Run after prerender. An optional output directory also permits baseline regression checks.
// Ignore npm passthrough flags and their values (e.g. `npm run build:dev -- --config foo.ts`)
// so they are never mistaken for the dist path.
const args = process.argv.slice(2);
const distArg = args.find(
  a => !a.startsWith("-") && !/\.(ts|js|json|mjs|cjs)$/.test(a),
);
const dist = path.resolve(distArg || "dist");
const { routes } = JSON.parse(fs.readFileSync(path.join(dist, "prerender-routes.json"), "utf8"));
const read = route => fs.readFileSync(path.join(dist, route, "index.html"), "utf8");
const titles = new Set();
const descriptions = new Set();
let articleImages = 0;
for (const route of routes) {
  const html = read(route);
  const title = html.match(/<title[^>]*>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), `${route}: missing or duplicate title`);
  assert(description && !descriptions.has(description), `${route}: missing or duplicate description`);
  titles.add(title);
  descriptions.add(description);
  for (const match of html.matchAll(/<meta[^>]*(?:property="og:image"|name="twitter:image")[^>]*content="([^"]+)"/g)) {
    assert(match[1].startsWith("https://"), `${route}: social image must be absolute HTTPS`);
  }
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const schema = JSON.parse(match[1]);
    if (schema["@type"] === "Article") {
      const images = Array.isArray(schema.image) ? schema.image : [schema.image];
      assert(images.length, `${route}: Article image missing`);
      for (const value of images) {
        assert(typeof value === "string" && value.startsWith("https://"), `${route}: Article image must be absolute HTTPS`);
        const image = new URL(value);
        if (image.origin === "https://partywreckers.com") {
          assert(articleImageExists(image, dist, assetsDir), `${route}: missing local Article image or hosted image pointer`);
        }
        articleImages++;
      }
    }
    if (schema["@type"] === "Organization") {
      assert(!schema.sameAs?.some(url => /mattbrowninterventionist|mbrownsober/.test(url)), `${route}: person profile on Organization`);
    }
    if (schema["@type"] === "Person") {
      assert(!schema.sameAs?.some(url => url.includes("@ThePartyWreckers")), `${route}: podcast profile on Person`);
    }
    if (schema["@type"] === "WebSite") assert(!schema.potentialAction, `${route}: unimplemented search URL`);
    if (route === "/blog") assert.notEqual(schema["@type"], "FAQPage", "Blog must not advertise invisible FAQs");
  }
  if (html.includes("Footer navigation")) assert(html.includes('href="/press"'), `${route}: missing press discovery link`);
}
const related = {
  "/family-addiction-help": ["addiction-in-blended-families", "ambiguous-loss-addiction-family-grief", "how-addiction-changes-family-holidays"],
  "/enabling-vs-support": ["covering-for-an-addicted-loved-one", "effort-vs-change-addiction", "enabling-fear-household"],
  "/intervention-readiness": ["long-distance-intervention", "you-can-call-and-still-say-no", "intervention-objections-ill-go-monday"],
  "/recovery-resources": ["forgiving-an-addict-in-recovery", "the-day-i-stopped-performing-sobriety", "closest-i-came-to-drinking-again"],
};
for (const [route, slugs] of Object.entries(related)) {
  const html = read(route);
  assert(html.includes('aria-label="Related articles"'), `${route}: related section missing`);
  for (const slug of slugs) {
    assert(routes.includes(`/blog/${slug}`), `Related article not in public manifest: ${slug}`);
    assert(html.includes(`href="/blog/${slug}"`), `${route}: missing related article ${slug}`);
  }
}
// Episode pages: one per snapshot episode, each a crawlable PodcastEpisode with audio, breadcrumbs,
// and a link from the episode list. (H1 count and canonical are checked by validate-seo.mjs.)
const episodeRoutes = routes.filter(route => route.startsWith("/episodes/"));
assert(episodeRoutes.length > 0, "No episode pages in the prerender manifest");
const episodesIndex = read("/episodes");
for (const route of episodeRoutes) {
  const html = read(route);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  const episodes = schemas.filter(schema => schema["@type"] === "PodcastEpisode");
  assert.equal(episodes.length, 1, `${route}: PodcastEpisode JSON-LD count`);
  assert.equal(episodes[0].url, `https://partywreckers.com${route}`, `${route}: PodcastEpisode url`);
  assert(/^https:\/\//.test(episodes[0].associatedMedia?.contentUrl ?? ""), `${route}: PodcastEpisode audio URL`);
  assert(!Number.isNaN(Date.parse(episodes[0].datePublished)), `${route}: PodcastEpisode datePublished`);
  const breadcrumb = schemas.find(schema => schema["@type"] === "BreadcrumbList");
  assert.equal(breadcrumb?.itemListElement?.length, 3, `${route}: breadcrumb trail`);
  assert(/<audio[^>]*controls[^>]*preload="none"/.test(html), `${route}: audio player`);
  assert(html.includes('id="episode-transcript"'), `${route}: transcript section`);
  assert(episodesIndex.includes(`href="${route}"`), `/episodes: missing link to ${route}`);
}
const unknownEpisode = fs.readFileSync(path.join(dist, "404", "index.html"), "utf8");
assert(!unknownEpisode.includes("PodcastEpisode"), "404 template must not carry episode schema");
console.log(`SEO regressions passed: ${routes.length} routes, ${articleImages} Article image URLs, ${episodeRoutes.length} episode pages, 12 contextual links and footer press discovery.`);
