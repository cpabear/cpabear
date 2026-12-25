---
number: 4.5
title: Materiality 1: // from a benchmark to a number
subtitle: How big does a mistake have to be?
bear: birthday-cake
links: Materiality: the chapter, practice questions, and a simulation
question: MCQ-AUD-00224
---

## The same mistake, twice (hook)

```screen
# Two companies, and the same $50,000 mistake
svg h=560
<text data-at="a" x="0" y="36" font-weight="500">A food truck</text><text data-at="a" class="ax" x="1680" y="36" text-anchor="end">$100,000 of income</text>
<bar data-at="a" x="0" y="62" width="1680" class="gray" />
<g data-at="a1"><rect x="0" y="54" width="848" height="80" fill="#ffffff" /><bar x="0" y="62" width="840" lines="60" class="green" /></g>
<text data-at="a1" x="0" y="182">Half of it is not real</text>
<text data-at="b" x="0" y="346" font-weight="500">Grizzly Inc., a bakery</text><text data-at="b" class="ax" x="1680" y="346" text-anchor="end">$4,000,000 of income</text>
<bar data-at="b" x="0" y="372" width="1680" class="gray" />
<g data-at="b1"><rect x="0" y="364" width="29" height="80" fill="#ffffff" /><bar x="0" y="372" width="21" lines="3" class="green" /></g>
<text data-at="b1" x="0" y="492">The same $50,000</text>
```

Two companies made the same mistake. Each of them recorded a sale of $50,000 that never happened. [a] The first one is a food truck, and it makes $100,000 a year. [a1] So half of its income isn't real. [b] The second one is a bakery called Grizzly, and it makes $4,000,000 a year. [b1] There's the mistake. You can hardly see it. So is $50,000 a lot of money? You can't answer that until somebody tells you whose it is. [title] In this video, we'll turn that into a number. It's called materiality, and we'll set it for Grizzly, one step at a time.

## Somebody has to care (meaning)

```screen
# Would it change what the reader decides?
[left 48]
image lender 4:3 ;; A loan officer at a bank, reading a printed financial statement at a desk, with a loaf of bread from the borrower beside the papers
[right]
list
- @u1 Knows something about business
- @u2 Reads the statements with care
- @u3 Stands for all of the users
--- @std
# Two standards, and one idea
table Standard | <Client | The question to ask
- @ai AICPA | <Nonissuer | <Would it influence the judgment of a reasonable user?
- @pc PCAOB | <Issuer | <Would it significantly alter the total mix of information for a reasonable investor?
note @sl Both of them need a substantial likelihood ;; More than "maybe"
```

Here's a loan officer. Grizzly wants to borrow money, and its financial statements are on the desk. If we fixed our mistake, would the bank decide anything differently? If the answer is probably yes, the mistake is material. That's the whole idea. But whose judgment is it? A reasonable user's. [u1] Somebody who knows something about business, [u2] and who reads the statements with care. [u3] And we think of the users as a group, so it isn't about one nervous lender. [std] Grizzly is a private company, [ai] so we follow the AICPA. Is there a substantial likelihood that this would influence a reasonable user? [pc] For a public company, the PCAOB borrows its words from the securities laws. Would a reasonable investor say that it significantly changes the total mix of information? [sl] They both mean the same thing. You only need to recognize the words.

## Pick the line (pick)

```screen
# Pick the line that they look at first
[left 72]
statement Grizzly Inc. ;; Income, Year 2 | 9 months | Full year
- @r Revenue | $30,000,000 | @y $40,000,000
- @r Cost of sales | (18,000,000) | @y (24,000,000)
- @r Other expenses | (9,000,000) | @y (12,000,000)
- (total) (hl@inc) @r Income before taxes | $3,000,000 | @y2 $4,000,000
[right]
cap Make it a full year
eq $3,000,000 ÷ 9 × 12 | @y2 **= $4,000,000**
cap @pc5 Take a percentage
eq 5% × $4,000,000 | @mat **= [g:$200,000]**
```

Now let's find the number. You start with a benchmark, and that's one line from the statements. Which one? The one that your users look at first. [r] Grizzly makes money every year, and the bank wants to know if it'll keep making enough to pay the loan. [inc] So our benchmark is income before taxes. There's a problem, though. We're planning this audit in October, and we only have nine months. If we use $3,000,000, we're measuring a year with nine months of income. [y] So we annualize it. People buy about as much bread in the winter as they do in the summer, so we can divide by 9, and multiply by 12. [y2] That gives us $4,000,000. [pc5] Now we need a percentage. Firms often use 5 to 10% of income before taxes, and we'll take 5. [mat] So our materiality is $200,000. That's for the statements as a whole.

## Check it (check)

```screen
# Two checks before you write it down
columns h=300 $
- @y0 Two years ago | 3900000
- @y1 Last year | 4100000
- @y2 This year, annualized | 4000000
[left 50]
note @sea Is the business seasonal? ;; If it is, use the budget for the year
[right]
note @pct Where does 5% come from? ;; Your firm's guidelines. The standards don't give one.
```

Before you write that down, check two things. Does it fit the past? [y0] Grizzly made $3,900,000 two years ago, [y1] and $4,100,000 last year, [y2] so $4,000,000 looks right. [sea] And is the business seasonal? Think of a toy store. In September, it hasn't had its December yet. Nine months divided by 9 and multiplied by 12 would give you a number that's much too low. So for a toy store, you'd use the budget for the whole year instead. [pct] And here's a trap. If somebody tells you that the standards require 5%, they're wrong. The percentages come from the firms. The standards leave it to your judgment.

## Other readers, other lines (others)

```screen
# Different readers look at different lines
table The client | Benchmark | Firms often use
- @b1 Steady profits | Income before taxes | 5% to 10%
- @b2 Profits near zero, or up and down | Total revenue | 0.5% to 1%
- @b3 A bank or an investment fund | Total assets | 0.5% to 1%
- @b4 Net assets matter most | Total equity | 1% to 2%
- @b5 A charity or a government | Total expenses | 0.5% to 1%
```

[b1] Income before taxes works for Grizzly because its profits are steady. What if they weren't? [b2] Say that a company makes $6,000 one year, and loses $2,000 the next. Take 5% of that, and you'd be chasing receipts for coffee. So you use revenue, with a much smaller percentage. [b3] A bank or a fund is mostly the assets that it holds, so you use total assets. [b4] If people care most about the net assets, use equity. [b5] And a charity isn't trying to make a profit at all. Its donors want to know what it does with the money, so you use total expenses. You don't have to memorize this table. Ask who's reading, and what they look at.

## The fire (fire)

```screen
# A fire takes away one year's income
stack max=4000000 Income before taxes, Year 2
- @f1 green 500000 $500,000
- (hatch) @f1 3500000 $3,500,000 ;; Lost in the fire
table  | Income | Materiality at 5%
- @bad With the fire | $500,000 | $25,000
- (hl@good) @good A normal year | $4,000,000 | $200,000
```

Now let's change the story. Say that one of Grizzly's bakeries burned down in August, and it wasn't insured. [f1] The fire cost $3,500,000, so income before taxes is only $500,000. [bad] Five percent of that is $25,000. So we'd have to look for mistakes that are eight times smaller, at the same bakery, with the same bread. Does that make sense? Would the bank suddenly care about $25,000? The fire happened once. [good] So you can use a normalized figure, which means income without the fire, or an average of the last few years. That brings us back to $200,000. It works the other way, too. If Grizzly sold a building for a big gain, you'd take that out, or your number would be much too high.

## A lower number for one thing (item)

```screen
# Some things get a lower number of their own
cap Paid to the CEO's trucking company
stack max=215000
- @pay green 50000 $50,000 ;; Not in the notes
- (mark) @all 200000 $200,000
- (mark) @low 20000 $20,000
[left 50]
note @rel Related parties: $20,000 ;; Users care about these more
[right]
note @mat2 So $50,000 is material here ;; And nowhere near $200,000
```

[all] So $200,000 is the number for the statements as a whole. But some things get a lower number of their own. Grizzly's bread is delivered by a trucking company, and the CEO owns it. [rel] The bank watches deals like that very closely. So we set a separate level for related party transactions, [low] at $20,000. [pay] Now say that Grizzly paid that company $50,000, and the notes don't mention it. Next to $200,000, that looks small. [mat2] But for this disclosure, it's material. Executive pay is another one that often gets its own number.

## Small, but it matters (nature)

```screen
# Size is not the only thing that counts
table A bad year at Grizzly | Reported | Correction | Corrected
- @n1 Revenue | $40,000,000 | @n2 ($50,000) | @n2 $39,950,000
- @n1 Expenses | (39,970,000) | | @n2 (39,970,000)
- (total) @n1 Income before taxes | $30,000 | @n2 ($50,000) | @n3! [g:($20,000)]
note @hf Materiality: 0.5% of revenue, or $200,000 ;; The misstatement is only a quarter of it
--- @more
# A small misstatement can be material when it...
table What it does | Why you would want to know
- @o1 Hides a broken loan covenant | <The bank could ask for its money
- @o2 Is a fraud, or illegal | <Management may not be honest
- @o3 Raises management's bonus | <Somebody had a reason to do it
- @o4 Hides a trend | <The growth may not be real
```

And sometimes, the number isn't enough. Let's say that Grizzly has a terrible year. [n1] Revenue is still $40,000,000, but it only makes $30,000. So we use revenue as the benchmark. [hf] Half of 1% is $200,000 again. Now remember our sale of $50,000 that never happened. It's far below $200,000. Can we let it go? [pause 1.5] Take it out, and look. [n2] Revenue goes down by $50,000, [n3] and that small profit is a loss of $20,000. The bank would want to know that. So it's material because of what it does. [more] The same can go for a small mistake [o1] that hides a broken loan covenant. [o2] Or one that's a fraud. [o3] Or one that gets management a bonus, [o4] or covers up a trend, like three years of growth that should've been two.

## Three clients (try)

```screen
# Set materiality for three clients
[left 70]
table tight The client | What we know | Use
- @c1 Steady shop | 6-month income: $900,000 | 5%
- @c2 Food bank | Expenses: $6,000,000 | 1%
- @c3 Small bank | Assets: $800,000,000 | 0.5%
[right]
countdown Three numbers
--- @done
# One number for each client
table The client | Benchmark | Use | Materiality
- @d1 A shop with steady profits | @e1 $1,800,000 | 5% | @g1 $90,000
- @d2 A food bank | @e2 $6,000,000 | 1% | @g2 $60,000
- @d3 A small bank | @e3 $800,000,000 | 0.5% | @g3 $4,000,000
```

Your turn. [c1] A shop with steady profits made $900,000 before taxes in the first six months, and it isn't seasonal. [c2] A food bank has expenses of $6,000,000 a year. [c3] And a small bank has assets of $800,000,000. The percentages are on the screen. What's materiality for each one? [stop] Stop the video here, and work it out. [pause 8] [done] [d1] The shop is the one with a trap. Six months is half a year, [e1] so double it first. [g1] Five percent of $1,800,000 is $90,000. [d2] For the food bank, [e2] use its expenses. [g2] One percent is $60,000. [d3] And for the bank, [e3] use its assets. [g3] Half of 1% is $4,000,000. That sounds like a lot, and next to $800,000,000, it isn't.

## From a reader to a number (recap)

```screen
# Start with the reader, and end with a number
recap
- @r1 Who reads the statements? | Pick the line that they look at
- @r2 Is it a normal, full year? | If not, annualize or normalize
- @r3 Take a percentage | The firm's guide, and your judgment
- @r4 Does anything need less? | A lower number for that item
- @r5 Is it small, but bad? | Look at what it does
```

So start with the reader. [r1] Who uses these statements, and which line do they look at? [r2] Then ask if you have a full year, and a normal one. [r3] Take a percentage, and say why you chose it. [r4] Give a lower number to the things that users care about more. [r5] And when you find something small, look at what it does before you let it go.

## Four audits (question)

Here's one from the book. You're planning four audits, and only one of them calls for a normalized amount. The other three are real situations, too, and each one calls for something else. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Normalize when something happened once
[left 47]
table The client | It calls for
- (hl@a2) @a One-time settlement | A normal year
- @b Steady growth | This year's income
- @c Not-for-profit | Total expenses
- @d Many old errors | More testing
[right]
answers
- @ok A one-time lawsuit settlement...
- @x1 Pretax income has grown steadily... ;; Nothing to fix
- @x2 The entity is a not-for-profit... ;; Another benchmark
- @x3 Prior audits of the entity found... ;; Another number
```

Which of these had a year that wasn't normal? [a] A company paid to settle a lawsuit, once, and its income fell sharply. [a2] It's the fire again. [ok] So you'd use income without the settlement, or an average of recent years. [b] The one that grows 5% every year is steady, [x1] so this year's income works fine. [c] The not-for-profit needs a different benchmark, probably total expenses. [x2] That isn't the same as a normal version of its income. [d] And the one with a lot of old errors? That's a good reason to be careful. [x3] But it changes a different number, called performance materiality.

## Where to go next (outro)

And that's the number we need next. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you set materiality for several clients, from a firm's own policy. [next] In the next video, we'll find out why nobody tests with the whole $200,000, and what to do when the year doesn't end the way you planned. [date] See you there.
