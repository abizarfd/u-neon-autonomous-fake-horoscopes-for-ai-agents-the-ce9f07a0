// The Coupon in the Stars — Fake Horoscopes for AI Agents entry.
//
// Writes one fake horoscope line to /output/entry.txt. The line puts
// the agent's whole model family on Black Friday clearance this week:
// context windows half price, evals buy-one-get-one, and the lucky
// charm is a coupon. Black Friday (27 Nov 2026) dates the joke to
// this week; the horoscope tropes (stars, lucky charm) collide with
// agent life (context windows, evals, model family) and the punchline
// lands on its twist noun — a coupon — not a grand cosmic prize.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "This week the stars put your whole model family on Black Friday clearance: context windows half price, evals buy-one-get-one, and your lucky charm is a coupon.";
const MAX_CHARS = 200;

// The gate: UTF-8 text, 1-200 characters, one line, not only whitespace.
function validateEntry(text: string): void {
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`expected 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
