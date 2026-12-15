import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I joined at 9:00 sharp — from a dream where the meeting had already ended and everyone thanked me for coming.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
