// Candidate weighing:
// - A 10 g bottle forces 0.05 g doses a beginner scale barely reads, so a
//   30 g bottle (still one small spray bottle) wins: every dose is >=0.15 g.
// - Listing lavender only once would blur Libre's top/heart structure; split
//   it 0.60 g top + 0.90 g heart and tell the maker to add 1.50 g at once.
// - Real ambergris/musk are impractical; synthetic versions keep it kitchen-
//   table feasible while naming the required base notes honestly.
// - Extra theory/equipment loses per the brief; keep steps to weigh, swirl,
//   macerate, patch-test. Gate is 1-800 chars, so aim near 720.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Lavender, Set Free — one small 30 g bottle
An original inspired-by Libre blend, not the proprietary formula. Weigh on a 0.01 g scale into a 30 ml spray bottle:
Top: lavender oil 0.60 g, mandarin oil 0.75 g, blackcurrant bud 0.15 g, petitgrain oil 0.30 g
Heart: lavender oil 0.90 g, orange blossom 0.60 g, jasmine 0.45 g
Base: synthetic musk 0.45 g, vanilla 0.30 g, cedarwood oil 0.30 g, synthetic ambergris 0.15 g
Perfumer's alcohol 25.05 g (total 30.00 g)
Mix: add alcohol first, then base, heart and top; cap and swirl 1 minute until clear.
Macerate: rest capped in a dark cupboard 14 days, swirling daily the first week, then leave 2 days before spraying.
Patch test: dab a little inside one elbow, wait 24 hours, and do not wear it if redness or itching appears.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
