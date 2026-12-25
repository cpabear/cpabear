---
number: 5.5
title: Management override: // three tests in every audit
subtitle: What do you do when the boss can skip the rules?
bear: flag
links: Limitations of Controls and Management Override: the chapter, practice questions, and a simulation
question: MCQ-AUD-00326
---

## Entry 38,214 (hook)

```screen
# Would you stop at this one?
[left 56]
doc Journal entry 38,214 ;; Cub Entertainment
- @a Date | December 31
- @a Receivables, up | $1,652,400
- @a Other revenue, up | $1,652,400
- @b Debits and credits | Equal
- @b User | Authorized
[right]
image night 4:3 ;; Late at night, one lit office on a dark floor, with a person at a computer seen from behind through the glass
```

Cub Entertainment made about 40,000 journal entries this year. This is one of them. [a] It adds more than $1.6 million of revenue on December 31. [b] The debits equal the credits, the person who made it was allowed into the system, and the computer took it without a word. Every control did what it was supposed to do. And it's fake. [title] So how would you ever pick this one out of 40,000? There are three tests that you have to do in every single audit, and this video is about what they're for, and how you do them.

## The controls work for everybody else (override)

```screen
# The boss can go around the controls
svg h=370
<trail y="120" stops="s1 210, s2 630, s3 1050, s4 1470" />
<g data-at="s1"><icon name="notebook-text" x="210" y="36" size="60" /><text x="210" y="196" text-anchor="middle">Contract</text></g>
<g data-at="s2"><icon name="truck" x="630" y="36" size="60" /><text x="630" y="196" text-anchor="middle">Delivery</text></g>
<g data-at="s3"><icon name="receipt-text" x="1050" y="36" size="60" /><text x="1050" y="196" text-anchor="middle">Invoice</text></g>
<g data-at="s4"><icon name="landmark" x="1470" y="36" size="60" /><text x="1470" y="196" text-anchor="middle">Ledger</text></g>
<g data-at="go"><icon name="crown" x="210" y="284" size="60" /><text x="260" y="327">The boss</text></g>
<arrow x="460" y="273" width="1110" class="green" data-at="go" text="Straight into the ledger" />
[left 50]
note @f1 A fraud risk ;; In every audit, and always significant
[right]
note @f2 You can't set it aside ;; Even if you trust them
```

At Cub, a normal sale goes through four steps. [s1] There's a contract, [s2] then the show gets delivered, [s3] then there's an invoice, [s4] and only then does it reach the ledger. That works for everybody. [go] But if you're the boss, you can tell somebody to put it straight into the ledger. That's management override. The controls aren't broken. They work fine for everyone else, and the boss just goes around them. [f1] So the standards say that it's a fraud risk in every company, and it's always a significant risk. [f2] And you can't set it aside. With revenue, you're allowed to conclude that the fraud risk doesn't apply. With this one, you're not, however much you like the CEO.

## Test one: get every entry (all)

```screen
# First, make sure you have every entry
eq @e1 Opening balances | + | @e2 all the entries | = | @e3 closing balances
chart h=470 x=0..18 y=0..2400000:800000 $ xt="0 December 25, 6 December 31, 18 January 12" right=150
- @all dot gray 0.6,240000
- @all dot gray 1.2,90000
- @all dot gray 1.7,410000
- @all dot gray 2.3,160000
- @all dot gray 2.8,60000
- @all dot gray 3.3,330000
- @all dot gray 3.9,120000
- @all dot gray 4.3,520000
- @all dot gray 4.8,210000
- @all dot gray 5.2,70000
- @all dot gray 5.6,380000
- @all dot gray 6,640000
- @all dot gray 6.4,280000
- @all dot gray 6.9,150000
- @all dot gray 7.5,460000
- @all dot gray 8.1,190000
- @all dot gray 8.6,90000
- @all dot gray 9.2,350000
- @all dot gray 9.8,230000
- @all dot gray 10.4,130000
- @close vline gray 11 at=11.3,2150000 ;; Books closed
- @hit dot green 15,1652400
```

There are three ways to override the controls, so there are three tests. The first is journal entries. Before you pick any, you make sure that you've got all of them. A fake entry could easily be the one that's missing from the list. [e1] So take the balances at the start of the year, [e2] add every entry on the list, [e3] and see if you get to the balances at the end. If you do, that's good evidence that the list is complete. [all] Then you have a computer look through it. Here are the bigger ones around year-end, by day and by size. Most of them look alike. [close] The books closed on January 5. [hit] So what's this one doing here, four days later?

## What makes an entry stand out (clues)

```screen
# Five things to ask about any entry
[left 54]
doc Journal entry 38,214 ;; Cub Entertainment
- (hl@c1) @c0 Posted | January 9, 11:42 p.m.
- (hl@c2) @c0 Account | Other revenue
- (hl@c3) @c0 Explanation | Blank
- @c4 By | L. Reyes, accountant
- @c5 Amount | $1,652,400
[right]
table tight Ask | What would be odd
- @c1 When? | After closing
- @c2 Where? | Rarely used
- @c3 Why? | No reason given
- @c4 Who? | Never posts
- @c5 How much? | Round number
--- @c6
# Start at the end of the year
timeline 0..13 pad=130
- @c6 0 January 1
- @c6 12 December 31
- @c6 span green 11..13 Test here
- @c7 span gray 0..11 Then decide about the rest
note @c6 Entries at or after year-end ;; That's where this often happens
```

[c0] Let's look at it the way an auditor would. [c1] When was it posted? On January 9, at 11:42 at night, and it's dated December 31. That's after closing. [c2] Where did it go? Into an account called other revenue, and nothing else has gone in there all year. [c3] And why was it made? That box is blank. [c4] Now, who posted it? An accountant, who does this every day, so that part's normal. If it were somebody who never makes entries, that would be a clue, too. [c5] And how much is it? It isn't a round number. Real sales don't usually come out even, so if it were, you'd wonder about that as well. Any one of these can be innocent. Accountants post things after closing all the time. But when you see several of them on one entry, you stop. [c6] And you start with the end of the year, because that's where this often happens. [c7] Then you think about whether to test the rest of the year, too.

## What the auditor does next (next)

```screen
# The entry gets the managers their bonus
stack max=6000000 Cub's profit
- @p1 gray 3400000 $3,400,000 ;; Without the entry
- @p2 green 1652400 $1,652,400 ;; The entry
- (mark) @p3 5000000 Bonus target
table tight What is behind it? |
- @q1 Contract | None
- @q2 Invoice | None
- @q3 Cash since then | None
```

Finding it isn't the end. Now you ask for what's behind it. [q1] Is there a contract? No. [q2] An invoice? No. [q3] Has anybody paid? No. So you talk to the accountant who posted it, who says, "The vice president of sales told me to." Then you ask why somebody would want that. [p1] Without the entry, Cub made $3,400,000. [p2] With it, just over five million. [p3] And the managers get a bonus at exactly five million. Now you know what you're looking at.

## Keep them guessing (guess)

```screen
# Don't let them know what you will test
cap @h1 HealthSouth, the SEC alleged: earnings too high by $1.4 billion or more
svg h=330
<g data-at="h2+0.00" data-fx="up"><column x="300" y="140" width="84" height="150" class="gray" /></g>
<g data-at="h2+0.15" data-fx="up"><column x="430" y="172" width="84" height="118" class="gray" /></g>
<g data-at="h2+0.30" data-fx="up"><column x="560" y="124" width="84" height="166" class="gray" /></g>
<g data-at="h2+0.45" data-fx="up"><column x="690" y="156" width="84" height="134" class="gray" /></g>
<g data-at="h2+0.60" data-fx="up"><column x="820" y="188" width="84" height="102" class="gray" /></g>
<g data-at="h2+0.75" data-fx="up"><column x="950" y="132" width="84" height="158" class="gray" /></g>
<g data-at="h2+0.90" data-fx="up"><column x="1080" y="164" width="84" height="126" class="gray" /></g>
<g data-at="h2+1.05" data-fx="up"><column x="1210" y="120" width="84" height="170" class="gray" /></g>
<g data-at="h2+1.20" data-fx="up"><column x="1340" y="180" width="84" height="110" class="gray" /></g>
<g data-at="h2+1.35" data-fx="up"><column x="1470" y="144" width="84" height="146" class="gray" /></g>
<path class="gr" d="M260 290H1600" />
<g data-at="h3" data-fx="fade"><path d="M260 92H1600" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" /><text x="260" y="60">The auditors only asked above this line, the SEC alleged</text></g>
text @h4 If they know what you test, they know where to hide
```

You might be thinking, I'll just look at the big entries. That isn't enough, and here's why. In 2003, the {SEC|S E C} brought a case against a health care company called HealthSouth. [h1] It alleged that earnings were overstated by at least $1.4 billion. [h2] Part of that, it said, was hidden as false additions to fixed assets, in different amounts at different locations. [h3] And it said the company knew that the auditors only asked about additions above a certain amount, and was careful to stay below it. [h4] If the client knows what you're going to test, they know where to hide things. So look at some small entries, too. Change what you test from year to year, and don't tell them about it first.

## Test two: which way do the guesses lean? (lean)

```screen
# Every guess was low, three years in a row
columns h=340 $
- (legend) gray Refunds they expected
- (legend) green Refunds they paid
- @y1 Year 1 | 400000 | 480000
- @y2 Year 2 | 420000 | 500000
- @y3 Year 3 | 450000 | 540000
[left 50]
note @pat Three in the same direction ;; That's a pattern
[right]
note @two Look both ways ;; This year's, and last year's
```

The second test is estimates. You can cheat without a fake entry, if you just guess low. Every year, Cub estimates what it'll have to refund on tickets. A low guess makes profit look better. [y1] So you go back, and you compare the guess with what really happened. In Year 1, they expected $400,000, and they paid $480,000. That can happen. Nobody can see the future. [y2] In Year 2, they were low again. [y3] And in Year 3. [pat] It's the pattern that matters. If every guess is reasonable by itself, but they all lean toward more profit, that's bias. [two] So you do two things. You check this year's estimates to see which way they lean, and you look back at last year's.

## Test three: why would anybody do this deal? (deal)

```screen
# What bothers you about this deal?
[left 56]
doc Sale of the old theater ;; Cub Entertainment, December 28
- @d1 Price | $9 million
- @d1 On the books at | $5 million
- @d2 Paid in cash | $300,000
- @d2 The rest | A 10-year note
- @d3 The buyer | Formed in November
- @d3 Board approval | None
[right]
countdown
--- @done
# Ask what the deal is for
table What is odd | What you would ask
- @o1 Almost no cash | <Did Cub really let go of it?
- @o2 A brand-new buyer | <Who is behind it?
- @o3 Three days before year-end | <Is it all about the $4 million gain?
- @o4 The board never approved it | <Why didn't anybody ask them?
```

The third test is for big, unusual deals. You try this one. On December 28, Cub sold an old theater. [d1] It was on the books at $5 million, and it sold for $9 million. [d2] The buyer paid $300,000 in cash, and owes the rest over ten years. [d3] The buyer is a company that was formed in November, and Cub's board never approved the sale. What bothers you about it? See if you can find three things. [stop] Stop the video here, and work it out. [pause 8] [done] There are at least four. [o1] There's almost no cash, so did Cub really let go of the theater? [o2] The buyer's brand-new, so who's behind it? [o3] It happened three days before year-end, and there's a $4 million gain. [o4] And the board never approved it, so why didn't anybody ask? The question that you're answering is about the business reason. Does this deal make sense, apart from what it does to the numbers?

## Three tests, every time (recap)

```screen
# Do these in every audit
recap
- @r1 Journal entries | Get them all, then pick the odd ones
- @r2 Estimates | See if they all lean one way
- @r3 Big, unusual deals | Ask what they are for
- @r4 If the risk is higher | Do more than these three
- @r5 Public or not | The same three tests
```

So here are your three tests. [r1] Test journal entries, and start with a complete list. [r2] Check the estimates for bias, and look back at last year's. [r3] And for a big, unusual deal, ask what it's for. You do these in every audit, even when the controls are great, and even when you trust everybody. [r4] They're a minimum. If something looks wrong, you do more. [r5] And they're the same three tests under AICPA standards and under the PCAOB's.

## Your turn (question)

Here's one from the book. A computer has flagged four entries at Grizzly Industries, and you have to say which one looks most like fraud. Count the odd things about each one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three odd things on one entry
[left 36]
table tight Clues |
- @a Who | Rarely posts
- @b When | After closing
- @c How much | Round number
[right]
answers
- @ok A round-dollar entry by the CFO...
- @x1 Monthly depreciation posted... ;; Happens every month
- @x2 A month-end payroll accrual... ;; The right person did it
- @x3 A reversing entry posted... ;; You'd expect this one
```

[ok] It's the CFO's. [a] The CFO hardly ever posts entries, [b] this one came after closing, [c] and it's a round number. That's three odd things on one entry. [x1] The depreciation is automatic, and it's there every month. [x2] The payroll accrual is at the end of the month, but the payroll accountant made it, and that's who should. [x3] And a reversing entry on the first day of the year just undoes last year's accrual. You'd be more surprised if it wasn't there.

## Where to go next (outro)

So when everything checks out, ask one more question. Who could have made it look that way? [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on management override. [next] So far, somebody was lying about the numbers. But what if the numbers are fine, and the company broke the law? That's the next video. [date] See you there.
