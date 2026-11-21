import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

// Exercise the actual helper with mocked provider responses, without sending email.
const source = fs.readFileSync(new URL("../supabase/functions/newsletter-signup/index.ts", import.meta.url), "utf8");
const start = source.indexOf("const addToMailchimp =");
const end = source.indexOf("\n};", start) + 3;
assert(start >= 0 && end > start);
const code = ts.transpileModule(`${source.slice(start, end)}\nglobalThis.run = addToMailchimp;`, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None },
}).outputText;

async function scenario(responses, expected) {
  const calls = [];
  const context = vm.createContext({
    Deno: { env: { get: (key) => ({ MAILCHIMP_API_KEY: "fake-us21", MAILCHIMP_AUDIENCE_ID: "test-audience" })[key] } },
    btoa, AbortSignal, console,
    fetch: async (url, options = {}) => {
      calls.push({ url, ...options });
      const next = responses.shift();
      assert(next, "unexpected provider request");
      if (next instanceof Error) throw next;
      return new Response(JSON.stringify(next.body ?? {}), { status: next.status ?? 200 });
    },
  });
  vm.runInContext(code, context);
  assert.equal(await context.run("Family+Test@example.com", "quiz_ready", ["quiz:ready"]), expected);
  assert.equal(responses.length, 0);
  return calls;
}

const exists = { status: 400, body: { title: "Member Exists" } };
const calls = await scenario([exists, { body: { status: "transactional" } }, {}, {}], "added");
assert.equal(calls[1].url, "https://us21.api.mailchimp.com/3.0/lists/test-audience/members/family%2Btest%40example.com");
assert.equal(calls[2].method, "PATCH");
assert.deepEqual(JSON.parse(calls[2].body), { status: "pending" });
assert.equal(calls[3].url, `${calls[1].url}/tags`);
assert.equal(calls[3].method, "POST");
assert.deepEqual(JSON.parse(calls[3].body).tags, ["partywreckers.com", "source:quiz_ready", "quiz:ready"].map((name) => ({ name, status: "active" })));
for (const status of ["subscribed", "pending", "unsubscribed", "cleaned"]) {
  const unchanged = await scenario([exists, { body: { status } }], "already_listed");
  assert.equal(unchanged.length, 2, `${status}: no patch or tags`);
}
await scenario([exists, { status: 404 }], "already_listed");
await scenario([exists, new Error("lookup unavailable")], "already_listed");
await scenario([exists, { body: { status: "transactional" } }, { status: 400 }], "already_listed");
await scenario([exists, { body: { status: "transactional" } }, {}, new Error("tags unavailable")], "added");
await scenario([{}], "added");
console.log("Newsletter Mailchimp: upgrade, pending status, tags and existing-member safeguards passed.");