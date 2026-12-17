import { mkdirSync, writeFileSync } from "node:fs";

const entry = "It's just one more dependency; the other 412 are only here to hold its coat and witness the install.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
