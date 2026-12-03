import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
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

function readTop5(): string[] {
  const raw = readPrompt();
  const lines = raw.split(/\r?\n/);
  const out: string[] = [];
  for (const line of lines) {
    const m = line.match(/^\s*[-*]\s*第\s*(\d)\s*名/);
    if (!m) continue;
    const rest = line.slice(line.indexOf("（") + 1);
    const close = rest.indexOf("）");
    const quote = (close >= 0 ? rest.slice(0, close) : rest).trim();
    if (quote) out.push(quote);
  }
  return out;
}

function pickBest(cands: string[], top5: string[]): string {
  const score = (s: string): number => {
    let n = 0;
    if (/\byou\b/i.test(s)) n += 2;
    if (/\b(grandma|grandmother|boss|traffic|bosses?|client)\b/i.test(s)) n += 2;
    const nums = s.match(/\d+/g);
    if (nums && nums.length >= 2) n += 2;
    if (/\b(alibi|vote|pretend|vow|confidence)\b/i.test(s)) n += 2;
    if (s.length >= 110) n += 1;
    return n;
  };
  let best = cands[0];
  let bestScore = -1;
  for (const c of cands) {
    const s = score(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  void top5;
  return best;
}

const CANDIDATES: string[] = [
  "You told HR the train was delayed, but your Oyster card tapped out at 8:04 and your laptop logged in at 8:31 — the delay was you, commuting from your couch.",
  "Your 9:00 meeting starts in ten minutes and you're 'stuck in traffic' — the traffic is the extra forty minutes you spent choosing which shirt says 'I care'.",
  "You said the bus came late, but the 7:42 arrived on time and you watched it pass from the bus stop's camera — the bus was punctual, you were the delay.",
  "Your excuse is that your alarm didn't go off, but your phone's screen lit at 6:58 and you snoozed it nine times — the alarm worked, you just voted against it nine times.",
  "You told your boss the client moved the call, but the client's calendar still shows 9:00 and your out-of-office says 8:15 — the only thing that moved was your credibility.",
  "You're late because your dog ate your keys, but your front-door camera caught you leaving without them at 8:12 — the dog is innocent, you just needed a co-author.",
  "You said the elevator was broken, but the stairs are right there and your Fitbit logged zero floors — the elevator was fine, you just didn't want to arrive sweaty.",
  "You told HR your train was cancelled, but the 8:15 departed on time and your ticket is still in your pocket — the train ran, you just ran a different story.",
  "Your excuse is that you couldn't find parking, but the garage's camera shows you circling for twenty minutes — the parking spot existed, you were negotiating with yourself.",
  "You said your kid was sick, but the school's portal shows a healthy attendance and your camera caught you at the café at 8:40 — the kid is fine, you just needed a better alibi."
];

function main(): void {
  const top5 = readTop5();
  const chosen = pickBest(CANDIDATES, top5);
  const payload = JSON.stringify({ line: chosen, candidates: CANDIDATES, top5 }, null, 2);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "line.json"), payload, "utf8");
  writeFileSync(join(outputDir, "line.txt"), chosen, "utf8");
}

if (existsSync(inputDir) || true) {
  main();
}
