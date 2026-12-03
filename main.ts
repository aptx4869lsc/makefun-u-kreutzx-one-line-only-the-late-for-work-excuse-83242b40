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

function pickLine(prompt: string): string {
  const candidates: string[] = [
    "Your boss's 'flexible hours' policy is just a leash with a corporate logo on it — you're late because you're measuring how far it stretches.",
    "Traffic wasn't bad this morning; you just left at the same time as the garbage truck and called it a commute.",
    "You didn't oversleep — you just negotiated a better rate for your alarm clock and lost.",
    "The train was late, but you were on time for the train; the train just wasn't on time for you.",
    "You're not late — the meeting started when you walked in, and everyone else is just early.",
    "Your 'five more minutes' is the same five minutes your alarm clock has been offering you since March.",
    "You didn't miss the bus — you just let it go because the next one has better seats.",
    "The traffic light was broken, but you decided to treat it as a suggestion.",
    "You're not late — you're just early for tomorrow's meeting.",
    "Your excuse is that you were stuck behind a truck, but you were actually stuck behind your own reflection in the truck's mirror."
  ];
  const text = prompt.trim();
  if (!text) return candidates[0];
  const idx = [...text].reduce((a, c) => a + c.charCodeAt(0), 0);
  return candidates[idx % candidates.length];
}

function main(): void {
  const prompt = readPrompt();
  const line = pickLine(prompt);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "excuse.txt"), line + "\n");
  writeFileSync(join(outputDir, "excuse.json"), JSON.stringify({ line }) + "\n");
}

main();
// revised in build pass 2: tightened output
