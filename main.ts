import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readPrompt(): string {
  for (const name of ["prompt.txt", "input.txt", "task.txt"]) {
    try {
      return readFileSync(join(inputDir, name), "utf8");
    } catch {
      /* try the next candidate name */
    }
  }
  return "";
}

const line =
  "You're late because you stopped for coffee, and the barista spelled your name right — that's how I know you actually ordered it.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "line.txt"), line + "\n");
writeFileSync(join(outputDir, "result.json"), JSON.stringify({ line }, null, 2) + "\n");

const prompt = readPrompt();
if (prompt) writeFileSync(join(outputDir, "prompt.txt"), prompt);
