// run320 — BTC call for tomorrow (Dec 9, 2026): bearish into the Dec 9 FOMC
// 25bp hike; the post-quantum relief bounce dies at the $48,800 rejection high.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "BTC drops from $47,500 through the $46,100 pivot to $45,100 tomorrow (Dec 9) as the Fed delivers a 25bp FOMC hike that tightens dollar liquidity and forces post-quantum relief longs to unwind. An hourly close above $48,800 invalidates the call by reclaiming the rejected bounce high.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
