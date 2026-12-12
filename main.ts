import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Yelp-style review from a single packet of instant noodles rating
// its owner's 2am life choices: first person from inside the packet,
// star rating up front, one clean payoff at the end.
const REVIEW =
  "1 star: I'm his third packet since Tuesday, made at 2:14am in the unwashed mug over an essay due at nine; my three minutes are the only deadline he's met all week.";

// The gate accepts UTF-8 text of 1 to 199 characters, not only white
// space, and the brief asks for one line. Fail loudly rather than
// write an entry the judge would reject.
function validateReview(review: string): void {
  if (review.trim().length === 0) throw new Error("review must not be empty");
  if (review.length > 199) throw new Error(`review is ${review.length} characters, over the 199 cap`);
  if (/[\r\n]/.test(review)) throw new Error("review must be a single line");
  // The brief's first two criteria: a star rating folded into the voice,
  // spoken first-person by the packet itself. Guard both so a future
  // edit cannot quietly drift into a human narrator's complaint.
  if (!/^[1-5] stars?:/.test(review)) throw new Error("review must open with its star rating");
  if (!/\b(I'm|my)\b/.test(review)) throw new Error("review must speak as the packet, first person");
}

function resolveOutputPath(): string {
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function writeEntry(): void {
  validateReview(REVIEW);
  const outputPath = resolveOutputPath();
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, REVIEW + "\n", "utf8");
  // chmod only the file we wrote, never /output itself (a root-owned mount).
  chmodSync(outputPath, 0o644);
}

writeEntry();
