import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "I'd save your work, but my last 1% is busy judging your 47 open tabs.";
writeFileSync("/output/entry.txt", line, "utf8");
