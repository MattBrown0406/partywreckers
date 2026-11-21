import assert from "node:assert/strict";
import { episodeFunnelTone } from "../src/lib/episodeFunnelTone.ts";

for (const term of ["intervention", "interventionist", "refuses treatment", "won't go to treatment", "rehab", "treatment"]) {
  assert.equal(episodeFunnelTone(term.toUpperCase(), ""), "readiness", term);
  assert.equal(episodeFunnelTone("Family", `About ${term.toUpperCase()}`), "readiness", term);
}
for (const term of ["crisis", "overdose", "emergency", "arrest", "right now"]) {
  assert.equal(episodeFunnelTone(term.toUpperCase(), ""), "direct", term);
  assert.equal(episodeFunnelTone("Family", `About ${term.toUpperCase()}`), "direct", term);
}
assert.equal(episodeFunnelTone("The Good One", "Family boundaries and support"), "support");
assert.equal(episodeFunnelTone("", ""), "support");
assert.equal(episodeFunnelTone("Crisis", "Preparing for treatment"), "readiness");
assert.equal(episodeFunnelTone("Won’t go to treatment", ""), "readiness");
console.log("Episode funnel tone: all keyword, case, source, fallback and precedence checks passed.");