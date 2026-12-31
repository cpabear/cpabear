---
number: 12.2
title: Which segments must be reported?
subtitle: Five businesses, three tests, and one check at the end
bear: pie
---

## Five businesses, one statement (hook)

```screen
# One number can hide a bad business
[left 46]
image tent-count 1:1 w=440
[right]
table Grizzly Inc. | In millions
- @a Revenue | $800
- @b Profit of its five businesses | $90
- (hl@c+0.6) @c Bikes alone | $(60)
```

Grizzly sells tents, canvas, bikes, and boats, and it rents out gear. [a] Put it all together, and it has $800 million of revenue. [b] Its five businesses made $90 million of profit. That looks like a nice, healthy company. But inside that number, there's a bike business [c] that lost $60 million this year. If you owned stock in Grizzly, you'd want to know. And Grizzly might prefer not to say. [title] In this video, we'll put all five businesses through the tests that decide which ones have to be shown by themselves.

## What is a segment? (what)

```screen
# A segment is what the boss looks at
[left 64]
list numbers
- @w1 It does business ;; It may earn revenue, even internally
- @w2 The top decision maker reviews it ;; Regularly, to decide where money goes
- @w3 It has its own numbers ;; Discrete financial information
note @hq Headquarters is not a segment ;; It earns nothing, or a little on the side
[right]
image working-capital-pipes 1:1 w=400
```

In FAR, you prepared statements for the whole company. Public companies also have to break some of that up, by operating segment. And they don't get to invent the pieces for the report. You use the ones that management already uses. [w1] A segment does some kind of business. [w2] Its results are reviewed regularly by the chief operating decision maker, or {CODM|C O D M}. That's whoever decides where the money goes, often the CEO. [w3] And it has numbers of its own, or discrete financial information. [hq] Headquarters isn't a segment, even if it earns a little rent on a spare floor. So Grizzly has five. Now, which ones have to be reported? There are three tests, and passing any one of them is enough.

## Test 1: revenue (revenue)

```screen
# Revenue: 10% of all segment revenue
svg h=600
<text data-at="a" x="0" y="98">Tents</text>
<bar data-at="a" x="260" y="60" width="1100" height="52" class="gray" /><text data-at="a" x="1388" y="98" font-weight="500">$540</text>
<text data-at="b" x="0" y="202">Canvas</text>
<bar data-at="b" x="260" y="164" width="41" height="52" class="gray" /><bar data-at="bi" x="307" y="164" width="198" height="52" class="green" />
<text data-at="bi" x="532" y="202" font-weight="500">$120</text><text data-at="bi" x="652" y="202" class="ax">$100 of it from inside Grizzly</text>
<text data-at="c" x="0" y="306">Bikes</text>
<bar data-at="c" x="260" y="268" width="143" height="52" class="gray" /><text data-at="c" x="471" y="306" font-weight="500">$70</text>
<text data-at="d" x="0" y="410">Boats</text>
<bar data-at="d" x="260" y="372" width="173" height="52" class="gray" /><text data-at="d" x="471" y="410" font-weight="500">$85</text>
<text data-at="d" x="0" y="514">Rentals</text>
<bar data-at="d" x="260" y="476" width="173" height="52" class="gray" /><text data-at="d" x="471" y="514" font-weight="500">$85</text>
<path data-at="line" d="M443 40V560" stroke="var(--text)" stroke-width="3" stroke-dasharray="7 7" /><text data-at="line" x="443" y="24" text-anchor="middle" font-weight="500">$90</text>
```

The first test is revenue. [a] Tents has $540 million. [b] Canvas sells only $20 million to customers. [bi] But it also sells $100 million of cloth to Tents. For this test, that counts, so Canvas has $120 million. [c] Then there's Bikes, [d] Boats, and Rentals. Add up all five, inside sales included, and you get $900 million. [line] So the line is 10% of that, $90 million, and landing right on it is enough. Don't use the $800 million from the income statement. The inside sales are gone from that one. Tents is over the line, and so is Canvas. The other three aren't, but they get two more chances.

## Test 2: profit or loss (profit)

```screen
# Profit: 10% of the larger side
[left 66]
stack max=150 Profits: $150
- @p gray 116 $116 ;; Tents
- @p gray 34 $34 ;; Three others
stack max=150 Losses: $60
- @l green 60 $60 ;; Bikes
text @t 10% of $150 = **$15**
[right]
image pension-nest-egg 1:1 w=380
--- @go
# A big loss passes, too
table In millions | Profit or loss | At least $15?
- @r1 Tents | $116 | Yes
- @r2 Canvas | 8 | No
- (hl@r3+1) @r3 Bikes | (60) | Yes
- @r4 Boats | 14 | No
- @r5 Rentals | 12 | No
```

The second test is profit or loss, and this is where most people slip. [p] Four of the businesses made money, $150 million in all. [l] One lost money, $60 million. You don't subtract. You keep the two sides apart, and you take the larger one. That's $150 million, [t] so the line is $15 million. [go] Now compare each business, and ignore the sign. [r1] Tents passes again. [r2] Canvas doesn't. [r3] And Bikes lost $60 million. That's a lot more than 15, so it passes. That's the point of the test. A big loss is just what investors want to see. [r4] Boats made 14. So close, but no. [r5] And Rentals made 12. If you'd used the net profit, $90 million, your line would've been 9, and Boats and Rentals would've passed by mistake.

## Your turn: assets (try)

```screen
# Now run the third test
[left 60]
table In millions | Assets
- @a1 Tents | $900
- @a2 Canvas | 100
- @a3 Bikes | 110
- @a4 Boats | 270
- @a5 Rentals | 120
- (total) @a6 All five | $1,500
[right]
countdown Who passes?
image report 1:1 w=290
--- @done
# Boats gets in on its assets
table | Revenue | Profit or loss | Assets | Report it?
- @b1 Tents | Yes | Yes | Yes | Yes
- @b2 Canvas | Yes | No | No | Yes
- @b3 Bikes | No | Yes | No | Yes
- @b4 Boats | No | No | Yes | Yes
- (hl@b5+1) @b5 Rentals | No | No | No | No
```

The third one is assets, and it's yours. It works the same way: 10% of the total for all five. [a1] [a2] [a3] [a4] [a5] Here's what each business has, [a6] and together, it's $1,500 million. Who passes? And after all three tests, who has to be reported? [stop] Stop the video here, and work it out. [pause 8] [done] The line is $150 million. [b1] Tents passes, so it's three for three. [b2] Canvas has only 100, but it's already in, because of its revenue. [b3] Bikes is in because of its loss. [b4] Boats had missed twice, but it has $270 million of assets, so it's in. [b5] And Rentals missed all three. It goes in a group called all other.

## One check at the end (check)

```screen
# Do they cover 75% of sales to customers?
[left 66]
stack max=800 Sales to customers: $800
- @c green 715 $715 ;; Reported on their own
- @o gray 85 $85 ;; All other
- (mark) @m 600 75%
text @pc $715 ÷ $800 = **89%**
[right]
image retired 1:1 w=380
```

You aren't done yet. There's one more check. The segments that you report have to cover at least 75% of the company's revenue. This time, only sales to customers count, because you're comparing with the income statement. [m] 75% of $800 million is $600 million. [c] Tents, Canvas, Bikes, and Boats sold $715 million to customers. [o] Rentals has the other $85 million. [pc] That's 89%, so Grizzly's done. What if it had come up short? Then you'd have to add another segment, even one that failed all three tests, until you got to 75.

## Two ways to group them (group)

```screen
# Two chances to combine, and two standards
table | Before the tests | After the tests
- @g1 Which segments | @g1a Any of them | @g1b Only ones that failed all three
- @g2 Similar economics | Yes | Yes
- @g3 The five features | @g3a All five | @g3b Most of them
small @g3 Products, production, customers, distribution, and regulation
```

Can Grizzly combine two of its businesses, and report them as one? Sometimes. It has two chances. [g1] [g1a] Before the tests, it can combine any segments that are really alike. [g2] They need similar economics, like their margins over the long run. [g3] And they have to match on all five of these: what they sell, how they make it, who buys it, how it gets there, and who regulates it. [g3a] That's strict. [g1b] After the tests, it can combine small ones that failed all three. [g3b] For those, matching on most of the five is enough.

## What gets reported (note)

```screen
# The note shows what the boss sees
[left 58]
statement Tents ;; Segment note, in millions | Year 1
- @s1 Revenue | $540
- @s2 Materials | (300)
- @s2 Pay | (90)
- (hl@s3+0.6) @s3 Other segment items | (34)
- (total) @s4 Segment profit | $116
[right]
list plain
- @n1 Who decides ;; The title, not the name
- @n2 How often ;; Every quarter, too
- @n3 One segment? ;; The same rules
image cash 1:1 w=290
```

So what does Grizzly have to show for each one? [s1] Here's the note for Tents. [s2] It shows the big expenses that the decision maker sees regularly. [s3] It shows whatever's left, in one line, and says what's in there. [s4] And it shows the profit. Those expense lines came in with a newer rule, so older study materials won't have them. [n1] Grizzly also gives the decision maker's title, and how that person uses these numbers. [n2] Most of this is in the quarterly reports, too. [n3] And a company with only one segment has to do all of it as well. One more: if a single customer brings in 10% or more of the revenue, Grizzly has to say so, but it doesn't have to say who.

## The tests, in order (recap)

```screen
# Any one of three, then 75%
recap
- @k1 Revenue | @k1b 10% of the total, inside sales included
- @k2 Profit or loss | @k2b 10% of the larger side
- @k3 Assets | @k3b 10% of the total
- @k4 Then check | @k4b 75% of sales to customers
- @k5 What is left | @k5b All other
```

Let's put it in order. [k1] Revenue is 10% of the total, [k1b] and the inside sales count. [k2] Profit or loss is 10% of the larger side, [k2b] and never of the net. [k3] Assets [k3b] is 10% of the total. Any one of those is enough. [k4] Then check [k4b] that you've covered 75% of the sales to customers. [k5] And whatever's left [k5b] goes in all other.

## One from the book (question)

Here's one from the book. Bear has six segments, and it only wants the line for the revenue test. You'll see four different revenue numbers, and you need exactly two of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The segments' own revenue, and nothing else
[left 52]
table The revenue test
- @a To customers | $8,000,000
- @b Between segments | 1,500,000
- (total) @c Segment revenue | $9,500,000
- (hl@d+0.6) @d 10% | $950,000
[right]
answers
- @x1 $800,000 ;; Leaves out the inside sales
- @x2 $820,000 ;; Uses consolidated revenue
- @ok $950,000
- @x3 $970,000 ;; Adds headquarters' rent
```

[a] The segments sold $8,000,000 to customers, [b] and $1,500,000 to each other. For this test, both of them count. [c] That's $9,500,000, [d] and 10% of it is $950,000. [ok] [x1] $800,000 leaves out what they sold to each other. [x2] $820,000 starts from consolidated revenue, where those sales have been eliminated. [x3] And $970,000 adds the rent that headquarters collected. But headquarters isn't a segment, so its rent isn't segment revenue.

## Where to go next (outro)

So Grizzly has to show you its bikes. It lost too much money to hide them. [links] The full chapter is free on cpabear.com, along with practice questions on all three tests. [next] In the next video, two people retire on the same day, and the market falls 20%. Only one of them notices. [date] See you there.
