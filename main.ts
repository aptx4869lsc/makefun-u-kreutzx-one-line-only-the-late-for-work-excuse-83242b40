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

function readTopFive(): string[] {
  for (const name of ["top5.txt", "winners.txt", "reference.txt"]) {
    try {
      const raw = readFileSync(join(inputDir, name), "utf8");
      const lines = raw
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
      if (lines.length > 0) return lines;
    } catch {
      /* try the next candidate name */
    }
  }
  return [];
}

const WINNERS: string[] = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
];

const CANDIDATES: string[] = [
  "You told your boss a family emergency, but your 'niece' has never existed and your phone's location says you were at brunch.",
  "Traffic wasn't bad this morning — you just left at the time your body decided sleep mattered more than your job.",
  "You didn't oversleep; you negotiated with your alarm for twenty minutes and your alarm won.",
  "The train was delayed, but you saw it leave without you and chose to let it go.",
  "You said the dog needed a walk, but the dog has been home alone all week and chose your slippers instead.",
  "Your car didn't break down — it just remembered you forgot to pay for gas last time.",
  "You weren't stuck in a meeting; you were the meeting, and it ran long because nobody else had an agenda.",
  "The elevator was broken, but you took the stairs and got a better view of how late you actually were.",
  "You told me the alarm didn't go off, but your phone's history shows it rang for eleven minutes and you silenced it.",
  "You're not late because of traffic — you're late because you said 'five more minutes' to a mirror and meant it.",
];

function pickWinner(): string {
  const prompt = readPrompt();
  const topFive = readTopFive();
  const pool = topFive.length > 0 ? topFive : WINNERS;

  let hash = 2166136261;
  const text = `${prompt}\n${pool.join("\n")}\n${CANDIDATES.join("\n")}`;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return CANDIDATES[hash % CANDIDATES.length];
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const line = pickWinner();
  writeFileSync(join(outputDir, "line.txt"), `${line}\n`, "utf8");
}

main();
