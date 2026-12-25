# Where the series stands

As of December 25, 2026. Update this page when a unit is finished, and take it out once the series is.

| Section | Scripts | Written | Checked |
|---|---:|---|---|
| FAR | 112 | All | All |
| AUD | 98 | All | All |
| REG | 100 | All but 14.3 and 14.4 | Units 0 to 8 and 10 |
| BAR | 94 | 1.7, 3.2, 11.4, 11.5, 13.7, with units 0 to 5 under way | Those five |
| ISC | 78 | 2.2, 5.2, 9.3, 9.4, 11.8 | Those five |
| TCP | 79 | 1.1, 5.4, 9.3, 12.2, 12.3 | Those five |

A script that is written has a `script.md` in its folder. The folders of the others do not exist yet: `list.json` names them.

## Who has what

Two sessions work on this at once, so each keeps to its own folders:

- **REG and BAR,** with the voice, the renders, and everything the videos share (`kit/`, `build.mjs`, `narrate.py`, `README.md`): the first session, on the branch of [pull request 99](https://github.com/cpabear/cpabear/pull/99).
- **ISC and TCP:** the second session, on a branch of its own that starts from that one. It writes and checks scripts and builds drafts. It does not voice or render, and it leaves the shared files alone: when something in the kit stands in the way, it says so, and the first session changes it.

## Starting on ISC and TCP

1. Read [README.md](README.md) (the format, and how to set up a new machine) and [WRITING.md](WRITING.md) (what the book's owner asked for, and how to check).
2. Each section's `plan.md` says what every video covers, and what stays in the text. `list.json` is the list the build uses.
3. Go unit by unit. Somebody other than the writer checks each script. Commit and push after every unit.

| ISC, still to write | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Videos | 1 | 6 | 4 | 5 | 4 | 4 | 4 | 6 | 5 | 8 | 9 | 8 | 9 |

| TCP, still to write | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Videos | 1 | 5 | 9 | 5 | 7 | 7 | 6 | 8 | 5 | 3 | 8 | 4 | 6 |

Simulations among them: ISC 2.5, 5.5, 10.9, 12.9; TCP 2.6, 6.3, 8.3, 9.4, 10.2.

From the first five of each:

- **ISC 9.4** needs a link to the Government Accountability Office's report (https://www.gao.gov/products/gao-18-559) in its description.
- **TCP 1.1** runs 10.4 minutes, a little long.
- **Words to listen for** once they are voiced: Equifax, Telnet, cleartext, DMZ, "unrecaptured", and people's names.
- **Easiest to cut,** if a section runs long: ISC 9.8, 10.3, 1.3, 11.9, and 12.5, and TCP 10.8, 5.2, 10.3, and 1.5.
