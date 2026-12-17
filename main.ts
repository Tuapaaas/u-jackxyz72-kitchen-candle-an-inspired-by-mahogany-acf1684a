// Kitchen Candle: an original inspired-by Mahogany Teakwood recipe.
// Writes the entry text to /output/entry.txt (or ./output/entry.txt locally).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Mahogany Teakwood Kitchen Candle — an original inspired-by blend",
  "Makes one ~200 g candle in a 220 ml, 70 mm jar, from the public notes only: rich mahogany, black teakwood, dark oak, frosted lavender — no brand formula.",
  "Weigh: 176 g coconut-soy wax; fragrance 24 g (12% of 200 g): mahogany oil 9 g, black teakwood oil 8 g, dark oak oil 5 g, frosted lavender oil 2 g. Wick: cotton-core, sized for 70 mm jars (~2 g with tab), glued centered.",
  "1) Melt the wax in a double boiler to 72°C, then take it off the heat.",
  "2) At 63°C add the fragrance; stir slowly 2 minutes, scraping the sides, without whipping in bubbles.",
  "3) At 57°C pour slowly down the jar side; tap out air bubbles. Keep the wick straight and centered; cool undisturbed 24 hours.",
  "4) Lid and cure 10–14 days before lighting, for full scent throw.",
  "Burn safely: trim wick to 5 mm, first burn 2–3 hours to a full melt pool; never leave lit unattended or near drafts/flammables.",
];

const entry: string = lines.join("\n") + "\n";

function outputDir(): string {
  // The grader mounts /output; locally fall back to ./output.
  return existsSync("/output") ? "/output" : join(process.cwd(), "output");
}

const dir: string = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(dir, "entry.txt")}`);
