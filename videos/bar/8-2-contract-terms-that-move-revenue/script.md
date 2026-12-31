---
number: 8.2
title: Three clauses // that move revenue
subtitle: A rebate, an acceptance test, and a bonus
bear: dancing
links: Revenue Recognition: the chapter, its practice questions, and a simulation
---

## Half again as many freezers (hook)

```screen
# 50% more freezers, but only 15% more revenue
[left 46]
image delivery-truck 1:1 w=440
[right]
table Sold to Koala | Quarter 2 | Quarter 3
- @u Freezers | 200 | 300
- @r Revenue | $200,000 | $230,000
```

Polar Inc. sells ice cream freezers to Koala, a chain of grocery stores. [u] In the third quarter, it sold 300 of them, and that's 50% more than the quarter before. [r] But its revenue went up by only 15%. Nobody sent anything back. The price on the invoice was the same, $1,000 each. And the revenue is right. So where did the rest of it go? [title] It's in the contract. In this video, we'll read three clauses that move revenue. The first one changes the price of something that's already been sold. The second one can move a sale into another year. And the third one keeps money out until you can count on it.

## The rebate (rebate)

```screen
# In January, Polar has to guess its own price
[left 56]
doc Supply agreement ;; Polar and Koala, Year 1
- @p Price of a freezer | $1,000
- (hl@over) @over If Koala buys more than 1,000 | $900
- @every That price is for all of them
[right]
table Quarter | Freezers | Revenue
- @q1 First | 200 | $200,000
- @q2 Second | 200 | $200,000
```

In FAR, you estimated a rebate on the day that the contract was signed. Now let's see what happens after that day. [p] Polar's price is $1,000. [over] But if Koala buys more than 1,000 freezers this year, the price drops to $900. [every] And it drops for every one of them, even the ones that it bought in January. So Polar doesn't really know its price yet. It has to estimate. [q1] In the first quarter, Koala buys 200. At that rate, it'll buy 800 by December, so Polar doesn't expect to owe a rebate. It records the full $1,000 for each one. That's $200,000. [q2] The second quarter goes the same way.

## The catch-up (catch)

```screen
# The third quarter fixes the first two
svg h=560
<column x="90" y="290" width="240" height="160" class="gray" data-at="start" />
<column x="510" y="290" width="240" height="160" class="gray" data-at="start" />
<column x="930" y="266" width="240" height="184" class="green" data-at="q3" />
<bar x="930" y="226" width="240" height="34" class="hatch" data-at="q3" />
<g data-at="full"><text x="1050" y="140" text-anchor="middle">$270,000</text></g>
<g data-at="back"><text x="1050" y="190" text-anchor="middle">less $40,000</text></g>
<column x="1350" y="90" width="240" height="360" class="gray" data-at="q4" />
<path d="M0 452H1680" stroke="var(--text)" stroke-width="3" />
<text x="210" y="506" text-anchor="middle" font-weight="500">Quarter 1</text><text class="ax" x="210" y="552" text-anchor="middle">$200,000</text>
<text x="630" y="506" text-anchor="middle" font-weight="500">Quarter 2</text><text class="ax" x="630" y="552" text-anchor="middle">$200,000</text>
<g data-at="q3"><text x="1050" y="506" text-anchor="middle" font-weight="500">Quarter 3</text></g><g data-at="net"><text x="1050" y="552" text-anchor="middle">$230,000</text></g>
<g data-at="q4"><text x="1470" y="506" text-anchor="middle" font-weight="500">Quarter 4</text><text class="ax" x="1470" y="552" text-anchor="middle">$450,000</text></g>
--- @entry
# Bill $1,000 each, and set the rebate aside
[left 66]
journal Quarter 3
- @ar Dr Accounts receivable | 300,000
- @rev Cr Sales revenue | 230,000
- @ref Cr Refund liability | 70,000
note @no Leave the first two quarters alone ;; The estimate was reasonable when Polar made it
[right]
image working-capital-pipes 1:1 w=380
```

Then in July, Koala buys another chain of stores. Now it'll need a lot more freezers, and Polar expects it to go well past 1,000. [q3] It takes 300 this quarter. Those are $900 each, [full] so that's $270,000. But what about the first 400? Polar recorded $1,000 for each of them, and now it expects to keep only $900. [back] That's $100 too much on every one, or $40,000. It comes out now, [net] and that leaves $230,000. There's your 15%. [q4] In the fourth quarter, there's nothing left to fix. Koala takes 500 more, at $900, and that's $450,000. [entry] Here's the entry for the third quarter. The invoices still say $1,000, [ar] so receivables go up by the full $300,000. [rev] Revenue is the $230,000. [ref] And $70,000 goes into a refund liability. That's $100 for each of the 700 freezers so far, because Polar expects to pay it back. [no] Now look at what Polar didn't do. It didn't go back and change the first two quarters. They were right, with the facts that it had. The whole change goes in the quarter when the estimate changed. And it can go the other way. If Polar had expected a rebate, and Koala then cut back, that quarter would get extra revenue.

## The acceptance test (accept)

```screen
# Could Polar run the test before it ships?
timeline 0..31 pad=90
- @ship 5 December 20 ;; Polar ships both
- @end 16 December 31 ;; Year-end
- @acc 26 January 10 ;; Koala accepts
table What Koala tests | Can Polar do it first? | Revenue
- @f Freezers: size and weight | @f1 Yes | @f2! Year 1
- @c Cold room: five days in Koala's building | @c1 No | @c2! Year 2
```

The second clause is about acceptance. [ship] On December 20, Polar ships the last of the freezers. The same day, it ships a cold room that it made for Koala's new warehouse. The contract says that Koala can test them both, and send back whatever doesn't pass. So does Polar have to wait for both? Ask one question. Could Polar run the test itself, before it ships? [f] For the freezers, the test is size and weight. [f1] Polar measured them in its own plant, so it already knows that they pass. The acceptance is only a formality. [f2] They're Year 1 revenue. [c] The cold room has to stay below zero for five days in Koala's building, with people going in and out. [c1] Polar can't test that at home. So Koala doesn't have control until it accepts, [acc] and that's on January 10. [c2] The cold room is Year 2 revenue. And what about goods that go out on trial? It's the same idea. If the customer pays only for what it decides to keep, there's no sale until it accepts, or the trial ends.

## The bonus (bonus)

```screen
# A bonus goes in only if it will probably stay
[left 64]
doc Cold room agreement ;; Polar and Koala
- Cold room | January, Year 2
- Service | Years 2 and 3
- (hl@bon+0.6) @bon Bonus for power saved | Up to $80,000
[full]
text @rule Is it ==@rule+2 probable that no significant reversal== will come?
--- @signs
# Four signs that a bonus is not safe yet
[left 68]
table What to look for | In this bonus
- @k1 Things you can't control | Weather, and the price of power
- @k2 A long wait | Two years
- @k3 Little experience | The first one like it
- @k4 A wide range | $0 to $80,000
text @zero In the price on day one: ==@zero+0.4 $0==
[right]
image contract 1:1 w=380
```

The third clause is a bonus. Koala bought the cold room together with two years of service. [bon] It'll also pay Polar up to $80,000 more, depending on how much money it saves on power. Polar would love to put that in the price. But first there's the constraint. [rule] An uncertain amount goes in only if it's probable that you won't have to reverse a significant part of it later. [signs] So look for the things that make a reversal more likely. [k1] The first is anything that you can't control, like the weather, or a market price. [k2] The second is a long wait to find out. [k3] The third is little experience with contracts like this one. [k4] And the fourth is a wide range of possible amounts. Polar has all four, [zero] so it starts with nothing.

## When the bonus goes in (later)

```screen
# A year later, $40,000 of the bonus is safe
table | On day one | Its part | Year 2 | Year 3
- @c Cold room | 75% | @c1 $30,000 | @c2 $30,000 |
- @s Service | 25% | @s1 10,000 | @s2 5,000 | @s3 $5,000
- (total) @t Total | 100% | $40,000 | ==@t+0.6 $35,000== | $5,000
note @trap Split it with the prices from day one ;; Even if Polar charges something else by now
```

By the end of Year 2, Polar has a full year of power bills to look at, and it decides that $40,000 of the bonus is safe. So the price goes up by $40,000. How much of that is revenue now? The savings depend on the cold room and on the service, so both of them get a part. [c] On day one, the cold room was 75% of the price, [s] and the service was 25%. Use the same split again. [c1] $30,000 goes to the cold room. [c2] That's been delivered, so all of it is revenue today. [s1] $10,000 goes to the service. [s2] One of its two years is over, so half of that is revenue now, [s3] and the other half waits for Year 3. [t] So Year 2 gets $35,000. [trap] On the exam, you may also read that Polar's prices have changed since then. Leave them alone. The split was set on day one, and it stays that way.

## Three questions (recap)

```screen
# Ask a different question for each clause
table The clause | Ask | Then
- @r1 A rebate on every unit | @r1a What do you expect now? | @r1b Catch up this quarter
- @r2 An acceptance test | @r2a Could you run it first? | @r2b If not, wait
- @r3 A bonus | @r3a Will it probably stay? | @r3b If not, leave it out
```

So when you find one of these in a contract, ask its question. [r1] For a rebate that reaches back to every unit, [r1a] ask what you expect today. [r1b] If that changes, catch up in the same quarter. [r2] For an acceptance test, [r2a] ask if the seller could run it before shipping. [r2b] If it couldn't, wait for the customer. [r3] And for a bonus, [r3a] ask if it'll probably stay. [r3b] If you can't say yes, leave it out, and look again next time.

## One from the practice set (question)

Here's one from the practice set. This time, Kodiak takes care of Bear's orchards, and it earns a bonus if the harvest is big enough. You get four facts, and you're looking for the one that makes the bonus less safe. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one could take the bonus away?
[left 46]
table The fact | Risk of a reversal
- @a1 Many contracts like it | Lower
- (hl@a2+0.6) @a2 Rain | Higher
- @a3 Known soon | Lower
- @a4 All or nothing | No effect
[right]
answers
- @x1 Kodiak has provided the same service ... ;; Experience makes it safer
- @ok The harvest depends heavily on rainfall ...
- @x2 The size of the harvest will be known ... ;; A long wait would raise the risk
- @x3 The bonus is either earned in full ... ;; Decides how you estimate it
```

Take the facts one at a time. [a1] Kodiak has had many contracts like this one, [x1] and experience makes an estimate safer. [a2] The harvest depends on rain. Kodiak can do everything right and still miss the target, because nobody controls the weather. [ok] That's the one that puts the bonus at risk. [a3] The size of the harvest will be known soon after the season, [x2] and a short wait is safer than a long one. [a4] The last one is a trap. With two possible outcomes, you'd use the most likely amount. [x3] That tells you how to estimate the bonus. It doesn't tell you if the estimate is safe.

## Where to go next (outro)

So the next time that revenue doesn't move the way the sales did, read the contract before you look for a mistake. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you review a set of contracts like these. [next] In the next video, we'll start from the other end. All we'll have is the data, and there's a mistake in it. [date] See you there.
