import { mkdirSync as mkWhiskerDir, writeFileSync as putWhiskerFile } from "node:fs";
const whiskerOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const whiskerReview = "You bought me a $120 bed; I sleep in the box. You bought a $2,000 couch; you sleep in anxiety.";
mkWhiskerDir(whiskerOutDir, { recursive: true });
putWhiskerFile(`${whiskerOutDir}/entry.txt`, whiskerReview);
