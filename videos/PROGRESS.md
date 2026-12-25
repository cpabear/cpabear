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
