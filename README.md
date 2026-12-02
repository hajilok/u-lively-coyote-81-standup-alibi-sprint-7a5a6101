[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/hajilok/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/hajilok/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?ref=41fw6r6c)

# Fixed Today — The Plumber Said What Nobody Says in Standup

One program, one sentence: the funniest excuse for missing the morning standup,
chosen by a two-order pairwise judge simulation over 21 fresh candidates
against the previous entry, then tightened in a rewrite round.

## Entry

> I missed standup because the plumber came at 9:01, saw the leak, and said what nobody says in standup: 'I can fix this today.'

126 characters, one sentence, no trailing newline.

## Run

```sh
node main.ts   # writes /output/entry.txt (Node 22, stdlib only)
```

## How it was picked

- 21 candidates across three angles (operational escalation, visual
  micro-scene, lived-in specificity + irony), all one sentence, 1–180 chars.
- Judge-simulator in both slot orders against the previous parrot entry,
  scored `0.5 + 0.1 * margin` strictly in the `RULES.txt` criteria order:
  margins 4 and 3, mean game score 0.85.
- Rewrite round tightened the champion from 131 to 126 characters; QA caught
  and fixed the sentence checker for a period inside closing quotes.

## License

MIT — see [LICENSE](LICENSE).
