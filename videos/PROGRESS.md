# Where the series stands

As of December 25, 2026. Update this page when a unit is finished, and take it out once the series is.

| Section | Scripts | Written | Checked | Voiced | Need the voice |
|---|---:|---|---|---:|---:|
| FAR | 112 | All | All | 112 | None |
| AUD | 98 | All | All | 64 | 34 |
| REG | 100 | All | All | 5 | 95 |
| BAR | 94 | All | All | 5 | 89 |
| ISC | 78 | 2.2, 5.2, 9.3, 9.4, 11.8 | Those five | 5 | The other 73, once written |
| TCP | 79 | 1.1, 5.4, 9.3, 12.2, 12.3 | Those five | 5 | The other 74, once written |

A script that is written has a `script.md` in its folder. The folders of the others do not exist yet: `list.json` names them.

## Videos that need the voice

These 218 scripts in AUD, REG, and BAR are written and checked, but the credits for the voice ran out. Until they are voiced, they are rendered silent, with their captions turned on. The credits below are estimates, at what was charged in December 2026: about 1,500 a video, and 335,000 for all of them.

A video that has been voiced has a `captions.srt` beside its `script.md`, and one that has not does not. So this lists every script that still needs the voice, and it stays right when the tables below do not. Run it from the repository's root:

```bash
for d in $(ls -dv videos/{far,aud,reg,bar,isc,tcp}/*/); do [ -f "$d/captions.srt" ] || echo "$d"; done
```

### How to voice them

1. Set up the tools and put the key in `ELEVENLABS_API_KEY`, as the [README](README.md) says. On a new machine, first bring back the scenes that are already voiced, with `tools/voices.py unpack` and the `voices-*.tar` files. They are not in the repository, and without them a voiced video costs its credits again.
2. Voice a section, in order (change `aud` to the one you want). `narrate.py` checks before each video that there are enough credits for it, at about twice what is usually charged, and this stops at the first video there are not enough for. Run it again later and it goes on from there:

   ```bash
   for d in $(ls -dv videos/aud/*/); do [ -f "$d/captions.srt" ] || .venv/bin/python videos/narrate.py "$d" || break; done
   ```

3. Listen to each one all the way through. Words to listen for: respondeat superior (REG 3.2), PTIN and Circular 230 (REG 1.1 to 1.3), MAD (BAR 4.4), and JEDI (BAR 10.1).
4. Render it again, since the voice changes its timing, and use that in place of the silent video.
5. Commit its `captions.srt`, and take its number out of the table below.

### AUD: 34 videos, about 51,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 9. Sampling | 4 of 5 | 9.1, 9.2, 9.3, 9.5 | 6,300 |
| 10. Cash, investments, revenue, and inventory | 6 of 7 | 10.1, 10.3, 10.4, 10.5, 10.6, 10.7 | 8,600 |
| 12. Finishing the audit | 7 of 7 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7 | 10,900 |
| 13. The auditor's report | 5 of 6 | 13.2, 13.3, 13.4, 13.5, 13.6 | 7,900 |
| 14. Other reporting | 4 of 4 | 14.1, 14.2, 14.3, 14.4 | 6,300 |
| 15. Reviews, attestation, and government audits | 8 of 8 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8 | 11,400 |

### REG: 95 videos, about 145,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,600 |
| 1. Tax practice and the audit | 6 of 6 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6 | 8,800 |
| 2. Positions, penalties, and the accountant's liability | 9 of 9 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 | 13,600 |
| 3. Agency, contracts, and sales of goods | 9 of 10 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.10 | 12,500 |
| 4. Debtors and creditors | 5 of 5 | 4.1, 4.2, 4.3, 4.4, 4.5 | 8,700 |
| 5. Federal rules and business structures | 6 of 6 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | 8,700 |
| 6. Basis, gains, and losses | 7 of 8 | 6.1, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8 | 10,600 |
| 7. Depreciation and amortization | 4 of 4 | 7.1, 7.2, 7.3, 7.4 | 6,900 |
| 8. Income and filing status | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 14,000 |
| 9. Deductions, K-1s, and loss limits | 9 of 9 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9 | 14,200 |
| 10. Tax, credits, and the finished return | 5 of 6 | 10.2, 10.3, 10.4, 10.5, 10.6 | 8,800 |
| 11. Book income and the C corporation | 6 of 8 | 11.1, 11.4, 11.5, 11.6, 11.7, 11.8 | 9,400 |
| 12. Partnerships and LLCs | 7 of 7 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7 | 10,800 |
| 13. S corporations | 8 of 8 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8 | 11,500 |
| 14. Exempt organizations and states | 4 of 4 | 14.1, 14.2, 14.3, 14.4 | 5,300 |

### BAR: 89 videos, about 139,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,400 |
| 1. Reading a company's results | 7 of 8 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8 | 10,200 |
| 2. What a product costs | 7 of 7 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7 | 11,100 |
| 3. Variances | 4 of 5 | 3.1, 3.3, 3.4, 3.5 | 6,900 |
| 4. Budgets, forecasts, and what-ifs | 6 of 6 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6 | 9,500 |
| 5. Raising money and spending it | 8 of 8 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8 | 12,900 |
| 6. Risk, working capital, and the economy | 8 of 8 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8 | 12,000 |
| 7. Intangibles, software, and research | 5 of 5 | 7.1, 7.2, 7.3, 7.4, 7.5 | 8,200 |
| 8. Revenue contracts and stock compensation | 7 of 7 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7 | 10,300 |
| 9. Buying a business | 4 of 4 | 9.1, 9.2, 9.3, 9.4 | 6,200 |
| 10. Groups and foreign subsidiaries | 6 of 6 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6 | 9,700 |
| 11. Derivatives and leases | 7 of 9 | 11.1, 11.2, 11.3, 11.6, 11.7, 11.8, 11.9 | 11,200 |
| 12. Public companies and benefit plans | 4 of 4 | 12.1, 12.2, 12.3, 12.4 | 6,200 |
| 13. A government's statements | 7 of 8 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.8 | 10,700 |
| 14. A government's transactions | 8 of 8 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8 | 12,000 |

## Who has what

Several sessions may work on this at once, so each keeps to its own folders:

- **REG and BAR,** with the voice, the renders, and everything the videos share (`kit/`, `build.mjs`, `narrate.py`, `README.md`): the first session.
- **ISC** and **TCP:** a session each, on branches of their own. They write and check scripts and build drafts. They do not voice or render, and they leave the shared files alone: when something in the kit stands in the way, they say so, and the first session changes it.

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.
