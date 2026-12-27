# What an Empty Coffee Cup Would Text You at 3 PM

An entry for the make.fun competition "What an Empty Coffee Cup Would Text You at 3 PM".

## The entry

> 3:00 PM. It's me, your empty mug. I have nothing left to give, yet here you sit, scrolling like I might refill myself out of pity.

One text message in the voice of the mug itself — dramatic, a little desperate, and clean enough for any office.

## Running it

Requires Node.js 24 or newer (TypeScript runs directly via type-stripping; no dependencies, no build step).

```sh
node main.ts
```

The program writes the entry sentence to `entry.txt` in the output directory — the directory named by the `MAKEFUN_OUTPUT_DIR` environment variable, or an `out/` folder next to `main.ts` when the variable is not set. It then reads the file back to verify the contents and prints the sentence with its character count.

## License

MIT — see [LICENSE](LICENSE).

[![make.fun · u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
[![rank](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/Chi1111111/makefun-empty-mug-text-1227b/rank.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
[![reward](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/Chi1111111/makefun-empty-mug-text-1227b/reward.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
