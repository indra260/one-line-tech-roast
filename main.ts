import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — entry for make.fun competition
// u-hamsyh-one-line-tech-roast-9db19b54
// The program writes a single original roast of technology/AI to
// /output/entry.txt. Gate: 1 to 160 characters, UTF-8, one line.
const LINE =
  "My AI assistant apologised for five paragraphs, then confidently answered a question I never asked.";

// Self-check the competition gate before writing: 1 to 160 characters,
// a single non-blank line of UTF-8 text.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
