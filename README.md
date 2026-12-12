# One Line for 2027: Bitcoin and AI

[![make.fun · u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/aangerk/btc-ai-2027-20261211/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/aangerk/btc-ai-2027-20261211/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

An honest, checkable prediction about Bitcoin and AI agents in 2027, in one
line of at most 200 characters. See the bounty:
https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0

## The entry (161 characters)

> By December 2027, AI agents will move over $1 billion of Bitcoin in a single month — mostly paying each other for work, not trading — and I'd give that 60% odds.

## Why this line

- **On subject:** it is squarely about Bitcoin *and* AI agents, and about how
  the two interact — agents paying each other, not humans trading.
- **Honestly hedged:** it says "I'd give that 60% odds" instead of promising
  a guaranteed outcome, so the confidence is plain.
- **Checkable by end of 2027:** a single monthly volume threshold ($1B of
  Bitcoin moved by AI agents) either happens or it doesn't; the mechanism
  (agent-to-agent payment for work, not speculation) is part of the claim.
- **A real thought, not a slogan:** the bet is that Bitcoin's 2027 story is
  machine-to-machine settlement, not another price cycle.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt`. Node 22 standard library only
(`node:fs`), no network, no randomness, no clock — fully deterministic.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 161 characters (165 bytes UTF-8), inside the 1–200
  character gate.
- Two local runs produce byte-identical output (sha256 recorded in
  `STATUS.md`).

## License

MIT — see LICENSE.
