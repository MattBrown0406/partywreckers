// Accept both TypeScript property names and JSON-style quoted property names.
// Keep missing summaries detectable rather than treating formatting as absence.
export function blogSummaryTitles(source) {
  const start = source.indexOf("export const articleAnswerSummaries");
  if (start < 0) return new Map();
  const pattern = /^\s*["']?([a-z0-9-]+)["']?:\s*\{\s*["']?eyebrow["']?:[^\n]*\n\s*["']?title["']?:\s*"((?:[^"\\]|\\.)*)"/gm;
  return new Map(
    [...source.slice(start).matchAll(pattern)].map(match => [
      match[1], JSON.parse(`"${match[2]}"`),
    ]),
  );
}