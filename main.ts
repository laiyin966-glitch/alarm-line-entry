import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Five more minutes, I swear — yesterday-me set you, and yesterday-me was an optimist who owes me sleep.");
