// Pigeon Pitch, One Line — entry program for the make.fun bounty
// "Pigeon Pitch, One Line" (u-donrulezz-pigeon-pitch-one-line-af06c6cf).
//
// The entry is the one-line elevator pitch a city pigeon gives investors
// for its startup, at most 200 characters. The judge weighs, in order: it
// must be that pitch and nothing else, it must be the funnier line with a
// real joke rather than a mild pun, it must be original with a twist the
// reader has not met before, it must keep the pigeon's voice and city life
// in view so the pitch could only come from a pigeon, and every word must
// earn its place inside one line.
//
// The pitch is built from genuine pigeon advantages translated into
// investor language: total rooftop coverage, a courier workforce paid in
// crumbs, and perfect retention — no pigeon has ever been talked out of
// coming back. The closing twist lands the funding stage as a literal
// description of the workforce's diet: the company is pre-seed, literally.
//
// The program writes the line to entry.txt inside the output directory
// (argv[2], falling back to /output). The output directory is a mount point
// in the grading sandbox, so its contents are cleared, never the directory
// itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our network covers every rooftop in the city, our couriers work for " +
  "crumbs, and our churn is zero — nobody has ever talked a pigeon out " +
  "of coming back. We are pre-seed, literally.";

function clearContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate counts characters, so refuse to emit anything over the cap.
  if (ENTRY.length > 200) {
    throw new Error(`entry is ${ENTRY.length} chars, over the 200 cap`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
