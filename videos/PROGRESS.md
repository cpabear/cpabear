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

## Who has what

Several sessions may work on this at once, so each keeps to its own folders:

- **REG and BAR,** with the voice, the renders, and everything the videos share (`kit/`, `build.mjs`, `narrate.py`, `README.md`): the first session.
- **ISC** and **TCP:** a session each, on branches of their own. They write and check scripts and build drafts. They do not voice or render, and they leave the shared files alone: when something in the kit stands in the way, they say so, and the first session changes it.

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.
