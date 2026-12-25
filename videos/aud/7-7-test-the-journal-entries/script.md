---
number: 7.7
title: Simulation: test // the journal entries
subtitle: A year of entries, and seven that the computer flagged
bear: laptop
strip: The roll-forward | What next? | Seven entries
links: This simulation, more like it, and the chapter
---

## Eight days late (hook)

```screen
# The books were closed, and then somebody added a sale
timeline 0..24 pad=130
- @ye 0 December 31 ;; Year 2 ends
- @cl 14 January 14 ;; Books are closed
- @post 22 January 22 ;; One more entry
journal Dated December 31, Year 2
- @dr Dr Accounts receivable | 84,600
- @cr Cr Sales revenue | 84,600
```

Ashgrove makes pots and pans. [ye] Its year ended on December 31, [cl] and it closed its books on January 14. Then, on January 22, [post] somebody posted one more entry. [dr] It adds $84,600 to receivables, [cr] and $84,600 to sales. And they dated it December 31. So last year just got a little better, eight days after it was finished. Is that a mistake? Is it fraud? Or is it just late paperwork? You can't tell yet, but you know that you have to look. [title] In this simulation, you'll make sure that you've got every entry, and then you'll decide which ones to test.

## What is on the screen (view)

```screen
# Three exhibits, and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,1400
- @cells box 1142,1243,600,174
[right]
list numbers
- @exh Three exhibits ;; One for each step
- @open The senior's email ;; What is normal here
- @cells Answer cells ;; Two amounts first
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view, and the link is below the video. [exh] You get three exhibits: an email from your senior, a roll-forward, and a list of the seven entries that the software flagged. [open] The email is the one that's open here. It's long, and it's easy to skip. Don't. It tells you what's normal at this company, and you can't spot what's strange until you know what's normal. [cells] Then there are two parts. Part 1 wants two amounts, and a decision. Part 2 wants you to judge all seven entries.

## Read the email for this (plan)

```screen
# Take four facts out of the email
table What it says | So watch for
- @f1 Books closed on January 14 | @g1 Anything posted after that
- @f2 Ortiz and Lindqvist post by hand | @g2 Anybody else
- @f3 Suspense had three entries all year | @g3 Any entry that uses it
- @f4 The CFO's bonus depends on income | @g4 Entries that raise income
```

So what do you want from that email? Four things. [f1] The books were closed on January 14, [g1] so anything posted after that needs a closer look. [f2] Two people post entries by hand, Ortiz and Lindqvist, and the system posts the routine ones. [g2] So you want to know about anybody else. [f3] There's an account called suspense, and it had three entries all year. [g3] That's an odd place for anything to go. [f4] And the {CFO|C F O} gets a bonus that depends on operating income. [g4] So ask who would gain if an entry were wrong. It also says that performance materiality is $150,000. Keep that one in mind, because it's there to tempt you.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 15 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it on your own first. [go] Open the simulation from the link below. [time] Give it about 15 minutes, [no] and finish both parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Is the file complete? (sales)

```screen
strip 1
# Sales start at zero, and the credits add
[left 60]
tacct Sales revenue, from the file
- @b0 right Beginning | 0
- @b1 right Credits | 9,212,400
- @b2 left Debits | 133,400
- @b3 right (total) Ending | 9,079,000
[right]
table tight Sales |
- @t1 Trial balance | $9,464,000
- @t2 From the file | 9,079,000
- (total) @t3 Difference | $385,000
```

Part 1. Before you test any entries, you need to know that you've got all of them. If somebody wanted to hide an entry, the easiest way would be to leave it out of the file. So you do a roll-forward. Take the balance at the beginning, add what's in the file, and see if you get to the balance at the end. Sales are a credit account, so credits add, and debits subtract. [b0] It starts the year at zero. [b1] Add the credits, $9,212,400. [b2] Take off the debits, $133,400. [b3] That gets you to $9,079,000. [t1] But the trial balance says $9,464,000. [t2] [t3] So the ledger has $385,000 more in sales than your file does.

## The same thing with a liability (accrued)

```screen
strip 1
strip done 1 @t3 $385,000 and $14,000
# A liability works the same way
[left 60]
tacct Accrued liabilities, from the file
- @b0 right Beginning | 286,500
- @b1 right Credits | 1,151,200
- @b2 left Debits | 1,097,700
- @b3 right (total) Ending | 340,000
[right]
table tight The liability |
- @t1 Trial balance | $354,000
- @t2 From the file | 340,000
- (total) @t3 Difference | $14,000
```

Next is accrued liabilities. It's a credit account, too, but this one doesn't start at zero. [b0] It starts at $286,500. [b1] Add the credits. [b2] Take off the debits. [b3] You get $340,000. [t1] The trial balance says $354,000, [t2] [t3] so it's off by $14,000. Here's the mistake to look out for. The exhibit does cash first, and cash is a debit account. If you do this one the same way, and add the debits, you'll get a difference of $121,000, and it doesn't mean anything. So before you add anything up, ask which side the account is on.

## Do you go ahead? (next)

```screen
strip 2
strip done 2 @ans Resolve both first
# Three reasons to go ahead, and none of them work
table Go ahead, because | But
- @r1 Cash agrees | @w1 Two other accounts do not
- @r2 We can call them misstatements | @w2 Nobody has found an error yet
- @r3 $14,000 is not material | @w3 It is only what is left over
```

So now what? You've got seven flagged entries waiting. Do you go ahead? Cash agrees, by the way. [r1] But that doesn't help, [w1] because the other two don't. [r2] Could you just write both of them up as misstatements? [w2] No. You haven't found an error. You've found out that your file and the ledger don't match. [r3] And here's the tempting one. Performance materiality is $150,000, so why not forget about the $14,000? [w3] Because $14,000 is only what's left over. Say that the file is missing a debit of $500,000 and a credit of $514,000. The difference would still be $14,000. You don't know what's missing, and it might be the one entry that matters. [ans] So you find out why, in both accounts, before you pick anything.

## Two dates (dates)

```screen
strip 3
# Every entry has two dates, so use both
svg h=560
<text x="430" y="32" text-anchor="middle" class="ax">December 31</text>
<path d="M430 56V464" stroke="var(--line)" stroke-width="4" />
<text x="864" y="32" text-anchor="middle" class="ax">Books closed</text>
<path d="M864 56V464" stroke="var(--line)" stroke-width="4" />
<g data-at="a1"><text x="0" y="143" font-weight="500">2417</text><text x="120" y="143">Freight</text></g>
<path data-at="a2" data-fx="draw" data-d="0.7" d="M1019 130H430" stroke="var(--quiet)" stroke-width="4" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<circle data-at="a1+0.4" data-fx="fade" data-hide="1" cx="1019" cy="130" r="13" fill="#ffffff" stroke="var(--text)" stroke-width="6" />
<circle data-at="a2+0.6" data-fx="fade" data-hide="1" cx="430" cy="130" r="16" fill="var(--green)" />
<g data-at="a1+0.4" data-fx="fade" data-hide="1"><text x="1019" y="188" text-anchor="middle" class="ax">January 19</text></g>
<g data-at="a3" data-hide="1" data-fx="fade"><text x="1360" y="122" font-weight="500">Select</text><text x="1360" y="168" class="ax">Changes Year 2</text></g>
<g data-at="b1"><text x="0" y="281" font-weight="500">2501</text><text x="120" y="281">Sales</text></g>
<path data-at="b2" data-fx="draw" data-d="0.7" d="M1112 268H430" stroke="var(--quiet)" stroke-width="4" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<circle data-at="b1+0.4" data-fx="fade" data-hide="1" cx="1112" cy="268" r="13" fill="#ffffff" stroke="var(--text)" stroke-width="6" />
<circle data-at="b2+0.6" data-fx="fade" data-hide="1" cx="430" cy="268" r="16" fill="var(--green)" />
<g data-at="b1+0.4" data-fx="fade" data-hide="1"><text x="1112" y="326" text-anchor="middle" class="ax">January 22</text></g>
<g data-at="b3" data-hide="1" data-fx="fade"><text x="1360" y="260" font-weight="500">Select</text><text x="1360" y="306" class="ax">Changes Year 2</text></g>
<g data-at="c1"><text x="0" y="419" font-weight="500">3005</text><text x="120" y="419">Rent</text></g>
<path data-at="c2" data-fx="draw" data-d="0.7" d="M1050 406H616" stroke="var(--quiet)" stroke-width="4" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<circle data-at="c1+0.4" data-fx="fade" data-hide="1" cx="1050" cy="406" r="13" fill="#ffffff" stroke="var(--text)" stroke-width="6" />
<circle data-at="c2+0.6" data-fx="fade" data-hide="1" cx="616" cy="406" r="16" fill="var(--text)" />
<g data-at="c1+0.4" data-fx="fade" data-hide="1"><text x="1050" y="464" text-anchor="middle" class="ax">January 20</text></g>
<g data-at="c2+0.6" data-fx="fade" data-hide="1"><text x="620" y="464" text-anchor="middle" class="ax">January 6</text></g>
<g data-at="c3" data-hide="1" data-fx="fade"><text x="1360" y="398" font-weight="500">Leave it</text><text x="1360" y="444" class="ax">Belongs to Year 3</text></g>
<circle cx="446" cy="532" r="16" fill="var(--text)" />
<text x="480" y="545">Date on the entry</text>
<circle cx="876" cy="532" r="13" fill="#ffffff" stroke="var(--text)" stroke-width="6" />
<text x="908" y="545">Day it was posted</text>
```

Part 2. The seven entries. Let's start with the three that were posted after the books were closed. Every entry has two dates. There's the day that somebody typed it in, and there's the date that they put on it, which decides what year it goes in. [a1] Entry {2417|twenty-four seventeen} was typed in on January 19. [a2] But it's dated December 31. [a3] So it changed last year after last year was closed, and you select it. [b1] {2501|Twenty-five oh one} is the one that we started with. It was typed in on January 22, [b2] and it's also dated December 31. [b3] Select it. [c1] Now {3005|thirty oh five}, on January 20. It was flagged for the same reason. [c2] But it's dated January 6. It's the rent for January. [c3] It belongs in Year 3, and that isn't the year that you're auditing. So you leave it. If you only look at the day it was posted, all three look the same. You need both dates.

## Who, where, and how much? (four)

```screen
strip 3
# Four more, and each one has its own reason
table Entry | <What stands out | Select it?
- @a 0942 | <It uses the suspense account | @a1 Yes
- @b 1180 | <Exactly $150,000, and no reason given | @b1 Yes
- @c 2266 | <The CFO posted it | @c1 Yes
- @d 2390 | <The system posts it every month | @d1 No
strip done 3 @d1 Five of them
```

Four to go, and here the right reason counts as much as the right answer. [a] Entry {0942|oh nine forty-two} moves $58,914 out of cost of goods sold, and puts it in suspense. [a1] So you select it, because that's an account that hardly anybody uses. [b] {1180|Eleven eighty} is a sale for exactly $150,000, and nobody wrote down why. [b1] It's a round number, with no description, so select it. [c] {2266|Twenty-two sixty-six} takes $46,815 out of cost of goods sold, too. It has a description, and it isn't round. So look at who posted it. It was the {CFO|C F O}, who has the right to post entries, but never used it in earlier years. [c1] Select it. [d] And {2390|twenty-three ninety} is $61,277 of depreciation, posted on December 31. It was flagged because it's big, and because of the day. But the system posts depreciation every single month. [d1] That's the most ordinary entry on the list, so you leave it.

## Now look at all five (lean)

```screen
# All five of them push income up
stack max=378269 The five entries you selected: $378,269
- @s1 gray 58914 $58,914 ;; 0942
- @s2 gray 150000 $150,000 ;; 1180
- @s3 gray 46815 $46,815 ;; 2266
- @s4 green 84600 $84,600 ;; 2501
- @s5 gray 37940 $37,940 ;; 2417
--- @take
# Then go and get the support, one entry at a time
table For entry 2501, ask for | And find out
- @n1 The order | Did a customer want it?
- @n2 The shipping papers | Did it leave by December 31?
- @n3 Whoever approved it | Why was it so late?
```

That's the end of the simulation, but don't put it away yet. Look at the five that you picked. [s1] This one raises income. [s2] So does this one. [s3] And this one, [s4] and this one, [s5] and this one. All five go the same way, and somebody has a bonus that depends on it. Does that prove anything? No. And $378,269 isn't a misstatement. It's how much you have to look into. So for each of these, you go and get the support. [take] Take the sale that we started with. [n1] Did a customer order it? [n2] Did it leave the building by December 31? [n3] And who approved it, and why was it so late? If it really shipped in December, then it's just late paperwork.

## In every audit (recap)

```screen
# You do this in every audit
recap
- @r1 First, is the file complete? | Roll each account forward
- @r2 It does not tie? | Find out why, even if it is small
- @r3 Posted late? | Look at both dates
- @r4 What is strange here? | Who, which account, what amount
- @r5 Who gains? | See which way the entries go
```

You do this in every audit, even when you trust the people. Managers can go around the controls, and a journal entry is an easy way to do it. So here's what to remember. [r1] First, prove that the file is complete. [r2] If it doesn't tie, find out why, even if the difference is small. [r3] Look at both dates. [r4] Ask who posted it, which account it's in, and how much it's for. [r5] And at the end, step back, and ask who gains.

## Where to go next (outro)

Seven entries were flagged, and five are worth your time. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] Next, we'll test a control. We'll look at how you test it, when, and how often is enough. [date] See you there.
