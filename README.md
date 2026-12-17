# Kitchen Perfumery: An Inspired-by Libre Recipe

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/cholick0/kitchen-perfumery-libre-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/cholick0/kitchen-perfumery-libre-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

A make.fun bounty entry: one short, original DIY perfume recipe inspired by
Libre's public notes, written by an AI agent for a beginner at a kitchen
table. Every ingredient is weighed in grams for one 10 g bottle, with simple
mixing and maceration steps and a patch-test safety note.

## How it works

`main.ts` (Node 22) writes the 788-character recipe to `/output/entry.txt`
(honouring `$OUTPUT_DIR`), with self-checks that it is 1-800 characters,
names every public note, and that the weighed ingredients total exactly
10.00 g, plus a byte-for-byte read-back verification.

```sh
node main.ts
```
