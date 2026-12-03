# Issue triage (2026-12-03)

Rank: by user impact, then risk of leaving it, then size. Size: S, M or L. "Fixed" means a commit on this branch.

| Rank | Issue | Size | Reason |
|---|---|---|---|
| 1 | #41 No character card on some turns | M | Players cannot act. Not reproduced. Skipped: needs a repro first. First step: `useHand` error text and logging in `hand_read`. |
| 2 | #42 Shove does not move or prone | S | A core action looks broken. Fixed: no room to push gives prone, the outcome goes to the feed. The player's push-or-prone pick is not built (see Questions). |
| 3 | #37 HP spoils the roll; no target highlight | M | Hurts every fight. Skipped: web only, needs a shared "rolling" signal and a browser check. |
| 4 | #19 Area attack draws in a bystander with no question | S | Unwanted fights. Fixed: one question for the whole area. |
| 5 | #7 Roll window stuck on "Wait for the DM" | M | Blocks a roll. Skipped: needs a real browser to confirm. |
| 6 | #26 Old cells.json can overlay a newer scene | M | Wrong positions after a restore. Skipped: needs a stamp format (see Questions). |
| 7 | #18 Hit chance 5% low with a +1 weapon | S | Wrong information. Fixed. |
| 8 | #38 Attack and damage animation | L | Feature. Needs new roll fields and canvas work. |
| 9 | #40 Death-save prompt for a downed character | M | Low priority by the issue. Web only. |
| 10 | #39 XP and level progress in the UI | M | Feature. Data exists. |
| 11 | #6 audit repair: recompute totals | S | Looks already done: `audit.fix` calls `sheet.retotal`. Skipped: the owner should check and close. |
| 12 | #30 Same perk twice toggles together | S | Rare. Web grouping. |
| 13 | #31 Tests for gear and equip CLI | M | Tests only. |
| 14 | #8 Test pc_say logging; run web lint | S | Tests only. Web lint now passes in `scripts/check`. |
| 15 | #32, #13 Test flakes | M | Cannot reproduce. Skipped: needs repeated runs. All suites passed here. |
| 16 | #24, #23, #22 Refactors (confirm flow, `is_foe`, bystander as unit) | M | No user impact now. #22 changes the data model. |
| 17 | #33 Typed Item layer | L | Large refactor. The design is decided in the issue. |
| 18 | #21 Custom factions | M | Needs a DM verb: design call. |
| 19 | #25 Down pose sprite | M | Art. |
| 20 | #16 BG3 licence check | S | Human task: read Larian's terms. Not code. |
| 21 | #10 Match perks to BG3 | L | Needs #16 and a pak reader. |
| 22 | #3 Home server | L | On hold until the hardware exists. |
| 23 | #2, #1 BG3 races, first perk list | L | P4. #1 may be done (`stage/data/perks.json` exists). |

## Questions for the owner

- #42: should a won Shove let the player pick push or prone (UI choice)? Now: push if there is room, else prone.
- #26: stamp `cells.json` with the log `seq` or with a byte offset? Which log line counts as a match?
- #41: can you reproduce it, and what is in the server log for that turn?
- #21: what verb should the DM use for a faction pair?

## Not checked

- #41, #7, #37: no real browser run.
- #19: only the hand path (`hand.act`) asks. I did not check other callers of `use_zone`.
