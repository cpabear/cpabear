---
number: 1.6
title: Stop the bad record: // edit checks and // run-to-run totals
subtitle: Six ways to stop a mistake going in, and how to notice a loss
bear: checklist
spoken: shine
links: Enterprise and Accounting Information Systems: the chapter, its practice questions, and a simulation
years: as recorded
---

## The files that were too big (hook)

```screen
# Two questions __@ti1 about every record__
buckets h=250
- @k1 ![schema-inspection] Is each record __@k1b right?__ ;; __@k1c* Edit checks__
- @k2 ![baton-relay-count] Are they __@k2b all still here?__ ;; __@k2c* Run-to-run totals__
--- @phe
# Public Health England __@ti2=yellow left some cases out__
[left 40]
image bar-chart 1:1 w=440
[right]
list plain
- @a1 Every day, it counted __@a1b new cases of COVID__
- @a2 __@a2b October 2020:__ some were missing
--- @f1
# Some files __@f2b=yellow were too big to load__
svg h=540
<rect x="690" y="0" width="56" height="120" fill="var(--ahead)" data-at="f1b" data-fx="fade" /><rect x="690" y="240" width="56" height="140" fill="var(--ahead)" data-at="f1b" data-fx="fade" />
<g data-at="f1" data-fx="fade"><icon name="file-text" x="110" y="136" size="88" /><icon name="file-text" x="260" y="136" size="88" /></g><text x="186" y="290" text-anchor="middle" data-at="f1" hl="f1c">Files of test results</text>
<road y="180" from="770" to="1180" class="green" data-at="f1a" /><g data-at="f1a" data-fx="fade"><icon name="chart-column" x="1340" y="114" size="120" /></g><text x="1340" y="290" text-anchor="middle" data-at="f1a" hl="f1d">The daily count</text>
<text x="718" y="440" text-anchor="middle" data-at="f1b" hl="f1e">The biggest file that it takes</text>
<g data-at="f2" data-fx="fade" data-hide="1"><icon name="file-text" x="510" y="38" size="290" class="green" /></g><g data-at="f2c" data-fx="fade" data-hide="1"><circle cx="618" cy="60" r="32" fill="var(--quiet)" /><path d="M605.8 47.8L630.2 72.2M630.2 47.8L605.8 72.2" stroke="#ffffff" stroke-width="6.4" stroke-linecap="round" /></g><text x="718" y="510" text-anchor="middle" data-at="f2!" hl="f2c=yellow">Some of the files were bigger</text>
--- @num
# One step lost them, __@st* between the files and the count__
[left 38]
big __@num2* 15,841__ cases left out
text @dat September 25 to // October 2, 2020
[right]
list plain
- @ppl People still got __@ppl2 their own results__
- @cnt But the cases __@cnt2=yellow were not in the daily totals__
--- @two
# A record can let you down __@ti3 in two ways__
buckets h=250
- @w1 ![invoice-keying-clerk] It is __@w1b=yellow wrong when it goes in__
- @w2 ![numbered-parcels-gap] It is right, and __@w2b=yellow gets lost on the way__
```

Every system that handles records has to answer [ti1] two questions about them. [k1] Is each record [k1b] right? That's the job of [k1c] edit checks. [k2] And are they [k2b] all still here? That's the job of [k2c] run-to-run totals. Here's what can happen when nobody asks the second one. [pause 0.8] [phe] Every day, [a1] Public Health England reported how many [a1b] new cases of {COVID|Covid} there were. And in [a2] [a2b] October 2020, it found that [ti2] some had been left out. [f1] The [f1c] test results came in as files, and [f1a] an automatic process [f1d] loaded them into the systems that did the counting. [f1b] That process would only take a file [f1e] up to a certain size. [f2] And some of the files with positive results [f2c] were bigger [f2b] than that. [num] So [num2] 15,841 cases, [dat] from about a week, weren't in the daily totals. [ppl] The people who'd been tested still [ppl2] got their own results. [cnt] The trouble was [cnt2] in one step, [st] between the files and the count. [two] So a record can let you down [ti3] in two ways. [w1] It can be [w1b] wrong when it goes in, [w2] or it can be right, and [w2b] get lost on the way. [title] In this video, we'll catch both. First, [screen] six bad entries on one screen, and then [runs] one time card that goes missing in the middle of a payroll.

## Six bad fields (screen)

```screen
# Check each box __@ed while somebody is typing__
svg h=650
<rect x="0" y="0" width="860" height="636" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="68" font-weight="500">New order</text><text x="816" y="68" text-anchor="end" class="ax">Bear Co.</text>
<text x="44" y="158" class="ax">Customer number</text><text x="478" y="158">42136</text><path class="gr" d="M478 180H816" />
<text x="44" y="248" class="ax">State</text><text x="478" y="248">ZX</text><path class="gr" d="M478 270H816" />
<text x="44" y="338" class="ax">Quantity</text><text x="478" y="338">5,000</text><path class="gr" d="M478 360H816" />
<text x="44" y="428" class="ax">Delivery date</text><path class="gr" d="M478 450H816" />
<text x="44" y="518" class="ax">Their order number</text><text x="478" y="518">3318</text><path class="gr" d="M478 540H816" />
<text x="44" y="608" class="ax">Freight</text><text x="478" y="608">$4,800</text><path class="gr" d="M478 630H816" />
<g data-at="ec" data-fx="fade" data-hide="1"><text x="930" y="158" font-weight="500" hl="ec*">Edit checks</text></g><g data-at="ec2" data-fx="fade" data-hide="1"><text x="930" y="210" class="ax">The program looks at each</text><text x="930" y="256" class="ax">box before it saves</text></g><g data-at="bad" data-fx="fade" data-hide="1"><text x="930" y="338" hl="bad=yellow">Every box here has a problem</text></g>
--- @one
# __@d1 Check digit__ and __@d2 validity check__
svg h=650
<rect x="0" y="0" width="860" height="636" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="68" font-weight="500">New order</text><text x="816" y="68" text-anchor="end" class="ax">Bear Co.</text>
<rect data-at="c1b" data-fx="sweep" x="575" y="149" width="27" height="16" fill="var(--marker)" /><rect data-at="c1c" data-fx="sweep" x="476" y="149" width="97" height="16" fill="var(--building)" />
<text x="44" y="158" class="ax" hl="c1">Customer number</text><text x="478" y="158">42136</text><path class="gr" d="M478 180H816" />
<g data-at="n1" data-fx="fade" data-hide="1"><text x="930" y="138" font-weight="500" hl="n1">Check digit</text></g><g data-at="e1" data-fx="fade" data-hide="1"><text x="930" y="186" class="ax">The last digit doesn't fit</text></g>
<rect data-at="c2" data-fx="sweep" x="472" y="239" width="60" height="16" fill="var(--marker)" />
<text x="44" y="248" class="ax">State</text><text x="478" y="248">ZX</text><path class="gr" d="M478 270H816" />
<g data-at="n2" data-fx="fade" data-hide="1"><text x="930" y="228" font-weight="500" hl="n2">Validity check</text></g><g data-at="e2" data-fx="fade" data-hide="1"><text x="930" y="276" class="ax">Not on the list of states</text></g>
<text x="44" y="338" class="ax">Quantity</text><text x="478" y="338">5,000</text><path class="gr" d="M478 360H816" />
<text x="44" y="428" class="ax">Delivery date</text><path class="gr" d="M478 450H816" />
<text x="44" y="518" class="ax">Their order number</text><text x="478" y="518">3318</text><path class="gr" d="M478 540H816" />
<text x="44" y="608" class="ax">Freight</text><text x="478" y="608">$4,800</text><path class="gr" d="M478 630H816" />
--- @c3
# __@d3 Limit check__ and __@d4 completeness check__
svg h=650
<rect x="0" y="0" width="860" height="636" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="68" font-weight="500">New order</text><text x="816" y="68" text-anchor="end" class="ax">Bear Co.</text>
<text x="44" y="158" class="ax">Customer number</text><text x="478" y="158">42136</text><path class="gr" d="M478 180H816" />
<text x="930" y="158" class="ax">Check digit</text>
<text x="44" y="248" class="ax">State</text><text x="478" y="248">ZX</text><path class="gr" d="M478 270H816" />
<text x="930" y="248" class="ax">Validity check</text>
<rect data-at="c3" data-fx="sweep" x="472" y="329" width="124" height="16" fill="var(--marker)" />
<text x="44" y="338" class="ax">Quantity</text><text x="478" y="338">5,000</text><path class="gr" d="M478 360H816" />
<g data-at="n3" data-fx="fade" data-hide="1"><text x="930" y="318" font-weight="500" hl="n3">Limit check</text></g><g data-at="e3" data-fx="fade" data-hide="1"><text x="930" y="366" class="ax">Or range check. The most is 500</text></g>
<rect data-at="c4" data-fx="sweep" x="472" y="419" width="180" height="16" fill="var(--marker)" />
<text x="44" y="428" class="ax">Delivery date</text><path class="gr" d="M478 450H816" />
<g data-at="n4" data-fx="fade" data-hide="1"><text x="930" y="408" font-weight="500" hl="n4">Completeness check</text></g><g data-at="e4" data-fx="fade" data-hide="1"><text x="930" y="456" class="ax">Won't save while it is empty</text></g>
<text x="44" y="518" class="ax">Their order number</text><text x="478" y="518">3318</text><path class="gr" d="M478 540H816" />
<text x="44" y="608" class="ax">Freight</text><text x="478" y="608">$4,800</text><path class="gr" d="M478 630H816" />
--- @c5
# __@d5 Duplicate check__ and __@d6 reasonableness check__
svg h=650
<rect x="0" y="0" width="860" height="636" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="68" font-weight="500">New order</text><text x="816" y="68" text-anchor="end" class="ax">Bear Co.</text>
<text x="44" y="158" class="ax">Customer number</text><text x="478" y="158">42136</text><path class="gr" d="M478 180H816" />
<text x="930" y="158" class="ax">Check digit</text>
<text x="44" y="248" class="ax">State</text><text x="478" y="248">ZX</text><path class="gr" d="M478 270H816" />
<text x="930" y="248" class="ax">Validity check</text>
<text x="44" y="338" class="ax">Quantity</text><text x="478" y="338">5,000</text><path class="gr" d="M478 360H816" />
<text x="930" y="338" class="ax">Limit check</text>
<text x="44" y="428" class="ax">Delivery date</text><path class="gr" d="M478 450H816" />
<text x="930" y="428" class="ax">Completeness check</text>
<rect data-at="c5" data-fx="sweep" x="472" y="509" width="100" height="16" fill="var(--marker)" />
<text x="44" y="518" class="ax">Their order number</text><text x="478" y="518">3318</text><path class="gr" d="M478 540H816" />
<g data-at="n5" data-fx="fade" data-hide="1"><text x="930" y="498" font-weight="500" hl="n5">Duplicate check</text></g><g data-at="e5" data-fx="fade" data-hide="1"><text x="930" y="546" class="ax">3318 is already in the system</text></g>
<rect data-at="c6" data-fx="sweep" x="472" y="599" width="146" height="16" fill="var(--marker)" />
<text x="44" y="608" class="ax">Freight</text><text x="478" y="608">$4,800</text><path class="gr" d="M478 630H816" />
<g data-at="n6" data-fx="fade" data-hide="1"><text x="930" y="588" font-weight="500" hl="n6">Reasonableness check</text></g><g data-at="e6" data-fx="fade" data-hide="1"><text x="930" y="636" class="ax">This customer usually pays $60</text></g>
--- @again
# Two of them __@ag2 can run again later__
[left 40]
image min-max-gate 1:1 w=480
[right]
text @ag3 Limit check, and reasonableness check
list plain
- @ag4 On the way in, they are __@ag4b input controls__
- @ag5 Run again later, they are __@ag5b processing controls__
--- @fail
# What happens to a record __@fl that fails?__
buckets h=250
- @x1 ![typing] Typed on a screen ;; Fix it __@x1b on the spot__
- @x2 ![triage-sorting] Sent in a file ;; It waits on __@x2b an error list__
text @x3 Once it is fixed, it goes __@x3b* through the same checks again__
```

Let's start with one record, while somebody's [ed] still typing it. [ec2] The program looks at each box before it saves anything. Those looks are called [ec] edit checks, and there are six to know. Here's a new order on Bear's screen. [bad] And every box on it has a problem. [pause 1.5] [one] Start with [c1] the customer number. Its [c1b] last digit is worked out from [c1c] the other four, with a formula. Somebody swapped two of them, so [e1] the last one doesn't fit. [n1] That's [d1] a check digit. [c2] Then the state. There's no state called {ZX|Z X}. [n2] A [d2] validity check [e2] compares it with a list, and it isn't there. [c3] The quantity is 5,000, and [e3] the most that anybody can enter is 500. [n3] That's [d3] a limit check, and some people call it a range check. [c4] The delivery date's empty. [n4] A [d4] completeness check [e4] won't save the order until it's filled in. [c5] This customer [e5] already sent us an order with that number. [n5] So [d5] a duplicate check turns the second one away. [c6] And the freight is $4,800. The system allows that much, because some orders are huge. But [e6] this customer's orders usually ship for about $60. [n6] A [d6] reasonableness check asks whether it makes sense for this customer. [again] A program can run [ag3] a limit check or a reasonableness check [ag2] again later, so you'll [ag4] [ag4b] also see both of them listed [ag5] with [ag5b] the controls over processing. [pause 0.8] [fail] So what happens to a record [fl] that fails? [x1] If somebody's at the screen, they fix it [x1b] on the spot. [x2] If it came in a file, it goes on [x2b] an error list, and somebody has to work through that list. [x3] And once it's fixed, it goes [x3b] through the same checks again, because people make mistakes when they fix things too.

## Two that people mix up (mix)

```screen
# A validity check only asks, __@ti1=yellow is it on the list?__
svg h=490
<text x="0" y="40" class="ax">The right number</text><text x="560" y="40" class="ax">What the clerk typed</text>
<g data-at="v1" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="170" style="font-size:84px">4123</text></g></g><g data-at="v1b" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="560" y="170" style="font-size:84px">4213</text></g></g>
<text x="0" y="316" font-weight="500" data-at="v1n">Validity check</text><text x="560" y="316" font-weight="500" data-at="v1r" hl="v1r=yellow">Goes through</text><text x="560" y="372" class="ax" data-at="v1r" hl="v1w=yellow">It is another customer's number</text>
<text x="560" y="470" data-at="v1y" hl="v1z=yellow">The wrong company gets the order</text>
--- @v2
# A check digit __@ti2 catches the swap__
svg h=420
<text x="0" y="40" class="ax">The right number</text><text x="560" y="40" class="ax">What the clerk typed</text>
<g data-at="v2" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="170" style="font-size:84px">4123<tspan style="fill:var(--green-text)" font-weight="500">6</tspan></text></g></g><g data-at="v2b" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="560" y="170" style="font-size:84px">4213<tspan style="fill:var(--text)" font-weight="500">6</tspan></text></g></g>
<text x="0" y="316" font-weight="500" data-at="v2n">Check digit</text><text x="560" y="316" font-weight="500" data-at="v2r" hl="v2r">Stopped</text><text x="560" y="372" class="ax" data-at="v2r" hl="v2w">4213 should end in 5, not 6</text>
--- @v3
# The wrong customer __@ti3=yellow passes every check__
svg h=420
<text x="0" y="40" class="ax">The right number</text><text x="560" y="40" class="ax">What the clerk typed</text>
<g data-at="v3" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="170" style="font-size:84px">4123<tspan style="fill:var(--green-text)" font-weight="500">6</tspan></text></g></g><g data-at="v3b" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="560" y="170" style="font-size:84px">5108<tspan style="fill:var(--text)" font-weight="500">6</tspan></text></g></g>
<text x="0" y="316" font-weight="500" data-at="v3n">Every check</text><text x="560" y="316" font-weight="500" data-at="v3r" hl="v3r=yellow">Goes through</text><text x="560" y="372" class="ax" data-at="v3r" hl="v3w">It is real, and the last digit fits</text>
--- @v5
# No check can see __@v6=yellow a record that isn't there__
[left 46]
image numbered-parcels-gap 1:1 w=560
[right]
text @v7 They only stop __@v7b what they can see__
```

The first two are easy to mix up, so let's go back to that customer number. [v1n] Say that Bear's numbers had only four digits, and no check digit. [v1] The customer is {4123|four one two three}, and [v1b] the clerk types {4213|four two one three}. [ti1] Is that on the list? [v1r] It is. [v1w] It's somebody else. So the validity check says it's fine, [v1y] and [v1z] the wrong company gets the order. [v2] Now say that [v2n] every number gets a check digit on the end. [v2b] The clerk makes the same swap, but {4213|four two one three} [v2w] should end in 5, and this one ends in 6. [v2r] So [ti2] it stops. A swap like that almost never gets past the formula. [v3] But what if the clerk [v3b] picks the wrong customer altogether? [v3n] It's a real number, and [v3r] [v3w] the last digit fits. [ti3] Every check says yes. [v5] So [v7] these checks only stop [v7b] what they can see. And there's one thing that none of them can see, and that's [v6] a record that isn't there.

## Add up the stack (batch)

```screen
# Now count the whole stack: __@bt* batch totals__
[left 36]
image sum-of-employee-cards 1:1 w=460
[right]
text @b0 Before typing, add it up __@b0b three ways__
list numbers
- @b1 __@b1b Record count__ ;; How many cards?
- @b2 __@b2b Control total__ ;; A sum that means something, // like __@b2c the hours__
- @b3 __@b3b Hash total__ ;; A sum that means nothing, // like __@b3c the employee numbers__
--- @four
# Four time cards, __@fr and one typed wrong__
table Employee number | On the card | Typed | Hours
- @g1 First card | 1042 | 1042 | 40
- @g2 Second card | __@g2b 1187__ | __@g2c=yellow* 1178__ | 38
- @g3 Third card | 1203 | 1203 | 40
- @g4 Fourth card | 1256 | 1256 | 42
--- @sums
# Only the hash total __@hs notices it__
table Batch total | Before typing | After typing
- @h1 Record count | __@h1b 4__ | __@h1c 4__
- @h2 Control total, the hours | __@h2b 160__ | __@h2c 160__
- @h3 Hash total, employee numbers | __@h3b 4,688__ | __@h3c=yellow* 4,679__
text @h4 The hours were about to go to __@h4b=yellow the wrong employee__
```

So besides the boxes, you check [bt] the whole stack. You met batch totals in AUD, so this is a quick reminder. [b0] Before anybody types a batch of time cards, somebody adds it up [b0b] in three ways. [b1] [b1b] A record count is how many cards there are. [b2] [b2b] A control total adds up something that matters, like [b2c] the hours. [b3] And [b3b] a hash total adds up something that doesn't, like [b3c] the employee numbers. Nobody needs that sum. So why bother? [four] Here are four cards. [g1] The first number is typed right. [g2] The second one is [g2b] {1187|one one eight seven}, and the clerk [fr] types [g2c] {1178|one one seven eight}. [g3] The third one's fine, [g4] and so is the fourth. [sums] Now the system adds up what was typed. [h1] There were [h1b] 4 cards before, and there are [h1c] 4 now. [h2] The hours were [h2b] 160, and they're [h2c] still 160. [h3] But the hash total was [h3b] 4,688, and now it's [h3c] 4,679. [hs] It's the only one that noticed. [h4] Somebody's hours were about to go to [h4b] the wrong employee.

## One missing card (runs)

```screen
# Bear Co.'s payroll, __@ti1 in three runs__
svg h=430
<g data-at="r1" data-fx="fade"><picture name="hourjar" x="190" y="170" width="190" height="170" /></g><text x="190" y="232" text-anchor="middle" font-weight="500" data-at="r1">Time entry</text>
<g data-at="r2" data-fx="fade"><picture name="calculator-tape" x="790" y="170" width="190" height="170" /></g><text x="790" y="232" text-anchor="middle" font-weight="500" data-at="r2">Pay calculation</text>
<g data-at="r3" data-fx="fade"><picture name="ledger" x="1390" y="170" width="190" height="170" /></g><text x="1390" y="232" text-anchor="middle" font-weight="500" data-at="r3">Posting</text>
<road y="90" from="320" to="660" class="green" data-at="r2" /><road y="90" from="920" to="1260" class="green" data-at="r3" />
<text x="190" y="284" text-anchor="middle" class="ax" data-at="r1">The cards go in</text><text x="790" y="284" text-anchor="middle" class="ax" data-at="r2">The system works out the pay</text><text x="1390" y="284" text-anchor="middle" class="ax" data-at="r3">It goes in the ledger</text>
--- @t1
# The totals are handed __@ti2 from run to run__
svg h=560
<g><picture name="hourjar" x="190" y="170" width="190" height="170" /></g><text x="190" y="232" text-anchor="middle" font-weight="500">Time entry</text>
<g><picture name="calculator-tape" x="790" y="170" width="190" height="170" /></g><text x="790" y="232" text-anchor="middle" font-weight="500">Pay calculation</text>
<g><picture name="ledger" x="1390" y="170" width="190" height="170" /></g><text x="1390" y="232" text-anchor="middle" font-weight="500">Posting</text>
<road y="90" from="320" to="660" class="green" data-at="han" /><road y="90" from="920" to="1260" data-at="t1" />
<text x="190" y="330" text-anchor="middle" class="ax" data-at="t1">Ends with</text><text x="190" y="390" text-anchor="middle" data-at="t1" hl="t1a">310 cards</text><text x="190" y="446" text-anchor="middle" data-at="t1" hl="t1b">12,480 hours</text>
<text x="790" y="330" text-anchor="middle" class="ax" data-at="t2!">Starts with</text><text x="790" y="390" text-anchor="middle" data-at="t2a!" hl="t2a=yellow">309 cards</text><text x="790" y="446" text-anchor="middle" data-at="t2b!" hl="t2b=yellow">12,440 hours</text>
--- @t3
# One card __@ti3=yellow never arrived__
[left 64]
table Totals | Cards | Hours
- @j1 Time entry ended with | 310 | 12,480
- @j2 Pay calculation started with | 309 | 12,440
- @j3 (total) Missing | ((@j3a 1)) | ((@j3b 40))
text @t4 Payroll __@t4b stops here__, until they find it
[right]
image file-that-never-came 1:1 w=420
--- @t5
# That is a __@ti4* run-to-run total__
buckets h=230
- @t6 ![sum-of-employee-cards] Batch total ;; Checks what goes in, // __@t6b at the start__
- @t7 ![baton-relay-count] Run-to-run total ;; Checks __@t7b every step after that__, // and shows __@t7c which one lost it__
text @t8 Without it, the second run works perfectly, __@t8b=yellow on 309 cards__
--- @back
# The same check __@bk1 fits the first story__
svg h=420
<g data-at="z1" data-fx="fade"><picture name="filing-pile" x="240" y="260" width="250" height="240" /></g><text x="240" y="340" text-anchor="middle" data-at="z1" hl="z1b">Cases in the files</text>
<g data-at="z3" data-fx="fade"><picture name="magnifier" x="790" y="230" width="190" height="180" /></g><text x="790" y="340" text-anchor="middle" font-weight="500" data-at="z3" hl="z3b">Compare them</text>
<g data-at="z2" data-fx="fade"><picture name="bar-chart" x="1340" y="260" width="250" height="240" /></g><text x="1340" y="340" text-anchor="middle" data-at="z2" hl="z2b">Cases in the count</text>
```

Bear Co. does its payroll [ti1] in three runs. [r1] First, the time cards go in. [r2] Then the system works out the pay. [r3] And then it posts to the ledger. [t1] The first run finishes with [t1a] 310 cards, and [t1b] 12,480 hours. It writes those two numbers down, and [ti2] [han] hands them on. [t2] The second run counts what it got before it does anything. It's got [t2a] 309 cards, and [t2b] 12,440 hours. What's missing? [pause 1.5] [t3] [j1] [j2] [j3] [j3a] One card, with [j3b] 40 hours on it. [ti3] Somebody was about to not get paid. [t4] So payroll [t4b] stops there, and nothing gets posted until they find it. [t5] That's [ti4] a run-to-run total. [t6] The batch total that you learned in AUD checks what went in [t6b] at the start. [t7] This one's carried [t7b] all the way through, so it notices a loss in the middle, and it tells you [t7c] which step lost it. [t8] Without it, the second run would've worked perfectly, [t8b] on 309 cards. [pause 0.8] [back] Now [bk1] think back to those test results in England. [z1] Count [z1b] the cases in the files. [z2] Count [z2b] the cases that got loaded. [z3] And [z3b] compare the two. It's the same check.

## Gaps in the numbers (sequence)

```screen
# A sequence check __@ti1 looks for gaps and repeats__
[left 56]
doc Sequence report ;; Bear Co.'s paychecks, this week
- @s1 First number | __@s1a 5041__
- @s1+0.3 Last number | __@s1b 5351__
- @s2 Missing | __@s2b=yellow* 5107__
- @s3 Used twice | __@s3b None__
[right]
image numbered-parcels-gap 1:1 w=460
--- @why
# 5107 is missing. __@wy What happened to it?__
[left 40]
image magnifier 1:1 w=440
[right]
list
- @s4 It was __@s4b voided__
- @s5 It was __@s5b lost__
- @s6 __@s6b=yellow Somebody has it__
text @s8 The report only tells you __@s8b to go and look__
--- @s7
# It works __@ti3 for other numbered papers too__
buckets h=250
- @s9 ![delivery-truck] A gap in the shipping documents ;; Something went out, and // maybe __@s9b=yellow nobody billed for it__
- @s10 ![no-review] A report that nobody follows up ;; It __@s10b=yellow isn't much of a control__
```

There's another way to find something that isn't there, if your records are numbered. [s1] Bear's paychecks run from [s1a] 5041 to [s1b] 5351. A sequence check goes down the numbers, and [ti1] looks for gaps and repeats. [s2] [s2b] 5107 is missing. [s3] And [s3b] nothing's there twice. [why] So [wy] what happened to it? [s4] It might have been [s4b] voided. [s5] It might be [s5b] lost. [s6] Or [s6b] somebody might have it. [s8] The report can't tell you that. It can only tell you [s8b] to go and look. [s7] It works [ti3] for other papers too. [s9] If there's a gap in the shipping documents, you might've sent something out and [s9b] never billed for it. [s10] But if the report comes out every week, and nobody follows it up, it [s10b] isn't much of a control.

## What comes out (output)

```screen
# Payroll is finished. __@three Three things to ask__
[left 42]
image pay-stubs 1:1 w=500
[right]
big @oo __@oo2* Output controls__
text @oo Checks on __@three+0.6 what comes out__
--- @o1
# First: __@ti1 is it all there?__
[left 60]
table This week's payroll | Employees
- @o1a Pay calculation run | __@o1b 310__
- @o1c Payroll register | __@o1d 310__
- @o1e Paychecks | __@o1f 310__
text @o1g All three __@o1h should agree__
[right]
image checklist 1:1 w=400
--- @o2
# Second: __@ti2 does it look right?__
[left 54]
doc Payroll register ;; Bear Co.
- @p1 Ana, rate per hour | $44
- @p2 Jordan, rate per hour | __@p2b=yellow* $470__
- @p3 Priya, rate per hour | $51
[right]
list plain
- @q1 It should say __@q1b $47__
- @q2 __@q2b=yellow Every total still agrees__
- @q3 So __@q3b a person has to read it__
--- @o3
# Third: __@ti3 who can see it?__
[left 38]
image payslips-sealed 1:1 w=460
[right]
list plain
- @u1 Not __@u1b=yellow on a shared printer__
- @u2 Only __@u2b a short list of people__
- @u3 A record of __@u3b who opened it__
- @u4 Kept as long as it has to be, __@u4b then destroyed__
```

Now they've found the card, and payroll's finished. There are still [three] three things to ask about what comes out, and those checks are called [oo] [oo2] output controls. [o1] First, [ti1] is it all there? [o1a] The run worked out the pay for [o1b] 310 people. [o1c] The payroll register is the list of everybody's pay, so it should have [o1d] 310 lines. [o1e] And there should be [o1f] 310 paychecks. [o1g] You compare them, and [o1h] all three should agree. [o2] Second, [ti2] does it look right? [p1] [p2] [p3] Say that Jordan's rate was typed as [p2b] $470 an hour, [q1] instead of [q1b] $47. [q2] [q2b] Every total still agrees, because it's the same mistake all the way through. [q3] It takes [q3b] a person to read the list and notice that. [o3] And third, [ti3] who can see it? [u1] A payroll report that sits [u1b] on a shared printer tells everybody what everybody makes. [u2] So it goes to [u2b] a short list of people, [u3] there's a record of [u3b] who opened it, and [u4] once it's been kept as long as it has to be, [u4b] it's destroyed.

## In, through, and out (recap)

```screen
# Input, processing, and output controls
recap
- @r1 :keyboard: __@r1b* Input controls__ | Check __@r1c* each record__, box by box
- @r2 :repeat: __@r3b* Processing controls__ | Carry __@r2c* the totals__ from run to run
- @r3 :list-ordered: In the numbers | Look for __@r3c* gaps and repeats__
- @r4 :receipt-text: __@r5b* Output controls__ | __@r4c* Compare it, and read it__
- @r5 :lock: After that | Only __@r5c* the right people__ see it
```

So there are three places to look. Going in, [r1] you check [r1c] each record, one box at a time. Those are [r1b] input controls. On the way through, [r2] you carry [r2c] the totals from run to run, [r3] and you look for [r3c] gaps in the numbers. Those are [r3b] processing controls. Coming out, [r4] you [r4c] compare it with where it came from, and somebody reads it. [r5] And after that, only [r5c] the right people see it. Those are [r5b] output controls.

## Where to go next (outro)

[links] So check each record on its way in, and count them on the way through. [next] In the next video, we'll look at the machines that all of this runs on, from the servers in a locked room to the laptop in somebody's bag.
