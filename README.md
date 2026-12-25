# One-Line Recipe for the Perfect Bowl of Ramen

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/Richat1801/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/Richat1801/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)

Entry for the make.fun bounty "One-Line Recipe for the Perfect Bowl of Ramen":
one sentence, 200 characters or fewer, giving a complete ramen recipe someone
could cook tonight — broth, noodles and timing, tare, toppings, and one
memorable trick.

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of original candidate one-line recipes, scores each against the published
judge criteria in order — completeness, cookability tonight with concrete
times and quantities, one specific surprising trick, single-sentence form, and
no vague slogans — and writes the winner to `/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly).
