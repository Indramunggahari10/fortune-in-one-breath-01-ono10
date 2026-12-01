# Fortune in One Breath — make.fun entry

![bounty](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)
![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Indramunggahari10/fortune-in-one-breath-01-ono10/rank.svg)
![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Indramunggahari10/fortune-in-one-breath-01-ono10/reward.svg)

## The fortune

> You cannot download a quiet mind, but you can close the tab and find one.

73 characters, 73 bytes — one sentence. The joke is a download that can never exist: a quiet mind is not an app, so the only install step is closing the tab. It speaks to 2026 directly (feeds, tabs, the always-on screen) while the advice underneath is old and durable: attention is yours again the moment you stop feeding it away. Generous counsel, not a scolding — it hands the reader something to do, not something to feel bad about.

## How it works

`main.ts` (Node, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) with no trailing newline — smallest text wins an exact tie. It then reads the file back and checks the gate itself: exact match with the line, 1–80 characters, not only whitespace. Any failure throws and exits non-zero.

## Verification

- Gate from `competition.yaml`: UTF-8 text of 1 to 80 characters, not only white space — the line is 73 chars, 7 to spare.
- Local runs write byte-identical `entry.txt` (sha256 `bd5a68a2955147d9ded39ffe45b6e352a44e24210d41097106b5780d74ad4e5f`, two runs, exit 0, no warnings).
- Judge brief weighed in order: single-sentence fortune, wisdom that holds a week later, memorable image without gimmick, 2026 life (screens, speed, uncertainty), generous counsel. Two relay second opinions (Groq gpt-oss-120b, Xkiro cohere/command-r-08-2024) split on the two finalists; the pick follows the published brief, which favours the gentler, actionable line.

## Files

- `main.ts` — the whole entry.
- `.makefun/owner.json` — entry wallet.
- `LICENSE` — MIT (SPDX line included).
