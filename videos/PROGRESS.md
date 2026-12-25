# Where the series stands

As of December 25, 2026. Update this page when a unit is finished, and take it out once the series is.

| Section | Scripts | Written | Checked |
|---|---:|---|---|
| FAR | 112 | All | All |
| AUD | 98 | All | All |
| REG | 100 | All | Units 0 to 8 and 10 to 12 |
| BAR | 94 | 1.7, 3.2, 11.4, 11.5, 13.7, with units 0 to 5 under way | Those five |
| ISC | 78 | 2.2, 5.2, 9.3, 9.4, 11.8 | Those five |
| TCP | 79 | 1.1, 5.4, 9.3, 12.2, 12.3 | Those five |

A script that is written has a `script.md` in its folder. The folders of the others do not exist yet: `list.json` names them.

## To voice again

The review of December 25, 2026, changed words in 56 FAR videos that had already been voiced. Until each is voiced again, its recording and its `captions.srt` say the old words. Voicing all 56 takes about 12,300 credits at the rate charged so far. `narrate.py` checks each video at the listed rate before it starts, about twice as much, so leave some room.

That is the price of the 80 changed passages alone. It holds on a machine that still has the earlier recordings, in `~/.cache/cpabear-videos/voiced`. Without them, `narrate.py` voices the 56 videos from start to finish, for about 88,000 credits.

This voices the videos in the table, one after another, and stops at the first one that there are not enough credits for:

```bash
for video in $(grep -oE '^\| far/[a-z0-9-]+' videos/PROGRESS.md | cut -c3-); do .venv/bin/python videos/narrate.py videos/$video || break; done
```

Running it again costs nothing for what is already voiced. Take a video's row out once it is voiced and rendered, and this section once the table is empty.

| Video | Passages | Credits, about |
|---|---:|---:|
| far/0-1-how-the-far-exam-works-and-how-to-use-this-series | 1 | 140 |
| far/1-2-adjusting-entries-accruals-and-deferrals | 1 | 230 |
| far/1-3-how-the-financial-statements-connect | 1 | 90 |
| far/1-4-the-conceptual-framework-what-makes-information-useful | 1 | 100 |
| far/1-5-reading-real-statements-apple-and-costco | 1 | 150 |
| far/2-1-the-classified-balance-sheet-current-or-noncurrent | 1 | 280 |
| far/2-4-other-comprehensive-income-and-aoci | 2 | 230 |
| far/2-5-the-statement-of-changes-in-equity | 1 | 220 |
| far/2-7-the-indirect-method | 2 | 430 |
| far/2-8-a-full-statement-from-two-balance-sheets | 1 | 180 |
| far/2-10-the-notes-what-must-be-disclosed-and-checking-them | 1 | 150 |
| far/2-12-find-the-errors-in-a-note | 1 | 180 |
| far/3-3-the-allowance-for-credit-losses-cecl | 1 | 100 |
| far/3-5-factoring-assigning-and-pledging-receivables | 1 | 240 |
| far/3-6-receivables-rollforward-ledger-against-subledger | 2 | 160 |
| far/4-3-dollar-value-lifo | 1 | 280 |
| far/4-6-inventory-rollforward-and-count-differences | 2 | 320 |
| far/5-3-depreciation-methods-compared | 1 | 100 |
| far/6-1-which-method-a-map-of-investments | 1 | 330 |
| far/6-2-trading-and-available-for-sale-debt-securities | 1 | 210 |
| far/6-4-equity-securities-and-the-measurement-alternative | 1 | 190 |
| far/7-2-exit-costs-and-one-time-termination-benefits | 1 | 170 |
| far/7-3-asset-retirement-obligations | 1 | 170 |
| far/7-5-commitments-guarantees-warranties-and-premiums | 1 | 290 |
| far/8-4-the-effective-interest-method | 1 | 70 |
| far/8-6-changing-debt-modification-extinguishment-or-tdr | 1 | 110 |
| far/9-6-partnerships-2-admission-withdrawal-and-liquidation | 3 | 540 |
| far/10-3-step-3-the-transaction-price | 2 | 400 |
| far/10-4-step-4-allocating-the-price | 3 | 530 |
| far/10-6-costs-to-obtain-and-fulfill-a-contract | 2 | 310 |
| far/10-8-returns-warranties-gift-cards-and-licenses | 1 | 150 |
| far/11-3-the-operating-lease-year-by-year | 1 | 190 |
| far/11-4-the-finance-lease-and-the-two-compared | 2 | 260 |
| far/11-5-four-lease-liabilities-worked | 2 | 190 |
| far/11-6-four-lease-questions-after-day-one | 1 | 100 |
| far/12-1-permanent-and-temporary-differences | 1 | 140 |
| far/12-5-uncertain-tax-positions | 1 | 80 |
| far/12-6-from-book-income-to-tax-expense | 1 | 110 |
| far/12-8-a-tax-provision-with-a-new-rate | 2 | 240 |
| far/13-2-correcting-errors | 1 | 80 |
| far/13-3-subsequent-events | 1 | 270 |
| far/13-4-fair-value-markets-approaches-and-the-three-levels | 1 | 200 |
| far/14-3-land-equipment-and-bonds | 1 | 150 |
| far/14-4-noncontrolling-interest | 1 | 150 |
| far/15-4-the-statement-of-activities-and-functional-expenses | 1 | 240 |
| far/15-6-not-for-profit-cash-flows | 1 | 160 |
| far/15-7-measurement-focus-and-basis-of-accounting | 2 | 290 |
| far/15-8-choosing-the-right-fund | 1 | 300 |
| far/16-1-forms-10-k-10-q-and-8-k | 7 | 610 |
| far/16-2-basic-earnings-per-share | 1 | 120 |
| far/16-3-diluted-earnings-per-share | 2 | 300 |
| far/16-4-converting-cash-basis-to-accrual | 1 | 150 |
| far/16-5-cash-basis-and-income-tax-basis-statements | 1 | 70 |
| far/16-6-ratios-1-liquidity-and-activity | 2 | 270 |
| far/16-7-ratios-2-solvency-profitability-and-performance | 3 | 430 |
| far/16-8-budget-variances-and-a-full-ratio-analysis | 1 | 140 |

Another 28 changed only on screen, so they need no voice, but they have to be built and rendered again: 2.2, 2.3, 2.9, 2.11, 4.2, 4.4, 5.5, 6.6, 7.1, 8.2, 8.3, 8.7, 9.1, 10.1, 10.7, 10.9, 11.2, 11.7, 12.2, 12.3, 12.4, 12.7, 13.1, 14.2, 15.1, 15.2, 15.3, and 15.5.

## To voice for the first time

These scripts are written but have never been voiced: they have no `captions.srt` beside them. Voice a script only after somebody else has checked it, since a changed word is paid for twice.

| Section | Checked | Videos | Which | Credits, about |
|---|---|---:|---|---:|
| AUD | Yes | 34 | 9.1 to 9.3, 9.5, 10.1, 10.3 to 10.7, 12.1 to 12.7, 13.2 to 13.6, 14.1 to 14.4, 15.1 to 15.8 | 51,000 |
| REG | Yes | 74 | 0.1, 1.1 to 1.6, 2.1 to 2.9, 3.1 to 3.8, 3.10, 4.1 to 4.5, 5.1 to 5.6, 6.1, 6.3 to 6.8, 7.1 to 7.4, 8.1 to 8.9, 10.2 to 10.6, 11.1, 11.4 to 11.8, 12.1 to 12.7 | 114,000 |
| REG | No | 21 | 9.1 to 9.9, 13.1 to 13.8, 14.1 to 14.4 | 31,000 |
| BAR | No | 17 | 0.1, 1.1 to 1.3, 2.1 to 2.5, 3.1, 3.3 to 3.5, 5.1 to 5.4 | 27,000 |

This voices the checked ones that have no captions yet, and stops at the first one that there are not enough credits for. Run it again to go on from there:

```bash
for video in videos/aud/*/ videos/reg/{0..8}-*/ videos/reg/{10..12}-*/; do [ -f $video/captions.srt ] || .venv/bin/python videos/narrate.py $video || break; done
```

## Who has what

Several sessions may work on this at once, so each keeps to its own folders:

- **REG and BAR,** with the voice, the renders, and everything the videos share (`kit/`, `build.mjs`, `narrate.py`, `README.md`): the first session.
- **ISC** and **TCP:** a session each, on branches of their own. They write and check scripts and build drafts. They do not voice or render, and they leave the shared files alone: when something in the kit stands in the way, they say so, and the first session changes it.

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.
