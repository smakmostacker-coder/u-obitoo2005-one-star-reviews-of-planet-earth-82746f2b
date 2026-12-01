import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-star review of Planet Earth. Single line, one sentence.
const REVIEW =
  "One star. The brochure promised paradise, but the oceans keep rising, the rent keeps rising, and support has been on hold for 4.5 billion years.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outputPath = outputDir.endsWith("entry.txt")
  ? outputDir
  : join(outputDir, "entry.txt");

function validate(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(
      `Review must be 1-159 characters, got ${line.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  if (!line.endsWith(".")) {
    throw new Error("Review must end with a period.");
  }
  // The review is a fixed literal written as one sentence; no further
  // sentence splitting here, since "4.5" itself contains a period.
}

validate(REVIEW);

const dir = outputPath.slice(0, outputPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outputPath, REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${outputPath}`);
