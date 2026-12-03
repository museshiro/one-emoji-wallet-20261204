import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One emoji for your wallet today: a bleeding wallet.
// The file must hold exactly this one emoji, with no trailing newline.
const OUT_PATH = "/output/entry.txt";
const entry = "🩸";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, entry, "utf8");

// Read back to prove the file holds exactly the one emoji.
if (readFileSync(OUT_PATH, "utf8") !== entry) {
  throw new Error("entry.txt does not hold exactly the chosen emoji");
}
