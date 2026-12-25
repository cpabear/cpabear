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

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.
