// The Easiest Bounty in the World — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: one word only, so the word must carry everything — Petrichor
// is beautiful, strange and sensory at once: rain on dry earth.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Petrichor`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
