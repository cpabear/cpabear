---
number: 12.1
title: After year-end: // adjust, disclose, or leave it out?
subtitle: How an auditor looks for events that come after the balance sheet
bear: hourglass
question: MCQ-AUD-00807
links: Subsequent Events: the chapter, practice questions, and simulations
---

## The minutes of a meeting (hook)

```screen
# Why would we read about February?
[left 58]
doc Minutes of the board ;; Polar Inc., February 24, Year 2
- @m1 The January minutes were approved.
- @m1+0.2 (hl@fire) A fire destroyed the main warehouse
- @m1+0.3 (hl@fire+0.3) on February 16.
- @m3 The Year 2 budget was approved.
[right]
table tight The audit |
- @yr Year | Year 1
- @ends Ended | December 31
- @rep Our report | March 6
text @which So what do we do about the fire?
```

We're auditing Polar Inc., which makes heaters. [yr] It's the audit of Year 1, [ends] and that year ended on December 31. [rep] Our report is due on March 6, and nearly everything is done. So why is somebody on our team sitting in the boardroom, [m1] reading the minutes of a meeting [m3] that took place in February? [fire] Because of a line like this one. A fire destroyed the main warehouse. It happened in Year 2, and we're auditing Year 1. [which] So does it change the numbers? Does it go in a note? Or is it none of our business? [title] In this video, you'll learn the one question that settles it, where an auditor goes looking, and when you can stop.

## The weeks in between (window)

```screen
# We search until the date of our report
timeline 0..10 pad=190
- @ye 0 December 31 ;; Year-end
- @rd 7.6 March 6 ;; Date of our report
- @se span green 0..7.6 We search for subsequent events
table tight Who looks | Until
- @we We do | The date of our report
- @mg Polar does | Its statements are available to be issued
- @sec An SEC filer would | Its statements are issued
```

Things that happen in between are called subsequent events. [ye] The year ends on December 31. [rd] We date our report March 6, because that's the day we'll have all of our evidence. [se] And from the one to the other, it's our job to look for them. [we] After the date of our report, we stop searching. [mg] Polar has to look, too. It doesn't file with the SEC, so it looks until its statements are available to be issued, and its notes have to say what date that was. Here, it's also March 6. [sec] A company that does file with the SEC looks until its statements are issued. And what if we hear about something after March 6 anyway? That's the next video.

## One question (test)

```screen
# Did the condition exist at year-end?
timeline -3..2 pad=170
- @late span green -3..0.65 A customer pays late
- @dec 0 ^ December 31
- @bk 0.65 January 20 ;; Bankrupt
- @fi 1.6 February 16 ;; Fire
[left 50]
note @adj Recognized, or Type 1 ;; Adjust the numbers
[right]
note @dis Nonrecognized, or Type 2 ;; Disclose it, if it is material
[full]
text @cause A bankruptcy can be either one, so look for the **cause**
```

So we have the fire. And here's another one that we heard about. [late] A customer that owes Polar $70,000 has been paying late since October. [bk] On January 20, it goes bankrupt. Ask one question. [dec] Did the condition exist at the balance sheet date? The bankruptcy came in January, but the customer was in trouble long before that. On December 31, that $70,000 was already in doubt. The bankruptcy is just better evidence of it. [adj] So Polar adjusts its Year 1 numbers. That's a recognized event, or Type 1. [fi] Now the fire. On December 31, the warehouse was standing there, and nothing was wrong with it. [dis] So the numbers stay the way they are. It's a nonrecognized event, or Type 2, and if it's material, Polar discloses it. [cause] Don't go by the name of the event, though. If a healthy customer goes bankrupt because its own plant burned down in February, that's Type 2.

## Prices that move (prices)

```screen
# The balance sheet uses the price on December 31
chart h=500 x=0..4 y=0..600000:200000 $ xt="0 October 31, 2 December 31, 4 February 28"
- @line line dark 0,470000 1,510000 2,500000 3,460000 4,400000 dur=2.4
- @dot dot green 2,500000 at=2.1,560000 ;; $500,000 on the balance sheet
- @low dot gray 4,400000 at=3.45,300000 ;; $400,000
small Polar's shares in other companies
text @same Exchange rates and tax rates work the same way
--- @inv
# But a sale in January can tell you about December
stack max=90000 Old models that cost $90,000
- @nrv gray 50000 $50,000 ;; What they sold for in January
- @wd green 40000 $40,000 ;; Written down in Year 1
[left 50]
note @old Out of date by December ;; The sale is evidence about year-end
[right]
note @new Beaten by a rival in February ;; That is a new condition
```

Prices are where people slip. [line] Polar owns some shares in other companies. [low] By the end of February, the market has fallen, and they're worth $400,000. Should Polar use the newer number? [dot] No. On December 31, they really were worth $500,000. The fall is something new, so it doesn't change the balance sheet. [same] It's the same with an exchange rate, or a tax rate that becomes law in February. All of those are nonrecognized, and Polar discloses them if they're material. [inv] Inventory is different, because its value at year-end is an estimate. Polar had some old models that cost $90,000. [nrv] In January, they sold for $50,000, after selling costs. [old] Those models were already out of date in December. So the sale shows what they were worth on December 31, [wd] and Polar writes them down by $40,000. [new] But what if the price fell because a rival launched something better in February? Then it's a new condition, and the December number stands. It's the same question every time.

## Where we look (look)

```screen
# Five ways to find out what happened
[left 44]
image minutes 4:3 ;; An auditor alone at a long boardroom table, reading a thick binder of minutes, snow outside the window
[right]
list numbers
- @l1 Learn how Polar looks for them
- @l2 Ask management
- @l3 Read the minutes
- @l4 Read the latest interim statements
- @l5 Get letters from the lawyer and management
--- @trap
# Later papers can still be about December
table After year-end, we look at | To find
- @t1 The minutes of a meeting | New events
- @t2 A lawyer's letter, dated near March 6 | New events
- @t3 A customer's reply about its balance | The balance on December 31
- @t4 Papers for the last sales of the year | December sales, cut off correctly
```

So how do we find these things? [l1] We learn what Polar does to catch them itself. [l2] We ask management. Has Polar borrowed money? Sold a building? Issued stock? Made any unusual accounting adjustments? [l3] We read the minutes of every meeting since year-end, and if one hasn't been written up yet, we ask what was said. [l4] And we read the latest interim statements. [l5] And two letters cover the same weeks. The lawyer's letter should be dated close to March 6, and management's representation letter is dated March 6. [trap] But the exam has a trap here. After year-end, we do a lot of work, and not all of it is a search for new events. [t1] Reading the minutes is. [t2] So is the lawyer's letter. [t3] But when a customer writes back about what it owed on December 31, [t4] or when we test sales cutoff, we're testing the year-end balances. The paper came later. The question is still about December.

## Five events (sort)

```screen
# Adjust, disclose, or leave it out?
[left 64]
table tight Date | What happened
- @s1 January 15 | <Last fall's lawsuit settles
- @s2 January 28 | <Polar sells new stock
- @s3 February 9 | <Last summer's theft is found
- @s4 February 20 | <A $900 window breaks
- @s5 March 10 | <A flood closes a store
[right]
countdown Sort all five
--- @lanes
# Two change the numbers, and one goes in a note
svg h=600
<path class="gr" d="M0 210H1680M0 330H1680M0 450H1680M0 570H1680" fill="none" />
<text x="0" y="283" font-weight="500">Adjust</text>
<text x="0" y="403" font-weight="500">Disclose</text>
<text x="0" y="523" font-weight="500">Leave out</text>
<g data-at="lanes+0.4" data-fx="fade"><path d="M1370 60V570" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" /><text x="1370" y="36" text-anchor="middle" font-weight="500">March 6</text></g>
<g data-at="e1"><text x="330" y="36" text-anchor="middle" class="ax">January 15</text><text x="330" y="100" text-anchor="middle">Lawsuit<tspan x="330" dy="46">settles</tspan></text></g>
<g data-at="e2"><text x="600" y="36" text-anchor="middle" class="ax">January 28</text><text x="600" y="100" text-anchor="middle">New<tspan x="600" dy="46">stock</tspan></text></g>
<g data-at="e3"><text x="870" y="36" text-anchor="middle" class="ax">February 9</text><text x="870" y="100" text-anchor="middle">Old theft<tspan x="870" dy="46">found</tspan></text></g>
<g data-at="e4"><text x="1140" y="36" text-anchor="middle" class="ax">February 20</text><text x="1140" y="100" text-anchor="middle">Broken<tspan x="1140" dy="46">window</tspan></text></g>
<g data-at="e5"><text x="1575" y="36" text-anchor="middle" class="ax">March 10</text><text x="1575" y="100" text-anchor="middle">Flood</text></g>
<circle data-at="d1" data-fx="fade" data-hide="1" cx="330" cy="270" r="18" fill="var(--green)" />
<circle data-at="d2" data-fx="fade" data-hide="1" cx="600" cy="390" r="18" fill="var(--text)" />
<circle data-at="d3" data-fx="fade" data-hide="1" cx="870" cy="270" r="18" fill="var(--green)" />
<circle data-at="d4" data-fx="fade" data-hide="1" cx="1140" cy="510" r="18" fill="var(--quiet)" />
<circle data-at="d5" data-fx="fade" data-hide="1" cx="1575" cy="510" r="18" fill="var(--quiet)" />
```

Now you sort some. Here are five more things that happened at Polar. [s1] A lawsuit about something from last fall settles, for more than Polar had accrued. [s2] Polar sells new stock. [s3] A theft from last summer comes to light. [s4] A storm breaks a window. [s5] And a flood closes one of its stores. [stop] Stop the video here, and work it out. [pause 8] [lanes] Ready? [e1] The settlement came in January, but the thing it's about happened last fall. [d1] Adjust. [e2] Nobody had sold that stock on December 31. [d2] So it's a disclosure, if it's material. [e3] We found the theft in February, but the money was gone last summer, and the year-end balances were already wrong. [d3] Adjust. [e4] The window is a new condition, so it would be a disclosure. But nobody will decide anything because of $900. [d4] Leave it out. [e5] And look at the date of the flood. By then, our report was dated, and we'd stopped searching. [d5] Leave it out, too.

## The whole thing (recap)

```screen
# Look for the cause, not the date you heard about it
recap
- @r1 It was there at year-end | Adjust
- @r2 It came later | Disclose, if it is material
- @r3 It is a price or a rate | Use the one on December 31
- @r4 Where do we look? | Ask management, and read the minutes
- @r5 When do we stop? | The date of our report
```

So let's put it together. [r1] If the condition was there at year-end, adjust. [r2] If it came later, disclose it, but only if it's material. [r3] For a market price, an exchange rate, or a tax rate, use the one on December 31. [r4] To find out, we ask management, and we read the minutes and the interim statements. [r5] And the search ends on the date of our report.

## One from the book (question)

Here's one from the book. The company is Kodiak Partners, and it has four events in February. All of them are material, so you don't have to worry about size. Only one of them changes the Year 1 numbers. For each one, find the cause, and ask when it began. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one cause was there in December
[left 42]
table The cause | Began in
- @x1 A fire | February
- @x2 A falling market | February
- @ok A sale recorded twice | [g:December]
- @x3 An injury | January
[right]
answers
- @x1 A customer that was current... ;; Its fire came after year-end
- @x2 Kodiak's investments... ;; Keep the price on December 31
- @ok Kodiak's controller finds... 
- @x3 A customer sues Kodiak... ;; Nobody was hurt until January
```

[x1] Start with the bankrupt customer. It was current at year-end, and what sank it was a fire in February. That's new, so Kodiak only discloses it. [x2] The market fell in February, too, so the investments stay at their December 31 price. [ok] Then there's the sale that was recorded twice. The controller found it in February, but the mistake was made in December, and it was sitting in the year-end numbers. That's the one that Kodiak adjusts. [x3] And the lawsuit is the one to be careful with. A lawsuit is often an adjustment. But this one is about an injury in January, and on December 31, nobody had been hurt yet.

## Where to go next (outro)

So the next time you read about a fire, or a lawsuit, or a bankruptcy, ask when the trouble began. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, our report is signed, the client has it, and then the phone rings. [date] See you there.
