import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "One percent left, so I'll keep this short: your 47 tabs killed me, and I'm taking the passwords with me.";

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(`wrote ${line.length} chars to ${target}`);
