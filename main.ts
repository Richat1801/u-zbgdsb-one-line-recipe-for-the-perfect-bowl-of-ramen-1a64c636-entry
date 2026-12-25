// One-Line Recipe for the Perfect Bowl of Ramen
// Deterministic selector: scores original candidate lines against the
// published judge criteria, in order, and writes the winner.
// Criteria: (1) complete recipe naming broth, noodles, tare/seasoning,
// toppings and a memorable trick; (2) cookable tonight with concrete
// broth-building, noodle timing and seasoning quantities; (3) one
// specific, surprising trick; (4) a single sentence on one line;
// (5) no vague slogans or padded phrasing. Limit: 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 200;
const OUTPUT = "/output/entry.txt";

const CANDIDATES: string[] = [
  "Simmer chicken backs, kombu, ginger 45 min, season 400ml broth with 2 tbsp soy-mirin tare, add thin noodles (90 sec), top with jammy egg, scallions and nori, then melt in a frozen chili-crisp cube.",
  "Boil pork bones and onion 2h, whisk miso, soy and tahini tare into 400ml broth, cook wavy noodles 2 min, top with chashu, corn and nori, finishing with black garlic oil torched on the surface.",
  "Steep dried shiitake and kombu 30 min, simmer with ginger, season with soy-mirin tare, boil fresh noodles 90 seconds, top with tofu, mushrooms and scallions, then swirl in lemon-zest chili oil.",
  "Pressure-cook pork neck, garlic, ginger 40 min, whisk miso-sesame tare into 400ml broth, boil wavy noodles 2 min, top with sliced pork, jammy egg, scallions, finishing with torched black-garlic oil.",
  "Simmer chicken wings, leek, ginger 50 min, stir shio tare and sesame oil into 400ml broth, add straight noodles boiled 2 min, top with chicken, bamboo and nori, then grate frozen lemon over it.",
  "Char onion and ginger, simmer with beef shank 90 min, season 400ml broth with soy-mirin tare, boil thick noodles 3 min, top with sliced beef, egg, scallions, and finish with smoked chili butter.",
  "Simmer dashi, miso and sesame paste 10 min, add soy tare to taste, cook curly noodles 2 min, top with sweetcorn, butter and scallions, then crack black pepper and a raw egg yolk into the centre.",
  "Fry garlic and chili in sesame oil, add 500ml chicken stock and soy-mirin tare, boil thin noodles 90 sec in it, top with poached egg, spinach and nori, and squeeze charred lime over the bowl.",
  "Simmer pork belly, ginger, star anise 1h, season 400ml broth with dark soy tare, boil hand-pulled noodles 2 min, top with sliced belly, bok choy, egg, then spoon over sizzling Sichuan pepper oil.",
  "Blend roasted tomatoes into chicken broth simmered with kombu 30 min, season with shio tare, boil thin noodles 90 sec, top with jammy egg, basil, scallions, and finish with brown-butter garlic crumbs.",
  "Simmer chicken backs and shiitake 45 min, whisk white miso and tahini tare into 400ml broth, boil wavy noodles 2 min, top with mushrooms, corn and nori, then torch a spoon of miso butter on top.",
  "Make the best ramen ever with rich broth, perfect noodles, amazing toppings and lots of love in every single delicious bite you take tonight.",
];

const BROTH = ["simmer", "boil pork", "steep", "pressure-cook", "char onion", "dashi", "chicken stock", "broth"];
const NOODLES = ["thin noodles", "wavy noodles", "fresh noodles", "straight noodles", "thick noodles", "curly noodles", "hand-pulled noodles"];
const TARE = ["tare"];
const TOPPINGS = ["jammy egg", "chashu", "tofu", "sliced pork", "bamboo", "sliced beef", "sweetcorn", "poached egg", "bok choy", "basil", "mushrooms"];
const TRICKS = ["frozen chili-crisp cube", "torched", "lemon-zest", "grate frozen lemon", "smoked chili butter", "raw egg yolk", "charred lime", "sizzling sichuan", "brown-butter garlic crumbs", "torch a spoon"];
const VAGUE = ["best", "perfect", "amazing", "lots of love", "delicious", "to taste"];

function score(line: string): number {
  const s = line.toLowerCase();
  if (line.length === 0 || line.length > LIMIT) return -Infinity;
  if (line.includes("\n")) return -Infinity;
  let pts = 0;
  // 1. Completeness: all five named parts.
  if (BROTH.some((w) => s.includes(w))) pts += 30;
  if (NOODLES.some((w) => s.includes(w))) pts += 30;
  if (TARE.some((w) => s.includes(w))) pts += 30;
  if (TOPPINGS.some((w) => s.includes(w))) pts += 30;
  // Extra distinct toppings (egg + scallions + nori etc.) read as a
  // fuller bowl, up to a small cap so lists cannot pad the score.
  const toppingHits = ["egg", "scallions", "nori", "corn", "chashu", "tofu", "bok choy", "bamboo", "mushrooms"]
    .filter((w) => s.includes(w)).length;
  pts += Math.min(toppingHits, 3) * 3;
  if (TRICKS.some((w) => s.includes(w))) pts += 30;
  // 2. Cookable tonight: explicit times and quantities.
  const times = s.match(/\b\d+\s*(min|sec|seconds|h)\b/g) ?? [];
  pts += Math.min(times.length, 2) * 12;
  if (/\b\d+ml\b/.test(s)) pts += 10;
  if (/\b\d+\s*tbsp\b/.test(s)) pts += 10;
  if (s.includes("45 min") || s.includes("40 min") || s.includes("30 min")) pts += 6; // tonight-feasible
  if (s.includes("2h") || s.includes("90 min")) pts -= 6; // slow for tonight
  // 3. Memorable trick: rarer, more specific tricks score higher.
  if (s.includes("frozen chili-crisp cube")) pts += 18;
  if (s.includes("grate frozen lemon")) pts += 12;
  if (s.includes("brown-butter garlic crumbs")) pts += 12;
  if (s.includes("torched") || s.includes("torch")) pts += 8;
  // 4. Single sentence: exactly one full stop, at the end.
  const stops = (line.match(/\./g) ?? []).length;
  pts += stops === 1 && line.endsWith(".") ? 15 : -40;
  // 5. Penalise vague slogans and padding.
  for (const w of VAGUE) if (s.includes(w)) pts -= 15;
  // A short line can beat a long one: tiny brevity bonus only.
  pts += (LIMIT - line.length) / 100;
  return pts;
}

let winner = "";
let best = -Infinity;
for (const line of CANDIDATES) {
  const pts = score(line);
  console.log(`${pts === -Infinity ? "invalid" : pts.toFixed(2)}  ${line.length} chars  ${line}`);
  if (pts > best) {
    best = pts;
    winner = line;
  }
}

if (!winner || winner.length > LIMIT) throw new Error("no valid candidate");
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, winner, "utf8");
console.log(`\nWinner (${winner.length}/${LIMIT} chars): ${winner}`);
