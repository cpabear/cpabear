---
number: 12.3
title: The bank file nobody counted, and the restore nobody ran
subtitle: Two controls at Polar Inc., from the test to the opinion
bear: coins
spoken: shine
links: SOC 2 Control Cases: the chapter, its practice questions, and simulations
---

## No errors (hook)

```screen
# A clean test is not __@ti1 a clean opinion__
[left 42]
image small-shops-online-books 1:1 w=500
[right]
list plain
- @a1 A SOC 2 test gives you __@a1b a result__
- @a2 A clean one can __@a2b=yellow end badly__
- @a3 A failed one can __@a3b end well__
- @a4 Polar Inc. keeps books online // __@a4b for other companies__
--- @nt
# Every night, __@ti0 banks send their files__
svg h=400
<picture name="bank" x="200" y="290" width="360" height="290" /><text x="200" y="352" text-anchor="middle" font-weight="500">The banks</text><road y="170" from="430" to="1040" class="green" data-at="nt1" /><g data-at="nt2!" data-fx="fade"><picture name="small-shops-online-books" x="1280" y="290" width="360" height="290" /><text x="1280" y="352" text-anchor="middle" font-weight="500" hl="nt2+0.4">The customers' books</text><text x="1280" y="396" text-anchor="middle" class="ax">By morning</text></g>
--- @scr
# The screen says that __@ti2 everything is fine__
[left 50]
doc Nightly import ;; Polar Inc., February 18
- @l1 Files that came in | __@l1b=black 39__
- @l2 Totals that agree | __@l2b=black 39__
- @l3 Errors | __@l3b=black None__
- @l4 Status | __@l4b=black Complete__
[right]
big @wq So __@wqb=yellow what is wrong__ with it?
text @b40 Polar Inc. works with ((@b40b 40)) banks
text @b1 One of them __@b1b sent nothing__
text @b0 And this screen __@b0b=yellow doesn't tell you__
```

In a {SOC 2|sock two} examination, you test a control, and [a1] you get [a1b] a result. But [ti1] the result isn't the opinion. [a2] A clean test can [a2b] end badly, and [a3] a failed one can [a3b] end well. Here's how that happens, twice, at [a4] a company called Polar, which keeps the books [a4b] for other companies online. [pause 0.8] [nt] Every night, [nt1] banks [ti0] send Polar their files, and [nt2] by morning, those transactions are in the customers' books. [scr] Here's what the screen said one night in February. [l1] [l1b] 39 files came in. [l2] The totals agree on [l2b] all 39. [l3] [l3b] No errors. [l4] [ti2] [l4b] Complete. [wq] So [wqb] what's wrong with it? [pause 1.2] [b40] Polar works with [b40b] 40 banks. [b1] One of them [b1b] sent nothing that night, and [b0] not one thing on this screen [b0b] tells you that. [title] In this video, we'll take two controls at Polar from the test all the way to the opinion. One passed its test, and one failed it, and it won't end the way you'd think.

## A good check (check)

```screen
# Polar Inc. makes __@ti1 a promise__ about those files
[left 42]
image bank 1:1 w=480
[right]
big @pr In the books __@prb by 6 a.m. the next day__
text @pr2 Every transaction that a bank sends
text @ct And there is __@ctb a control__ for it
--- @r1
# It compares a file __@ti2 with its own last line__
[left 50]
doc One bank's file
- @r1 Card payment | 400
- @r1+0.3 Deposit | 250
- @r1+0.6 Transfer | 350
- (total) @tr __@trb Trailer__: 3 records | @tr2 __@tr2b 1,000__
[right]
list plain
- @c1 The last line says: // __@c1b 3 records, $1,000__
- @c2 What Polar Inc. loaded: // __@c2b 3 records, $1,000__
- @q1 If they don't agree, __@q1b=yellow the file waits__
- @q2 An analyst has __@q2b 1 business day__
--- @t0
# So you test it, and there are __@ti3 no exceptions__
svg h=262
<many name="file-text" count="120" across="30" x="0" y="0" size="44" step="52.5" green="4 9 11 19 23 28 32 35 41 47 50 56 61 64 70 73 79 82 88 91 97 101 106 110 117" data-at="t25" />
list plain
- @t1 ((@t1b=black 120)) files waited that year
- @t25 You pick ((@t25b 25)) at random: __@t25c all handled on time__
- @pg The program: __@pgb nobody changed it__ all year
- @t2 It is a good control, and it __@t2b* did its job__
```

[ti1] Polar makes a promise about those files. [pr2] A customer's bank transactions will be [pr] in the ledger [prb] by six the next morning. [ct] And there's [ctb] a control for it. [r1] Each file has a list of transactions, [tr] and on its last line, called [trb] the trailer, the bank writes how many there are, [tr2] and what they [tr2b] add up to. [c1] When Polar loads the file, it [ti2] compares [c1b] that line [c2] with what [c2b] it actually loaded. [q1] If they don't agree, the file goes [q1b] into a queue, [q2] and an analyst has [q2b] one business day to sort it out. [t0] So you test it. [t1] [t1b] 120 files went into the queue that year. [t25] You pick [t25b] 25 at random, and somebody dealt with [t25c] every one of them on time. [pg] You check the program, too, and [pgb] nobody changed it all year. [ti3] No exceptions. [t2] It's a good control, and it [t2b] did its job.

## The file that isn't there (gap)

```screen
# The sample isn't __@ti1 your only evidence__
[left 42]
image logbook 1:1 w=480
[right]
list plain
- @g1 You read the log, too: // __@g1b what went wrong this year__
- @g2 And there it is: __@g2b February 18__
- @g3 Now think about __@g3b what the check does__
--- @in
# You can't check __@ti2 a file that never came__
[left 54]
svg h=420 w=800
<icon name="file-text" x="36" y="8" size="66" /><g data-at="in+0.00" data-fx="pop" data-hide="1"><circle cx="58" cy="74" r="14" fill="var(--green)" /><path d="M52.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="8" size="66" /><g data-at="in+0.04" data-fx="pop" data-hide="1"><circle cx="136" cy="74" r="14" fill="var(--green)" /><path d="M130.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="192" y="8" size="66" /><g data-at="in+0.07" data-fx="pop" data-hide="1"><circle cx="214" cy="74" r="14" fill="var(--green)" /><path d="M208.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="270" y="8" size="66" /><g data-at="in+0.11" data-fx="pop" data-hide="1"><circle cx="292" cy="74" r="14" fill="var(--green)" /><path d="M286.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="348" y="8" size="66" /><g data-at="in+0.14" data-fx="pop" data-hide="1"><circle cx="370" cy="74" r="14" fill="var(--green)" /><path d="M364.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="426" y="8" size="66" /><g data-at="in+0.18" data-fx="pop" data-hide="1"><circle cx="448" cy="74" r="14" fill="var(--green)" /><path d="M442.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="504" y="8" size="66" /><g data-at="in+0.21" data-fx="pop" data-hide="1"><circle cx="526" cy="74" r="14" fill="var(--green)" /><path d="M520.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="582" y="8" size="66" /><g data-at="in+0.25" data-fx="pop" data-hide="1"><circle cx="604" cy="74" r="14" fill="var(--green)" /><path d="M598.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="660" y="8" size="66" /><g data-at="in+0.28" data-fx="pop" data-hide="1"><circle cx="682" cy="74" r="14" fill="var(--green)" /><path d="M676.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="738" y="8" size="66" /><g data-at="in+0.32" data-fx="pop" data-hide="1"><circle cx="760" cy="74" r="14" fill="var(--green)" /><path d="M754.4 74.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="36" y="112" size="66" /><g data-at="in+0.35" data-fx="pop" data-hide="1"><circle cx="58" cy="178" r="14" fill="var(--green)" /><path d="M52.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="112" size="66" /><g data-at="in+0.39" data-fx="pop" data-hide="1"><circle cx="136" cy="178" r="14" fill="var(--green)" /><path d="M130.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="192" y="112" size="66" /><g data-at="in+0.42" data-fx="pop" data-hide="1"><circle cx="214" cy="178" r="14" fill="var(--green)" /><path d="M208.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="270" y="112" size="66" /><g data-at="in+0.46" data-fx="pop" data-hide="1"><circle cx="292" cy="178" r="14" fill="var(--green)" /><path d="M286.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="348" y="112" size="66" /><g data-at="in+0.49" data-fx="pop" data-hide="1"><circle cx="370" cy="178" r="14" fill="var(--green)" /><path d="M364.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="426" y="112" size="66" /><g data-at="in+0.53" data-fx="pop" data-hide="1"><circle cx="448" cy="178" r="14" fill="var(--green)" /><path d="M442.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="504" y="112" size="66" /><g data-at="in+0.56" data-fx="pop" data-hide="1"><circle cx="526" cy="178" r="14" fill="var(--green)" /><path d="M520.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="582" y="112" size="66" /><g data-at="in+0.60" data-fx="pop" data-hide="1"><circle cx="604" cy="178" r="14" fill="var(--green)" /><path d="M598.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="660" y="112" size="66" /><g data-at="in+0.63" data-fx="pop" data-hide="1"><circle cx="682" cy="178" r="14" fill="var(--green)" /><path d="M676.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="738" y="112" size="66" /><g data-at="in+0.67" data-fx="pop" data-hide="1"><circle cx="760" cy="178" r="14" fill="var(--green)" /><path d="M754.4 178.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="36" y="216" size="66" /><g data-at="in+0.70" data-fx="pop" data-hide="1"><circle cx="58" cy="282" r="14" fill="var(--green)" /><path d="M52.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="216" size="66" /><g data-at="in+0.74" data-fx="pop" data-hide="1"><circle cx="136" cy="282" r="14" fill="var(--green)" /><path d="M130.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="192" y="216" size="66" /><g data-at="in+0.77" data-fx="pop" data-hide="1"><circle cx="214" cy="282" r="14" fill="var(--green)" /><path d="M208.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="270" y="216" size="66" /><g data-at="in+0.81" data-fx="pop" data-hide="1"><circle cx="292" cy="282" r="14" fill="var(--green)" /><path d="M286.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="348" y="216" size="66" /><g data-at="in+0.84" data-fx="pop" data-hide="1"><circle cx="370" cy="282" r="14" fill="var(--green)" /><path d="M364.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="426" y="216" size="66" /><g data-at="in+0.88" data-fx="pop" data-hide="1"><circle cx="448" cy="282" r="14" fill="var(--green)" /><path d="M442.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="504" y="216" size="66" /><g data-at="in+0.91" data-fx="pop" data-hide="1"><circle cx="526" cy="282" r="14" fill="var(--green)" /><path d="M520.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="582" y="216" size="66" /><g data-at="in+0.95" data-fx="pop" data-hide="1"><circle cx="604" cy="282" r="14" fill="var(--green)" /><path d="M598.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="660" y="216" size="66" /><g data-at="in+0.98" data-fx="pop" data-hide="1"><circle cx="682" cy="282" r="14" fill="var(--green)" /><path d="M676.4 282.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><rect x="707" y="218" width="62" height="70" rx="6" fill="none" stroke="var(--red)" stroke-width="5" data-at="gone" data-fx="pop" data-hide="1" /><icon name="file-text" x="36" y="320" size="66" /><g data-at="in+1.02" data-fx="pop" data-hide="1"><circle cx="58" cy="386" r="14" fill="var(--green)" /><path d="M52.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="320" size="66" /><g data-at="in+1.05" data-fx="pop" data-hide="1"><circle cx="136" cy="386" r="14" fill="var(--green)" /><path d="M130.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="192" y="320" size="66" /><g data-at="in+1.09" data-fx="pop" data-hide="1"><circle cx="214" cy="386" r="14" fill="var(--green)" /><path d="M208.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="270" y="320" size="66" /><g data-at="in+1.12" data-fx="pop" data-hide="1"><circle cx="292" cy="386" r="14" fill="var(--green)" /><path d="M286.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="348" y="320" size="66" /><g data-at="in+1.16" data-fx="pop" data-hide="1"><circle cx="370" cy="386" r="14" fill="var(--green)" /><path d="M364.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="426" y="320" size="66" /><g data-at="in+1.19" data-fx="pop" data-hide="1"><circle cx="448" cy="386" r="14" fill="var(--green)" /><path d="M442.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="504" y="320" size="66" /><g data-at="in+1.23" data-fx="pop" data-hide="1"><circle cx="526" cy="386" r="14" fill="var(--green)" /><path d="M520.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="582" y="320" size="66" /><g data-at="in+1.26" data-fx="pop" data-hide="1"><circle cx="604" cy="386" r="14" fill="var(--green)" /><path d="M598.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="660" y="320" size="66" /><g data-at="in+1.30" data-fx="pop" data-hide="1"><circle cx="682" cy="386" r="14" fill="var(--green)" /><path d="M676.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="738" y="320" size="66" /><g data-at="in+1.33" data-fx="pop" data-hide="1"><circle cx="760" cy="386" r="14" fill="var(--green)" /><path d="M754.4 386.3l4.5 3.9l7 -8.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g>
[right]
list plain
- @m1 39 files, and __@m1b 39 checks__
- @m2 Every one __@m2b passed__
- @gone The 40th isn't there __@goneb=yellow to fail__
- @m3 Does anything count to 40? __@m3b=yellow No__
- @m4 Nothing knows __@m4b how many to expect__
--- @log
# It happened __@ti3 twice__, and customers noticed first
svg h=330
<rect x="0" y="170" width="1560" height="64" style="fill:var(--building)" /><text x="0" y="292" class="ax">January</text><text x="1560" y="292" class="ax" text-anchor="end">December</text><g data-at="feb" data-fx="fade"><path d="M205 110V170" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><circle cx="205" cy="108" r="11" fill="var(--text)" /><text x="197" y="36" font-weight="500" hl="feb+0.3">February 18</text><text x="233" y="88" class="ax">A bank has an outage</text></g><rect x="205" y="170" width="17" height="64" fill="var(--green)" data-at="f4" data-fx="grow" data-hide="1" /><text data-at="f4!" data-fx="fade" x="197" y="292"><tspan font-weight="500">4 days</tspan> until a complaint</text><g data-at="jul" data-fx="fade"><path d="M804 110V170" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><circle cx="804" cy="108" r="11" fill="var(--text)" /><text x="796" y="36" font-weight="500" hl="jul+0.3">July 8</text><text x="832" y="88" class="ax">A bank changes its address</text></g><rect x="804" y="170" width="26" height="64" fill="var(--green)" data-at="j6" data-fx="grow" data-hide="1" /><text data-at="j6!" data-fx="fade" x="796" y="292"><tspan font-weight="500">6 days</tspan> until a complaint</text>
--- @cu
# It was __@ti4 the customers__ who told Polar Inc.
[left 42]
image file-that-never-came 1:1 w=480
[right]
list plain
- @cu ((@cub 455)) customers had a day missing
- @cm They told Polar Inc., __@cmb=yellow not the other way round__
- @none For ((@noneb=black 273)) days, nothing watched for this
- @al October 1: __@alb a new alert__ for a missing file
```

But a sample isn't [ti1] your only evidence. [g1] You also read [g1b] Polar's log of incidents, and that's where you find [g2] [g2b] February 18. [g3] Think about [g3b] what the check does. [in] A file arrives, and the check looks inside it. [m1] 39 files, [m1b] 39 checks, [m2] and they [m2b] all pass. [gone] The 40th file [goneb] can't fail the check, because [ti2] it isn't there. [m3] Does anything count to 40? You ask the data manager, and the answer's [m3b] no. [m4] Nothing at Polar knows [m4b] how many files to expect.

[log] And it wasn't [ti3] just once. [feb] In February, one bank had an outage, and no file went out. [f4] Customers started to complain four days later. [jul] In July, another bank changed the address that it sends to, [j6] and that time it took six days. [cu] In all, [cub] 455 customers had a day missing from their books, [cm] and [ti4] they told Polar, [cmb] instead of the other way round. [none] So for [noneb] 273 days, nothing watched for a missing file. [al] On October 1, Polar added [alb] an alert that does.

## A clean test, and a qualified opinion (design)

```screen
# A bad day, or __@ti1 bad design__?
table Ask this | The answer
- @v1 Did the check work? | @v1a __@v1b Yes__, every night
- @v2 Perfect, forever: would it see a missing file? | @v2a __@v2b=yellow No__
- @dd So what kind of problem? | @dd __@ddb* A design deficiency__
--- @mg
# Can the customers __@ti2 save the design__?
buckets h=210
- @v3 ![small-shops-online-books] What customers do
  - @v3 Compare their books with the bank
  - @v3a __@v3c=yellow Once a month__
- @v5 ![clock] What Polar Inc. promised
  - @v5 Every transaction in the books
  - @v3b __@v3d By 6 a.m. the next day__
  - @v4 A month later __@v4b=yellow is too late__
--- @rep
# The criterion is about __@ti3 what goes in__
[left 42]
image mailbox 1:1 w=440
[right]
big @rp1 PI1.2
text @rp2 Inputs are __@rp2b complete and accurate__
text @rp3 For 9 months, nothing made sure // that they were __@rp3b=yellow complete__
--- @e1
# No exceptions, and still __@ti4=yellow a qualified opinion__
doc In the report, for criterion PI1.2
- @e1 Result of testing the import check | __@e1b No exceptions noted__
- @e2 Opinion on the design | __@e2h=yellow Qualified__
- @e3 Opinion on how the controls operated | __@e3h=yellow Qualified__
list plain
- @ad Why not adverse? It stays __@adb inside one criterion__
- @e4 The description needs __@e5 both incidents, and the new alert__
```

So is it a bad day, or [ti1] bad design? [v1] Did the check work? [v1a] [v1b] Yes, every night. [v2] And if it works perfectly, forever, would it ever see a file that didn't come? [v2a] [v2b] No. [dd] So that's [ddb] a design deficiency. There's a control missing. [mg] Now, management has an answer to that. [v3] Customers are supposed to compare their books with the bank. It's right there in the description, [v3a] [v3c] once a month. Does that [ti2] save the design? [pause 1.2] [v5] Look at the promise. [v3b] It's [v3d] six o'clock the next morning. [v4] A check that comes [v4b] a month later can't keep it.

[rep] So here's how it ends. [rp1] The criterion is {PI1.2|P I one point two}, [rp2] which is about [ti3] inputs that are [rp2b] complete and accurate, [rp3] and for nine months, there was nothing to make sure that they were [rp3b] complete. [e1] The import check's result still says, [e1b] "No exceptions noted," because it did what it was built to do. [e2] But the opinion on the design is [ti4] [e2h] qualified, for that one criterion. [e3] And in a Type 2 report, so is the opinion on [e3h] how the controls operated. [ad] Why not adverse? Because the problem stays [adb] inside one criterion. [e4] And the description isn't finished, either. It needs [e5] both incidents, and the new alert. [pause 0.8] 

## The five criteria (five)

```screen
# Processing integrity has __@ti1 five criteria__
table Criterion | What it asks
- @i1 PI1.1 | @i1 Did they say __@i1b what the data means__?
- @i2 PI1.2 | @i2 Is __@i2b what goes in__ complete and accurate?
- @i3 PI1.3 | @i3 Is __@i3b the work done on it__ right?
- @i4 PI1.4 | @i4 Is __@i4b what comes out__ right, and on time?
- @i5 PI1.5 | @i5 Is it all __@i5b stored__ properly?
text @i6 A file that never comes is __@i6b* an input__
```

{PI1.2|P I one point two} is one of [ti1] five criteria for processing integrity, and they follow the data through the system. [i1] The first asks if the company has said [i1b] what the data means, and what the service does. [i2] The second is about [i2b] what goes in. [i3] The third is [i3b] the work that's done on it. [i4] The fourth is [i4b] what comes out. [i5] And the fifth is how all of it is [i5b] stored. [i6] A file that never comes is a problem [i6b] with what goes in, so it's the second one.

## What would have caught it (seq)

```screen
# Number the files, and __@ti1 a gap shows__
svg h=230
<g><rect x="10" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="85" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">139</text></g><g><rect x="230" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="305" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">140</text></g><rect x="450" y="10" width="150" height="180" rx="10" fill="none" stroke="var(--red)" stroke-width="5" data-at="g2!" data-fx="pop" /><text data-at="g2!" data-fx="pop" x="525" y="118" text-anchor="middle" fill="var(--red)" font-weight="500" style="font-size:50px">141?</text><g data-at="g1!" data-fx="pop"><rect x="670" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="745" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">142</text></g>
list plain
- @g3 142 waits, until somebody __@g3b finds 141__
--- @u1
# It catches a file that __@ti2 comes twice__, too
svg h=230
<g><rect x="10" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="85" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">139</text></g><g><rect x="230" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="305" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">140</text></g><g data-at="u1!" data-fx="pop"><rect x="450" y="10" width="150" height="180" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="525" y="118" text-anchor="middle" font-weight="500" style="font-size:50px">140</text></g><path d="M462 22L588 178M588 22L462 178" stroke="var(--red)" stroke-width="6" stroke-linecap="round" fill="none" aria-hidden="true" data-at="u2!" data-fx="fade" />
list plain
- @u2b The second 140 is __@u2c=yellow rejected__
- @u3 So nothing is __@u3b posted two times__
--- @n0
# What if a bank __@ti3=yellow just stops sending__?
[left 42]
image ordered-not-arrived 1:1 w=480
[right]
list plain
- @n2 No next file, so __@n2b=yellow no gap to notice__
- @n3 So you also need __@n3b a schedule__: // when is each file due?
- @n4 And __@n4b an alert__ when it is late
- @n5 Polar Inc.'s new alert __@n5b does that part__
--- @ts
# A computer does this check, so __@ti4 test each case once__
[left 42]
image test-once-machine 1:1 w=480
[right]
list plain
- @ts1 Send a file __@ts1b with a gap__ before it
- @ts2 Send the same file __@ts2b twice__
- @ts3 Enough, if changes to the program // were __@ts3b controlled all year__
```

What would've caught it? One good control is to number the files. Each bank counts its own. [g1] So if 142 comes in right after 140, [g2] there's [ti1] a gap, [g3] and 142 waits until somebody [g3b] finds 141. [u1] It works on a file that [ti2] comes twice, too. [u2] The second 140 [u2b] gets [u2c] rejected, [u3] so nobody's transactions are [u3b] posted two times. But there's something it can't see. [n0] Say that a bank [ti3] just stops sending, like the one in July. [n2] No next file ever comes, so there's [n2b] no gap to notice. [n3] That's why you also need [n3b] a schedule that says when each file's due, [n4] and [n4b] an alert when it's late. [n5] The alert that Polar added [n5b] does that part. [pause 0.8] [ts] And how would you test a check like that one? A computer does it, so you [ti4] test each case once. [ts1] You send in a file [ts1b] with a gap before it, [ts2] and you send in the same file [ts2b] twice. [ts3] That's enough, as long as changes to the program [ts3b] were controlled all year.

## A test that nobody ran (restore)

```screen
# There are __@ti1 three criteria__ for availability
cards h=210
- @a1 ![tank-almost-full] A1.1 ;; Is there __@a1b enough capacity__?
- @a2 ![disaster-hot-site] A1.2 ;; Are there __@a2b backups__, // and a place to recover?
- @a3 ![restore-test] A1.3 ;; __@a3b Did anybody try it__?
--- @rq
# Polar Inc. tries it __@ti2 every quarter__
[left 42]
image restore-test 1:1 w=500
[right]
list numbers
- @rq1 __@rq1b Restore__ a database from the backup
- @rq2 __@rq2b Check__ that it is all there
- @rq3 The director __@rq3b signs the record__
--- @qs
# One of the four tests has __@ti3=yellow no record__
svg h=310
<text x="0" y="36" class="ax">January to March</text><rect x="0" y="64" width="340" height="230" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="28" y="118">Restore test</text><path class="gr" d="M28 156H312M28 186H240M28 268H312" fill="none" /><path transform="translate(40 258) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p1" data-fx="fade" /><text x="396" y="36" class="ax">April to June</text><rect x="396" y="64" width="340" height="230" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="424" y="118">Restore test</text><path class="gr" d="M424 156H708M424 186H636M424 268H708" fill="none" /><rect x="396" y="64" width="340" height="230" rx="10" fill="#ffffff" stroke="var(--red)" stroke-width="5" data-at="p2!" data-fx="pop" /><text data-at="p2!" data-fx="fade" x="566" y="192" text-anchor="middle" font-weight="500" fill="var(--red)">No record</text><text x="792" y="36" class="ax">July to September</text><rect x="792" y="64" width="340" height="230" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="820" y="118">Restore test</text><path class="gr" d="M820 156H1104M820 186H1032M820 268H1104" fill="none" /><path transform="translate(832 258) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p3" data-fx="fade" /><text x="1188" y="36" class="ax">October to December</text><rect x="1188" y="64" width="340" height="230" rx="10" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1216" y="118">Restore test</text><path class="gr" d="M1216 156H1500M1216 186H1428M1216 268H1500" fill="none" /><path transform="translate(1228 258) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p3+0.5" data-fx="fade" />
list plain
- @one 1 missing __@oneb=yellow in 4__
--- @yy
# A bigger test, and __@ti4=yellow nobody wrote it down__
[left 42]
image disaster-hot-site 1:1 w=480
[right]
list plain
- @wh That spring: __@whb a new backup tool__
- @wi They had done __@wib a bigger test in May__, // and counted that one
--- @wj
# Which kind of failure is __@ti5 that__?
fork
- @wj Would it be enough, if it always worked? | No > A design deficiency
- (no) @wk __@wjc Yes__. Did it work every time? | @wjn No > __@wjb* An operating deviation__
- (end) Neither one
text @od 1 miss in a quarterly control is __@odb=yellow too many__: // it did not __@oeb operate effectively__
```

Now the second control. This one's about availability, and there are [ti1] three criteria for that. [a1] {A1.1|A one point one} asks if there's [a1b] enough capacity. [a2] {A1.2|A one point two} asks if there are [a2b] backups, and somewhere to recover. [a3] And {A1.3|A one point three} asks if [a3b] anybody tried it. Did you test the recovery plan, and can you really restore from those backups? For that, [rq] Polar [rq1] [rq1b] restores a database [ti2] every quarter, [rq2] [rq2b] checks it, [rq3] and the director [rq3b] signs the record.

[qs] You pick two quarters. [p1] The first one's there, and it's signed. [p2] And the second one isn't. There's [ti3] no record at all. So you look at the other two, [p3] and they're both fine. [one] One missing [oneb] in four. [yy] Why? [wh] That spring, they were moving to [whb] a new backup tool. [wi] They'd already done [wib] a bigger test in May, so the team counted that one, and [ti4] nobody wrote it down. [wj] The control's good, [wk] [wjc] and one quarter, [wjn] it wasn't done. That's [ti5] [wjb] an operating deviation. [od] And for a quarterly control, one miss is [odb] too many. So this control did not [oeb] operate effectively.

## A failed test, and a clean opinion (met)

```screen
# Is there __@ti1 a second control__ for the same criterion?
[left 52]
stack max=240 The promise: 4 hours
- @ex green 190 3 h 10 min ;; All 6 databases
- @lf gray 50 50 min ;; To spare
[right]
list plain
- @dr The __@drb yearly exercise__, on May 17
- @dr2 __@dr2b All 6 databases__, from the backups
- @ex In __@exb 3 hours 10 minutes__
- @lf 50 minutes __@lfb to spare__
--- @o1
# Can the exercise __@ti2 count__?
stairs
- @o2 Is it in the // __@o2b description__? | No > It doesn't count
- @o5 Was it __@o5b tested__, // and did it work? | No > It doesn't count
- @o3 Did it come // __@o3b in time__? | No > It doesn't count
- @o6 (end) A1.3 // __@o6b is met__
--- @rr
# An exception, and still __@ti3 a clean opinion__
doc In the report, for criterion A1.3
- @s1 Exception noted. For ==@s2 1 of the 4 quarters tested==, no restore test was performed.
- @s3 Opinion on how the controls operated | __@s3b* Unmodified__
list plain
- @s4 The result __@s4b=yellow doesn't explain it away__
- @s6 Only __@s6b the opinion__ shows that the criterion was met
```

Is the criterion met anyway? You look at every control that Polar has for it, and there's [ti1] a second one. [dr] Once a year, Polar runs [drb] a full exercise. On May 17, it restored [dr2] [dr2b] all six of its databases from the backups. [ex] It took [exb] three hours and ten minutes. The promise is four hours, [lf] so it had [lfb] 50 minutes to spare. [o1] Can that [ti2] count? [o2] It's in [o2b] the description, [o5] you [o5b] tested it by itself, and it worked. [o3] And it came [o3b] in time, in the very quarter with the missing test. So recovery was tested in every quarter, [o6] and {A1.3|A one point three} [o6b] is met.

[rr] [s1] The report still says it. "Exception noted. [s2] For one of the four quarters tested, no restore test was performed." [s3] And the opinion is [ti3] [s3b] unmodified. [s4] But the result [s4b] doesn't explain it away. It doesn't say that the exercise made up for it. [s6] That the criterion was met only shows [s6b] in the opinion.

## The alarm that rings too late (full)

```screen
# An alarm that always rings, __@ti1=yellow but rings too late__
[left 42]
image tank-almost-full 1:1 w=480
[right]
list plain
- @k1 A1.1: __@k1b enough room__ for the customers' data
- @k2 The alarm rings at ((@k2b=black 70 percent)) full
- @k3 In a busy week, another ((@k3b=black 3 percent)) // of the space fills up every day
--- @kk
# Is that enough time? __@ti2=yellow 2 days short__
svg h=340
<text data-at="kb!" data-fx="fade" x="0" y="40"><tspan font-weight="500">30 percent left,</tspan> and 3 a day</text><g transform="translate(0 90)"><text x="0" y="52" hl="k4">The warning</text><bar x="420" y="4" width="800" height="72" class="gray" data-at="k4" data-fx="grow" /><text data-at="k4!+0.4" data-fx="fade" x="1244" y="54" font-weight="500">10 days</text>
<text x="0" y="172" hl="k5">New storage</text><bar x="420" y="124" width="960" height="72" class="green" data-at="k5" data-fx="grow" /><text data-at="k5!+0.4" data-fx="fade" x="1404" y="174" font-weight="500">12 days</text></g>
list plain
- @k6 Every alarm rang on time, and it is still __@k6b* a design deficiency__
```

One more, from the first of those three criteria, because it's easy to miss. [ti1] Polar [k1] has to have [k1b] enough room for its customers' data. [k2] So an alarm rings when the storage is [k2b] 70 percent full. [k3] In a busy week, [k3b] another three percent of the space fills up every day. [kk] [kb] So there's 30 percent left when it rings, and that's [k4] ten days of warning. [k5] But it takes 12 days to get new storage and set it up. [k6] So every alarm can ring on time, and somebody can answer every one, and the storage still fills up [ti2] two days too soon. That's [k6b] a design deficiency.

## The two of them together (recap)

```screen
# The test result and the opinion are __@ti1 two different things__
table  | The bank file | The restore test
- @z1 The test found | @z1a __@z1b No exceptions__ | @z1c __@z1d=yellow 1 missing in 4__
- @z2 The kind of problem | @z2a __@z2b=yellow Bad design__ | @z2c A bad day
- @z3 Anything else in time? | @z3a __@z3b=yellow No__ | @z3c __@z3d Yes__, the exercise
- @z4 The opinion | @z4 __@z4b=yellow* Qualified__ | @z5 __@z5b* Unmodified__
text @z6 Ask whether __@z6b* the criterion was met__
```

Put the two side by side. [z1] [z1a] The import check had [z1b] a clean test. [z1c] The restore had [z1d] one missing. [z2] [z2a] One's [z2b] bad design, [z2c] and the other's a bad day. [z3] Then the question that decides it. Did anything else do the job, in time? [z3a] For the bank files, [z3b] no. [z3c] For the restore, [z3d] yes. [z4] So the clean test ended in [z4b] a qualified opinion, [z5] and the failed test ended in [z5b] a clean one. [ti1] You don't get the opinion from the test results. [z6] You get it by asking whether [z6b] the criterion was met.

## Where to go next (outro)

[links] So a clean test can hide a hole, and a failed one can still end well. Always ask what the control never looks at. [next] In the next video, 25 people leave Polar, and one month goes very wrong.
