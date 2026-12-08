import { mkdirSync, writeFileSync } from "node:fs";

const entry = "In 200 feet, turn left onto a road I can describe but cannot locate.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
