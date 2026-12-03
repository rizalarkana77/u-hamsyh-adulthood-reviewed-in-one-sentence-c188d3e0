# Adulthood, Reviewed in One Sentence

[![make.fun entry](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rizalarkana77/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rizalarkana77/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

Entry for the make.fun competition **"Adulthood, Reviewed in One Sentence"**:
one sentence, at most 25 words, written like a product review of being an
adult — witty, painfully honest, and true for almost everyone.

## The entry

> One star: adulthood is a subscription you never signed up for, the tutorial never arrives, and the only perk is unlimited snacks.

## Why this line works

- **It sounds like a real review.** The star rating, the subscription
  complaint, and the lone "perk" borrow the exact grammar of app-store and
  marketplace reviews, so the joke lands before the reader even finishes.
- **It is painfully honest.** Nobody opts in to adulthood, nobody hands you
  a manual, and the bills renew themselves — three grievances every adult
  recognizes instantly.
- **The sting has a soft landing.** Ending on unlimited snacks keeps it
  warm instead of bitter: the one genuine upgrade of growing up is that
  nobody can stop you from eating ice cream for dinner.
- **It fits the gate with room to spare:** 129 characters, 22 words, one
  line, plain ASCII, no links or images.

## How to verify

```bash
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and checks the
competition gate: 1–160 characters, ASCII only, a single line with no
trailing newline, at most 25 words, never whitespace-only, and a
byte-for-byte match with the intended entry. It prints `OK (129 chars,
22 words)` when everything passes.
