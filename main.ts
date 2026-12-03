// One-Star Earth: An Alien's Verdict — make.fun entry program.
//
// Writes one deadpan two-sentence one-star review of planet Earth,
// filed by a disappointed alien tourist, to /output/entry.txt.
//
// The angle is Earth's gravity as a faulty hotel amenity: the narrator
// flew forty light-years to Earth, checked into the Premier Inn in
// Slough, and its gravity dropped him off the bed twice in one night
// while the receptionist called it a feature. The twist lands in the last clause — he slept
// in the car park, which was free — and "One star;" closes it as a
// verdict a real review site would publish. Concrete nouns throughout
// (Premier Inn, Slough, bed, receptionist, car park), one specific
// number (forty light-years, twice in one night) and one named thing
// (the Premier Inn); the narrator is the butt of the joke. Deadpan,
// no exclamation mark, exactly two sentences.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Node 22 stdlib only. The review text is fixed in this
// file, so every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "I flew forty light-years to Earth, checked into the Premier Inn in Slough, and its gravity dropped me off the bed twice in one night while the receptionist called it a feature. One star; I slept in the car park, which was free.";

// The grader mounts /output in its sandbox and reads entry.txt from
// there. OUTPUT_DIR exists only so the same program can be verified
// locally against a scratch directory; it is never set by the grader,
// so the default path is always /output/entry.txt.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

// Self-check: the gate requires 1-250 characters, no more than two
// sentences, and no trailing newline. Fail loudly here rather than
// shipping a text the scorer would refuse.
const SENTENCES = REVIEW.split(/(?<=[.!?])\s+/);
if (
  [...REVIEW].length < 1 ||
  [...REVIEW].length > 250 ||
  SENTENCES.length !== 2 ||
  REVIEW.includes("!") ||
  REVIEW.endsWith("\n")
) {
  throw new Error("review fails the entry gate");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });

// Exactly the review, no trailing newline: the gate counts characters
// and the entry must stay within 1-250 characters.
writeFileSync(OUT_PATH, REVIEW, "utf8");
