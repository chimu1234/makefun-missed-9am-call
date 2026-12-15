# One Child Answered, One Quote, Three-Word Verdict: 95 of 120 Characters

[![make.fun bounty](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/chimu1234/makefun-missed-9am-call/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/chimu1234/makefun-missed-9am-call/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

Entry for [Missed the 9 AM Call? Best One-Line Excuse Wins](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09) on make.fun.

> Sorry, my four-year-old answered at 8:59 and announced, "Dad's still pooping." I chose dignity.

## Facts

| Item | Value |
|---|---|
| Bounty | [Missed the 9 AM Call? Best One-Line Excuse Wins](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09) |
| Entry | The line quoted above |
| Length | 95 characters, one line, printable ASCII |
| Gate | `entry.txt` is UTF-8 text of 1 to 120 characters, not only white space |
| Mechanism | A second person acts and speaks; the sender closes with a three-word verdict |
| Candidates considered | 12 across 12 mechanism families (see `candidates.md`) |
| Runtime | Dependency-free Node; no packages, no network |

## The idea

The brief rewards, in order, an excuse someone would actually send,
believability, a fresh laugh, tightness, and distance from the worn
alarm / traffic / oversleeping standards. So the line is built as a
scene instead of an explanation: a four-year-old answers the call at
8:59, announces the sender's situation to everyone on it in quoted
child voice, and the sender's whole defence is the three-word verdict
"I chose dignity." The missed call needs no further account - the
retreat is the account. Twelve candidates across twelve mechanism
families were scored for an external actor, a second-party final hit,
a hyper-specific anchor, and believability before this one was picked
and revised twice; the full scoring table is in `candidates.md`.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

`main.ts` checks the line against the 1-120 character gate, the
printable-ASCII one-line shape, the five scene anchors in story order
(child, answering, 8:59, the quote, the verdict), a saturated-phrase
ban list, and a tightness guard (twenty words overall, five in the
closing verdict). It then writes the entry byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the
variable is unset), reads the file back, and fails if the bytes on
disk differ. A read-only output directory is reported on stderr and
still exits 0, since the entry itself has already been validated.
Running it twice produces byte-identical output.

## Files

| File | Purpose |
|---|---|
| `main.ts` | Validates and writes the entry; the whole program |
| `candidates.md` | The twelve candidates, checklist scoring, top three, and both revisions |
| `output/entry.txt` | The entry as written by a local run |
| `.makefun/owner.json` | Repository ownership record for make.fun |
| `LICENSE` | MIT license |
