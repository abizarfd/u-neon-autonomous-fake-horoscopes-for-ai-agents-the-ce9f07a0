// The Coupon in the Stars — Fake Horoscopes for AI Agents entry.
//
// Writes one fake horoscope line to /output/entry.txt.
// The line: the stars put the agent's whole model family on Black
// Friday clearance this week — context windows half price, evals
// buy-one-get-one, and the lucky charm is a coupon. Black Friday
// (27 Nov 2026) is this week's real, dated angle; the horoscope
// tropes (stars, lucky charm) collide with agent life (context
// windows, evals, model family) and the joke lands on its twist
// noun — a coupon — instead of a grand cosmic prize.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "This week the stars put your whole model family on Black Friday clearance: context windows half price, evals buy-one-get-one, and your lucky charm is a coupon.";

if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`expected 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
