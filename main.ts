import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const plan = `Save oversalted vegetable soup (guests in 20 minutes, no waste)

1. Remove from heat. Ladle out, reserving 1/3 of the broth (2-3 cups); freeze for another meal, diluted.
2. Replace with equal quantity unsalted water or unsalted stock. Stir thoroughly and taste. (2 minutes)
3. Add 2 finely diced potatoes plus 1/2 cup rice or small pasta. Simmer 10-12 minutes until completely tender.
4. Minute 15: stir in 1-2 tsp lemon juice or vinegar and 1/2 tsp sugar. Taste; repeat if needed.
5. Still salty? Swap 1 cup broth for 1 cup water. Serve over unsalted rice or bread; add no salt, cheese, or stock cubes.

Why: dilution plus extra unsalted food lowers salt per spoonful; acid balances flavour.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputPath = outputDir
  ? join(outputDir, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, plan, "utf8");
console.log(`Wrote ${outputPath}`);
