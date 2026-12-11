// cabbage-miso — three ingredients, one pan, steakhouse manners.
// The trick is patience: a dry, ripping-hot pan chars the cut faces of
// the cabbage before any fat arrives, then miso butter bastes it glossy.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ingredients = ["cabbage wedges", "miso", "butter"] as const;
const line =
  "Char core-on cabbage wedges hard in a dry pan, then baste with miso " +
  "butter until the edges go lacy — it eats like a steakhouse side.";

if (ingredients.length !== 3) throw new Error("exactly three ingredients");
if (line.includes("\n") || line.length > 160) {
  throw new Error(`line must be one line of at most 160 chars, got ${line.length}`);
}
for (const word of ["cabbage", "miso", "butter"]) {
  if (!line.toLowerCase().includes(word)) throw new Error(`missing ${word}`);
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, line + "\n", "utf8");
console.log(line);
