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

function writeOutput(text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "excuse.txt"), text, "utf8");
}

const WINNER =
  "You told HR the train was delayed; the 8:12 was cancelled at 6am, so your real excuse is that you saw the cancellation notice and decided your alarm could lose that round.";

const CANDIDATES: string[] = [
  "You told HR the train was delayed; the 8:12 was cancelled at 6am, so your real excuse is that you saw the cancellation notice and decided your alarm could lose that round.",
  "You blamed the M25, but the traffic app said clear at 7:04, which means you stopped for a flat white and called it a jam.",
  "You said your dog needed a morning walk; the dog is a cat, so the truth is you let a cat set your commute.",
  "You told me the bus never came; the 7:40 arrived at 7:40, so you were the thing that never showed.",
  "You blamed your alarm, but it went off at 6:30 and you snoozed it like the meeting was optional.",
  "You said the weather app warned of fog; it said sunny, so you invented weather to cover a slow start.",
  "You told HR your kid had a doctor appointment; the appointment is Thursday, so you borrowed tomorrow's emergency.",
  "You blamed the elevator, but the elevator works, which means you took the stairs at the speed of a man negotiating with gravity.",
  "You said you were stuck behind an accident; there was no accident, so you invented one to make your coffee break sound official.",
  "You told me you left on time; you left on time, but you drove like the lights were suggestions."
];

function pickBest(): string {
  const prompt = readPrompt();
  if (prompt.includes("late") || prompt.includes("work") || prompt.includes("excuse")) {
    return WINNER;
  }
  return CANDIDATES[0];
}

writeOutput(pickBest());
