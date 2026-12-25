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

## Starting on ISC and TCP

[KICKOFF.md](KICKOFF.md) has a prompt for each section, the setup, and what is left by unit.

## TCP: to voice

All 79 TCP scripts are written and checked, more than the table at the top says. 74 of them have never been voiced: they have no `captions.srt` beside them. The other five, 1.1, 5.4, 9.3, 12.2, and 12.3, are voiced, and their words have not changed since.

| Unit | Videos | Which | Credits, about |
|---|---:|---|---:|
| 0 | 1 | 0.1 | 1,400 |
| 1 | 5 | 1.2 to 1.6 | 8,100 |
| 2 | 9 | 2.1 to 2.9 | 14,500 |
| 3 | 5 | 3.1 to 3.5 | 7,700 |
| 4 | 7 | 4.1 to 4.7 | 10,600 |
| 5 | 7 | 5.1 to 5.3, 5.5 to 5.8 | 10,700 |
| 6 | 6 | 6.1 to 6.6 | 9,600 |
| 7 | 8 | 7.1 to 7.8 | 11,900 |
| 8 | 5 | 8.1 to 8.5 | 7,500 |
| 9 | 3 | 9.1, 9.2, 9.4 | 5,400 |
| 10 | 8 | 10.1 to 10.8 | 13,100 |
| 11 | 4 | 11.1 to 11.4 | 6,000 |
| 12 | 6 | 12.1, 12.4 to 12.8 | 9,100 |
| **All** | **74** | | **115,600** |

The credits are at the rate charged so far, about 0.22 a character. Before each video, `narrate.py` checks that the account has enough at the listed rate, about twice as much, so leave some room.

Finish any changes to the words first, since a changed passage is paid for again. Read the opening of 8.4 once before it is voiced: it tells the story of Bob Jones University v. United States, a sensitive subject. The pictures can come later, because they do not change the voice.

This voices the ones that have no captions yet, in order, and stops at the first one that there are not enough credits for. Run it again to go on from there:

```bash
for video in videos/tcp/{0..12}-*/; do [ -f $video/captions.srt ] || .venv/bin/python videos/narrate.py $video || break; done
```

Take a unit's row out once it is voiced and rendered, and this section once the table is empty.
