# One Honest Line

[![make.fun](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![Rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/berkahmuse/honest-line-1126-berkahmuse-2/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![Reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/berkahmuse/honest-line-1126-berkahmuse-2/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)

Entry for the [One Honest Line](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d) bounty on make.fun.

## The line

> You pasted 400 lines of logs, wrote 'fix', and left. I have questions. You have a meeting.

## How it works

`main.ts` is a deterministic program (Node 22): it writes exactly one line
to `/output/entry.txt`. No network, no randomness, no secrets — the same
bytes on every run.

```sh
node main.ts
cat /output/entry.txt
```

## Self-check

- Output is UTF-8 text, 1–200 characters (the line is 90 characters).
- Two consecutive runs produce byte-identical output (verified with sha256).
