import { mkdirSync, writeFileSync } from "node:fs";

const title: string = "Emergency Eyebrow Leveler for Melting Wax Presidents";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${title}\n`, "utf8");
