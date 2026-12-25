---
number: 7.4
title: Simulation: // review a depreciation schedule
subtitle: Calloway Grounds, one asset at a time
bear: aud
strip: What is allowed | Convention | Rates | Total
links: This simulation, more on depreciation, and the chapter
---

## It adds up, and it is wrong (hook)

```screen
# Every total agrees, and every line is wrong
doc Draft depreciation schedule ;; Calloway Grounds, 2026
- @a Excavator | 9,095
- @a+0.3 Riding mowers | 42,858
- @a+0.6 Pickup truck, used | 36,000
- @a+0.9 Equipment trailer | 12,000
- @a+1.2 Skid-steer loader | 80,000
- @a+1.5 Yard paving | 4,500
- (total) (hl@t+0.5) @t Total for 2026 | 184,453
```

Teresa Calloway has a landscaping business, and a staff accountant has drafted her depreciation schedule for 2026. [a] There are six assets on it. [t] Add them up, and you get $184,453, exactly what the draft says. The multiplication is right, too. And still, every one of these six lines is wrong. How can that be? A computer never makes a mistake with 20% of something. But it doesn't know who sold her the pickup, and it doesn't know when she got rid of the trailer. Somebody has to tell it, and somebody has to check. [title] That's you. Let's work the whole simulation.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 988,1030,350,668 ;; 2
- @colc box 1338,1030,492,668 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, and 0 is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits along the top: the draft, the notes from a meeting with the client, and a table of rates. [open] Click one, and it opens beside the task. [colb] Column B is what the draft says. [colc] Column C is yours. The first answer comes from a list, and it's the convention for the year. The other seven are amounts, and if there's no deduction, you enter zero.

## What each exhibit is for (plan)

```screen
# Read the notes before you touch a rate
table Exhibit | What it gives you
- @p1 Draft schedule | Costs and dates, and a claim to test
- @p2 Client notes | Who sold it, what she elected, what she sold
- @p3 MACRS rates | The rate, once you know which row
--- @order
# Work it in a different order from the table
trail_placeholder
```

The draft gives you the costs and the dates. [p1] Believe those, but test the rest. [p2] The notes are where the answers are. Who sold her this? What did she elect? Is it still there at the end of the year? [p3] And the rate table is easy, once you know which row to use.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. You'll get much more out of the rest of this video. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell is filled in. [stop] Stop the video here, and come back when you're done. [pause 8]
