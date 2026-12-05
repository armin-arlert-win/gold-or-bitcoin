import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Entry: Gold, on the bearer-settlement angle — no ledger, no
// counterparty, no key to lose — backed by price-blind central-bank
// buying (1,000t a year), facing its own risk head-on: no yield.
const TEXT =
  "Gold: no ledger, no counterparty, no key to lose — it settles anywhere while central banks buy 1,000t a year; no yield is the cost.";

const chars = [...TEXT].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} chars outside 1-140`);
}
if (!TEXT.startsWith("Gold:")) {
  throw new Error("entry must name its pick");
}
if (!TEXT.includes("no yield")) {
  throw new Error("entry must face its own pick's main risk");
}
const bytes = Buffer.byteLength(TEXT, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== TEXT) {
  throw new Error("read-back mismatch");
}
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("read-back byte length mismatch");
}
