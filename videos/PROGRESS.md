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
Once it is voiced, it has a `captions.srt` there too.

## REG videos to voice

95 of the 100 REG videos have never been voiced. All 100 scripts are written and checked, units 9, 13, and 14 included. The other five (3.9, 6.2, 10.1, 11.2, and 11.3) are voiced, and their words have not changed since.

| To voice | Videos | Which | Credits, about |
|---|---:|---|---:|
| Ready | 90 | 0.1, 1.1 to 1.6, 2.1 to 2.7, 2.9, 3.1 to 3.8, 3.10, 4.1 to 4.5, 5.1, 5.2, 5.4 to 5.6, 6.1, 6.3, 6.5 to 6.8, 7.1 to 7.4, 8.1 to 8.4, 8.6 to 8.9, 9.1 to 9.9, 10.2 to 10.6, 11.1, 11.5 to 11.8, 12.1 to 12.7, 13.1 to 13.8, 14.1 to 14.4 | 138,000 |
| Check a fact first | 5 | 2.8, 5.3, 6.4, 8.5, 11.4 | 7,600 |

The credits are at the rate charged so far, about 0.22 a character. Before each video, `narrate.py` checks that the account has enough at the listed rate, about twice as much, so leave some room. A word changed later is paid for twice, so settle these five first:

- **2.8:** what it says about the *Ultramares* case, which has not been checked against the court's opinion.
- **5.3:** the $31 million and the quotes in its real case, which have not been checked against the original documents.
- **6.4 and 8.5:** both say that the wash sale rule leaves out digital assets. A bill in Congress (H.R. 10357) would change that.
- **11.4:** whether the 1% floor on a corporation's gifts lowers the 10% limit too. The final instructions for the 2026 Form 1120 should say.

This voices the 90 that are ready, in order, and stops at the first one that there are not enough credits for. Run it again to go on from there:

```bash
for video in videos/reg/{0..14}-*/; do
  case $video in */2-8-*|*/5-3-*|*/6-4-*|*/8-5-*|*/11-4-*) continue;; esac
  [ -f $video/captions.srt ] || .venv/bin/python videos/narrate.py $video || break
done
```

3.9 changed only on screen, so it needs no voice, but it has to be built and rendered again. Take a video out of the table once it is voiced and rendered, and this section once the table is empty.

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

## What still needs the voice

A video that has been voiced has a `captions.srt` in its folder. All of FAR is voiced. These are written and have no voice yet. The credits are an estimate, at the rate charged so far, about 0.22 a character:

| Section | To voice | Videos | Credits |
|---|---:|---|---:|
| AUD | 34 | 9.1, 9.2, 9.3, 9.5<br/>10.1, 10.3 to 10.7<br/>12.1 to 12.7<br/>13.2 to 13.6<br/>14.1 to 14.4<br/>15.1 to 15.8 | 51,000 |
| REG | 95 | All but 3.9, 6.2, 10.1, 11.2, and 11.3 | 145,000 |
| BAR | 17 | 0.1<br/>1.1 to 1.3<br/>2.1 to 2.5<br/>3.1, 3.3 to 3.5<br/>5.1 to 5.4 | 27,000 |

ISC and TCP have five scripts each, all voiced. Every script written from now on needs the voice too.

**Voice again.** The words of one scene changed in each of these after it was voiced, so its voice and its `captions.srt` still have the old ones:

- [ ] AUD 5.2, scene `stand`: which accounts need substantive procedures. The old words state a rule that has changed.
- [ ] AUD 7.2, scene `risk`: why the auditor worries about bills that are left out.

Together they take about 240 credits on a computer that has the saved audio of the other scenes (`~/.cache/cpabear-videos/voiced`). Without it, `narrate.py` voices both videos from the start, about 3,100 credits.

Before you start:

- **Voice only scripts that have been checked,** since a changed word is paid for twice. All of AUD's are. REG's units 9, 13, and 14 and BAR's units 0 to 5 are not yet.
- **Have about twice the estimate in the account.** `narrate.py` goes by the model's listed rate, 0.5 a character, and stops before it voices anything if a video might not fit.
- [README.md](README.md) has the commands. Take a video off this list once it is voiced and somebody has listened to it.

## Who has what

Several sessions may work on this at once, so each keeps to its own folders:

- **REG and BAR,** with the voice, the renders, and everything the videos share (`kit/`, `build.mjs`, `narrate.py`, `README.md`): the first session.
- **ISC** and **TCP:** a session each, on branches of their own. They write and check scripts and build drafts. They do not voice or render, and they leave the shared files alone: when something in the kit stands in the way, they say so, and the first session changes it.

## ISC videos to voice

All 78 ISC scripts are written and checked. These 73 have never been voiced. The other five (2.2, 5.2, 9.3, 9.4, and 11.8) are, and their words have not changed since.

Voicing all 73 takes about 107,000 credits at the rate charged so far. Before each video, `narrate.py` checks that the account has about twice what that video will take. A script that changes after it is voiced costs credits again, so make any cuts first.

This voices them in the order of the table, skips any that have a `captions.srt` already, and stops at the first one that there are not enough credits for. To go on later, run it again:

```bash
for video in $(grep -oE '^\| isc/[a-z0-9-]+' videos/PROGRESS.md | cut -c3-); do [ -f videos/$video/captions.srt ] || .venv/bin/python videos/narrate.py videos/$video || break; done
```

Take a video's row out once it is voiced, listened to, and rendered, and this section once the table is empty. Words to listen for: EDI in 1.5, COVID and the customer numbers in 1.6, the queries' letters in 5.5, and APT and STRIDE in 8.5.

| Video | Credits, about |
|---|---:|
| isc/0-1-how-the-isc-exam-works-and-how-to-use-this-series | 1,600 |
| isc/1-1-journal-entry-six-layers | 1,400 |
| isc/1-2-iaas-paas-saas-line | 1,300 |
| isc/1-3-cloud-deployment-and-governance | 1,400 |
| isc/1-4-wrong-price-five-modules | 1,400 |
| isc/1-5-edi-and-blockchain | 1,400 |
| isc/1-6-edit-checks-and-run-to-run-totals | 1,500 |
| isc/2-1-rto-rpo-mtd | 1,500 |
| isc/2-3-mirror-is-not-a-backup | 1,500 |
| isc/2-4-what-99-9-percent-allows | 1,500 |
| isc/2-5-simulation-backup-schedules | 1,600 |
| isc/3-1-four-tests-four-bugs | 1,500 |
| isc/3-2-deployment-with-no-ticket | 1,500 |
| isc/3-3-switching-systems | 1,500 |
| isc/3-4-cicd-pipeline-gates | 1,300 |
| isc/3-5-setting-that-switched-off-a-control | 1,400 |
| isc/4-1-star-schema-and-warehouses | 1,600 |
| isc/4-2-keys-and-the-orphan-invoice | 1,500 |
| isc/4-3-normalization-three-tables | 1,400 |
| isc/4-4-data-dictionary-against-the-rows | 1,400 |
| isc/5-1-query-in-the-order-it-runs | 1,500 |
| isc/5-3-is-the-query-right | 1,500 |
| isc/5-4-two-sales-systems-one-list | 1,600 |
| isc/5-5-simulation-pick-the-query | 1,700 |
| isc/6-1-one-invoice-drawn-three-ways | 1,600 |
| isc/6-2-bottleneck-and-cycle-time | 1,500 |
| isc/6-3-process-on-paper-and-in-the-room | 1,600 |
| isc/6-4-robot-setting-or-outsource | 1,600 |
| isc/7-1-who-hipaa-covers | 1,600 |
| isc/7-2-gdpr-on-a-sign-up-form | 1,500 |
| isc/7-3-pci-dss-follow-the-card | 1,600 |
| isc/7-4-nist-csf-profiles | 1,600 |
| isc/7-5-sp-800-53-and-cis-controls | 1,500 |
| isc/7-6-cobit-2019-goals-cascade | 1,500 |
| isc/8-1-email-from-the-cfo | 1,300 |
| isc/8-2-four-kinds-of-malware | 1,500 |
| isc/8-3-attack-techniques-and-trust | 1,600 |
| isc/8-4-stages-of-an-attack-target | 1,600 |
| isc/8-5-threat-agents-and-doors | 1,600 |
| isc/9-1-request-meets-the-firewall | 1,500 |
| isc/9-2-flat-or-segmented-network | 1,300 |
| isc/9-5-prevent-detect-correct | 1,400 |
| isc/9-6-passwords-factors-and-keys | 1,400 |
| isc/9-7-dac-rbac-mac | 1,300 |
| isc/9-8-acceptable-use-and-your-phone | 1,300 |
| isc/9-9-awareness-training-95-percent | 1,200 |
| isc/9-10-write-one-finding | 1,400 |
| isc/10-1-two-keys-seal-or-sign | 1,500 |
| isc/10-2-one-card-number-five-disguises | 1,400 |
| isc/10-3-what-dlp-can-see | 1,300 |
| isc/10-4-record-from-sign-up-to-shredder | 1,500 |
| isc/10-5-delete-my-data | 1,300 |
| isc/10-6-what-a-breach-costs | 1,400 |
| isc/10-7-one-breach-three-clocks | 1,500 |
| isc/10-8-night-the-plan-was-tested | 1,500 |
| isc/10-9-simulation-response-plan | 1,600 |
| isc/11-1-four-readers-four-soc-reports | 1,400 |
| isc/11-2-trust-services-criteria-tree | 1,400 |
| isc/11-3-vendor-or-subservice-organization | 1,400 |
| isc/11-4-controls-left-for-the-customer | 1,400 |
| isc/11-5-can-this-firm-take-the-soc-job | 1,400 |
| isc/11-6-after-the-soc-period-ends | 1,400 |
| isc/11-7-system-boundaries | 1,300 |
| isc/11-9-where-a-complaint-goes | 1,300 |
| isc/12-1-bad-design-or-bad-day | 1,500 |
| isc/12-2-one-failure-in-25 | 1,500 |
| isc/12-3-bank-file-and-restore-test | 1,600 |
| isc/12-4-twenty-five-leavers | 1,400 |
| isc/12-5-deleted-but-on-the-backup | 1,400 |
| isc/12-6-write-the-test-result | 1,400 |
| isc/12-7-which-soc-2-opinion | 1,400 |
| isc/12-8-soc-1-beside-soc-2 | 1,500 |
| isc/12-9-simulation-draft-soc-2-report | 1,600 |

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.
