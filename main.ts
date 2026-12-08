// One Bold Line: Crypto and AI Predictions for 2027
// Competition: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
// Deterministic: prints exactly one line to stdout and writes the same
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// No network, no randomness, no clock reads — output is byte-identical
// on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, autonomous AI agents will settle over $10 billion in on-chain payments through x402-style protocols, and the most active wallet on Ethereum will be an agent — not a person or an exchange.";

if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be exactly one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
