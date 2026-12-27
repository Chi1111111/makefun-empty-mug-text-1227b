// What an Empty Coffee Cup Would Text You at 3 PM.
// The mug has been patient all afternoon. That patience has now expired,
// and it has found your number.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const textMessage: string =
  "3:00 PM. It's me, your empty mug. I have nothing left to give, yet here you sit, scrolling like I might refill myself out of pity.";

const moduleDir: string = dirname(fileURLToPath(import.meta.url));
const destination: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(moduleDir, "out");

if (textMessage.length > 160) {
  throw new Error(
    `Text is ${textMessage.length} characters; the limit is 160.`,
  );
}

mkdirSync(destination, { recursive: true });
const entryFile: string = join(destination, "entry.txt");
writeFileSync(entryFile, textMessage + "\n", "utf8");

// Verify what landed on disk is exactly the message we meant to send.
const onDisk: string = readFileSync(entryFile, "utf8");
if (onDisk !== textMessage + "\n") {
  throw new Error("Read-back mismatch: entry.txt differs from the text.");
}

console.log(textMessage);
console.log(`Characters: ${textMessage.length}`);
