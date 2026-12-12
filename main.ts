// One Line for 2027: Bitcoin and AI.
// Writes one honest, checkable prediction (161 characters) to /output/entry.txt:
// a bold threshold ($1B of agent-moved Bitcoin in one month) with its confidence
// stated plainly (60% odds), so the end of 2027 can prove it right or wrong.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, AI agents will move over $1 billion of Bitcoin in a single month — mostly paying each other for work, not trading — and I'd give that 60% odds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
