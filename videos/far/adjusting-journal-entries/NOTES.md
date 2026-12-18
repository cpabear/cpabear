# Adjusting journal entries: production notes

Pilot lecture video for the FAR chapter
[Adjusting journal entries](../../../docs/far/accounting-basics/adjusting-journal-entries.md).
1920x1080 at 30 fps, 4:15, narrated by the ElevenLabs voice Matilda.

## Storyline

One idea carries the video: every adjustment answers "what came first, cash or
performance?" The video sets up why adjustments exist, asks that question,
works one example of each of the four adjustments, then shows what a missed
adjustment does and how adjusting entries differ from correcting entries.

| Scene | Starts | What it shows |
|---|---:|---|
| intro | 0:00 | Title card, December 31 |
| cash | 0:06 | Most entries follow cash; three year-end cases where they do not |
| features | 0:29 | The accrual basis and the three features of an adjusting entry |
| question | 0:53 | What came first? Accrual (performance first) or deferral (cash first) |
| accrued-revenue | 1:17 | Kodiak Partners, \$8,000 of consulting earned in December |
| accrued-expense | 1:38 | Panda Industries, \$12,000 of wages paid in January |
| deferred-revenue | 1:56 | Cub Entertainment, 3 of 12 months of a \$36,000 subscription |
| deferred-expense | 2:26 | Bear Co., 6 of 12 months of \$24,000 insurance |
| summary | 2:51 | The four adjustments in one table |
| missed | 3:10 | Skipping the insurance entry misstates both statements |
| correcting | 3:34 | Adjusting versus correcting entries |
| close | 3:58 | The exam question to ask, and the book's address |

## Visual system

- Colors and type come from the book: sage ground, forest panels, Inter for
  headings and labels, Source Serif 4 for explanatory lines, weights of 600 or
  less, sentence case throughout.
- Green marks performance (revenue earned, expense incurred); honey marks cash.
  The accrual scenes share a panel with sage leaves and the deferral scenes one
  with honey leaves.
- Patterns are Tabbied's Frond design, used full frame (intro, correcting into
  close) or as a half panel (full height, half width). Scenes that share a panel
  keep it on screen across the cut, and the intro's full pattern narrows into
  the first half panel.
- Timelines show months as blocks, with the year-end as a honey line and cash as
  a honey dot. Journal entries follow the book's `JournalEntry` layout.
- Each reveal is timed to the word that names it, from the narration's word
  timings.

## Review

- `hyperframes lint` and `hyperframes check` report no errors and no warnings,
  including contrast (52 of 52 text samples pass).
- The narration was transcribed back and compared with the script: it matched,
  apart from numbers written as digits and "Bear Co." read as "Bear Company".
- Loudness was measured, not listened to. Each mono clip is normalized to
  -16 LUFS; the render carries it on both stereo channels, so the MP4 measures
  -13.5 LUFS integrated with a -1.4 dBFS true peak, close to the -14 LUFS that
  streaming players normalize to. There is no music bed.
- Text is sized for a desktop or TV screen. On a phone held upright the tables
  and journal entries are small; a portrait cut would need its own layouts.
