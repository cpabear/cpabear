---
number: 2.12
title: Simulation: find the errors in a note
subtitle: Two draft notes, ten passages to check
bear: chapters
strip: Note 1: policies | Note 9: related parties | Proof
links: This simulation and the chapter on the notes
---

## One comforting sentence (hook)

```screen
[left 50]
doc Draft of Note 9 ;; Ashgrove Specialty Foods
- @claim "Prices paid to Cedar Hollow are equivalent to those that prevail in arm's-length transactions."
[right]
cap What the controller's email says
list
- @who The CEO owns all of Cedar Hollow
- @set The CEO set the prices
- @cmp Nobody has compared them with other suppliers' prices
[full]
note @ten Ten passages like this one ;; Some are wrong, some do not belong, and some are fine.
```

Ashgrove Specialty Foods makes soups and sauces. It buys its jars from a company called Cedar Hollow, [claim] and a draft note says that it pays the same prices that a stranger would charge. That sounds good. But look at the controller's email. [who] Ashgrove's CEO owns Cedar Hollow. [set] The CEO set the prices. [cmp] And nobody has ever compared them with anyone else's. [ten] In this simulation, there are ten passages to check. Some are wrong, some don't belong, and some are fine the way they are. [title] We'll work through all ten, and you'll learn what a note has to say, and what it can't say.

## What is on the screen (view)

```screen
# The draft is the task
[left 68]
shot exam-view.png
- @exh (until@open) box 40,404,1908,150
- @open (until@task) box 2008,228,940,1404
- @task (until@pass) box 184,972,1580,720
- @pass box 192,1566,1512,94
[right]
list numbers
- @exh Two exhibits ;; A policies manual and an email
- @task The draft ;; Notes 1 and 9
- @pass A passage to check ;; Underlined in the draft
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @close
# Click a passage, and pick from the list
shot choices.png w=1330
- @orig (until@del) box 24,228,1522,58
- @del (until@rest) box 24,290,1522,58
- @rest box 24,352,1522,186
```

Here it is, in our practice exam view. It's linked below the video. [exh] There are two exhibits. One is the company's policies manual, and the other is that email. [open] They open beside the task. [task] The task is the draft itself, Note 1 and Note 9. [pass] The underlined parts are the passages you check. [close] Click one, and you get a list like this. [orig] The first choice keeps the passage as it is. [del] The second one deletes it. [rest] The others replace it. So "leave it alone" is a real answer, and so is "take it out."

## Two questions for every passage (plan)

```screen
# Ask two questions about every passage
flow
- @q1 Does it belong in this note? | @q1n No > Delete it
- @q2 Is it right? ;; Check the exhibit, then the rule | @q2n No > Replace it
- (end) @q3 Keep the original text
--- @where
# Each note has its own exhibit
table Note | What it is for | Check it against
- @n1 1. Policies | How the numbers were prepared | Policies manual
- @n9 9. Related parties | Dealings with insiders | Controller's email
doc From the email
- @har ~~@harx Harlan Farms, ==@unr an unrelated grower,== supplied 45% of the tomatoes~~
```

Read the whole draft first, both notes, before you change a word. Then ask two questions about each passage. [q1] Does it belong in this note? [q1n] If it doesn't, delete it, even if it's true. [q2] Is it right? Check it against the exhibit, and against the rule you learned. [q2n] If it isn't, replace it. [q3] And if it passes both, keep it. [where] The two notes have different jobs. [n1] Note 1 tells readers how the numbers were prepared, so the policies manual is where you check it. [n9] Note 9 tells readers about dealings with insiders, and for that, you need the email. [har] The email also has a farm that supplied 45% of the tomatoes. That's a lot of tomatoes. But doing a lot of business with somebody [unr] doesn't make them a related party. It might be a concentration, which is a different disclosure, [harx] and none of the ten passages is about it. So let it go.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 15 minutes
- @no Answer all ten before you open **Show Correct Answer**
[right]
svg h=420 w=620
<g data-at="stop" data-fx="fade" data-hide="">
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--track)" stroke-width="16" />
<circle cx="310" cy="170" r="130" fill="none" stroke="var(--green)" stroke-width="16" stroke-linecap="round" pathLength="1000" transform="rotate(-90 310 170)" style="stroke-dasharray:1000 1000" data-at="pause" data-fx="undraw" data-d="8" data-hide="" />
<path d="M284 124V216M336 124V216" stroke="var(--text)" stroke-width="22" stroke-linecap="round" />
<text x="310" y="376" text-anchor="middle" font-size="44" font-weight="600" fill="var(--text)">Stop the video</text>
</g>
```

Now try it yourself. [go] Open the simulation from the link below. [time] About 15 minutes should do it. [no] Answer all ten before you look at the correct answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## A promise nobody can make (estimates)

```screen
strip 1
# No note can promise that the estimates are right
doc Note 1: use of estimates
- @say ~~@cut ...actual results will not differ materially from them.~~
- @new! ==@new Actual results could differ from those estimates.==
list
- @one Every set of GAAP statements has to say that it uses estimates
- @two And that actual results could differ from them
```

Welcome back. We'll start at the top of Note 1, with estimates. [say] The draft says that actual results won't differ much from them. Nobody can promise that. An estimate can be careful, and still turn out wrong. [one] So every set of GAAP statements has to say two things. Preparing it took estimates, [two] and actual results could differ. [cut] The draft tells readers not to worry, so replace it. [new] Actual results could differ from those estimates.

## Three months, from the day you buy (equivalents)

```screen
# Cash equivalents: count from the day of purchase
list
- (x@one) with original maturities of one year or less
- (x@rem) @c2 with **remaining** maturities of three months or less
- (v@new) @c3 purchased with **original** maturities of three months or less
timeline 0..5
- @buy 0 Bought ;; 5 months to go
- @dec 4 December 31 ;; 1 month to go
- @buy 5 ^ Matures
- @span span green 0..5 Five months, so never a cash equivalent
```

Next, cash equivalents. The draft counts investments that mature within a year. [one] That's too long. The limit is three months, and the manual says so too. But two of the choices have three months in them, so read closely. [c2] One counts what's left on the balance sheet date, [c3] and the other counts from the day of purchase. Does that matter? [buy] Say that Ashgrove buys a note with five months to go. [dec] On December 31, there's only one month left. Is it a cash equivalent now? [span] No. It had five months to go when Ashgrove bought it, and that never changes. [rem] So it isn't what remains. [new] It's three months or less from the day you buy.

## The right words for FIFO (inventory)

```screen
# Inventories: the costing method picks the test
table How the inventory is costed | Measured at the lower of
- @fifo FIFO or average cost | Cost and **net realizable value**
- @lifo LIFO or the retail method | Cost and **market**
doc Note 1: inventories
- ...measured at ~~@cut the lower of cost and market~~, with cost determined by... (FIFO)...
- @new! ==@new ...the lower of cost and net realizable value...==
--- @amt
# True, and still in the wrong place
doc Note 1: inventories
- @sent ~~@out At December 31, Year 2, inventories consisted of raw~~
- ~~@out+0.4 materials of $412,000 and finished goods of $968,000.~~
list tight
- (v@ok) Both amounts agree with the email
- (x@out) But Note 1 is for methods
- (x@four) And Note 4 already has the amounts
```

The next one catches a lot of people, because "the lower of cost and market" sounds familiar. It's a real rule, but it goes with other costing methods. [fifo] With FIFO or average cost, you compare cost with net realizable value. [lifo] Market is for LIFO, and for the retail method. Which one does Ashgrove use? The same sentence of the draft tells you: FIFO. [cut] So take out market, [new] and put in net realizable value. [amt] Right after that, there's a sentence with amounts in it. [sent] $412,000 of raw materials, and $968,000 of finished goods. [ok] Check them against the email, and they're right. So does the sentence stay? [pause 1.5] [out] No. The policies note describes methods, not amounts, [four] and these amounts are already in Note 4. This is why you ask two questions. If you only asked whether the sentence was right, you'd keep it.

## The two that are fine (keep)

```screen
# Two passages already agree with the manual
[left 50]
cap @prop Property and equipment
list tight
- (v@p1) Stated at cost
- (v@p2) Straight-line, 5 to 30 years
- (v@p3) Land is not depreciated
[right]
cap @rev Revenue
list tight
- (v@r1) When control transfers
- (v@r2) On delivery to the customer's distribution center
[full]
strip done 1 @tot 3 replaced, 1 deleted, 2 kept
note @orig Choose [Original text] ;; @dont A review is not a hunt for ten mistakes.
```

The last two passages in Note 1 are about property and revenue. [prop] Check property one piece at a time. [p1] The draft says cost, and so does the manual. [p2] Straight-line, over 5 to 30 years. The same. [p3] Land isn't depreciated. The same. [rev] Now revenue. [r1] The draft recognizes it when control transfers, [r2] on delivery to the customer's distribution center. The manual agrees again. [orig] So keep both. You've just changed four passages in a row, so it's tempting to go on fixing things. [dont] Don't. If a passage agrees with the exhibit and with the rule, the original text is the answer. [tot] That's Note 1. Three replaced, one deleted, and two kept.

## Who counts as related? (related)

```screen
strip 2
# Start with who controls whom
tree
- @ceo ==@both The CEO==
  - @ash Ashgrove ;; Owns 70%
    - @logi Ashgrove Logistics ;; Wholly owned
  - @ced Cedar Hollow ;; Owns 100%
  - @bro Brookfield Kitchens ;; Owns 85%
```

Now Note 9. Before you check the passages, sort out who's who. [ceo] The email puts one person in the middle of everything: the CEO, [ash] who owns 70% of Ashgrove. [logi] Ashgrove has a delivery company of its own, Ashgrove Logistics. [ced] The CEO also owns all of Cedar Hollow, the company with the jars, [bro] and 85% of Brookfield Kitchens, a competitor. [both] With the same person on both sides of a deal, you can't assume that the terms are fair. That's why this note exists.

## What was bought, not what was paid (purchases)

```screen
# Report what was bought, and what is owed
[left 42]
list tight
- @w1 Who it is, and what was done
- @w3 The dollar amount
- @w4 What is owed at year-end
[right]
tacct Payable to Cedar Hollow
- (hl@true) @paid left Paid | 1,712,000
- @inv right Invoiced | 1,860,000
- @owe right (total) Owed | 148,000
[full]
doc Note 9: Cedar Hollow
- @w3 ~~@new Payments... were $1,712,000...~~ ~~@trap and no amounts were due...~~
- @new! ==@new Purchases... were $1,860,000... and the Company owed... $148,000...==
```

So what does the note have to say about Cedar Hollow? [w1] What the relationship is, and what the two companies did with each other. The draft has that. [w3] Then the dollar amount, [w4] and what's still owed at the end of the year. The draft gets both of those wrong. [inv] Cedar Hollow sent invoices for $1,860,000. That's what Ashgrove bought. [paid] It paid $1,712,000. [owe] So it still owes $148,000. [trap] The draft says that nothing was due, and it reports the payments. [true] They really were $1,712,000, and that's what makes this a good trap. The number is true, but it isn't the one that the note needs. [new] Put in what Ashgrove bought, and what it still owes.

## Two sentences to cut (cuts)

```screen
# You can only say it if you can support it
doc Note 9: Cedar Hollow
- @cl ~~@cut1 Prices paid to Cedar Hollow are equivalent to those~~
- ~~@cut1+0.4 that prevail in arm's-length transactions.~~
list
- @why The CEO set the prices, and no one has compared them
- (x@bel) "Management believes that..." ;; The same claim, with no more support
--- @log
# The consolidated group paid nobody
table | Logistics' books | Ashgrove's books | Consolidated
- Delivery revenue | @lr 2,100,000 | | @con 0
- Delivery expense | | @ae (2,100,000) | @con 0
doc Note 9: Ashgrove Logistics
- ~~@cut2 ...charged the Company $2,100,000 for delivery services.~~
```

[cl] Now the sentence we started with. Can Ashgrove say that these are arm's-length prices? Only if it can support that. [why] And it can't. The CEO set the prices, and nobody has ever checked them against another supplier's. [bel] One of the choices says "management believes." That's the same claim, with no more evidence behind it. [cut1] So delete the whole sentence. [log] The next one is about the delivery company. It charged Ashgrove $2,100,000, and that's true. [lr] On its own books, Logistics has revenue. [ae] On its own books, Ashgrove has an expense. [con] But these are consolidated statements. They show the two as one company, so the charge is eliminated. [cut2] What's been eliminated doesn't have to be disclosed here, so delete this one too. If Logistics issued statements of its own, they'd still disclose it.

## No deals, and still in the note (control)

```screen
# Control matters, even with no transactions
[left 50]
svg h=304 w=760
<path data-at="own" data-fx="draw" d="M350 62L190 124M410 62L570 124" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="same" data-fx="draw" d="M190 186L340 254M570 186L420 254" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="380" y="44" text-anchor="middle" font-size="40" font-weight="600" fill="var(--text)">The CEO</text>
<text x="170" y="168" text-anchor="middle" font-size="40" font-weight="600" fill="var(--text)">Ashgrove</text>
<text data-at="bro" x="580" y="168" text-anchor="middle" font-size="40" font-weight="600" fill="var(--text)">Brookfield</text>
<text data-at="same" x="380" y="298" text-anchor="middle" font-size="40" fill="var(--text)">The same grocery chains</text>
[right]
list
- (x@no) The draft: "no transactions"
- @yes The rule: could the control change the company's results?
[full]
doc Note 9: the CEO's other companies
- @new! ==@new ...this control could significantly affect the Company's results.==
```

The last passage is the one to watch. The CEO owns other companies, and the draft says so, but it doesn't describe them. [no] Its reason is that Ashgrove had no transactions with them. That sounds sensible. [bro] But think about Brookfield. [own] The CEO controls both companies, [same] and they sell soup to the same grocery chains. The CEO could send an order to either one. So Ashgrove's sales might look very different if it were on its own. [yes] And that's the test. If common control could significantly change the company's results, you disclose the relationship, even with no transactions at all. So the draft's sentence goes, [new] and Brookfield goes in. One of the choices combines Brookfield's results with Ashgrove's. No. Ashgrove doesn't own Brookfield. The CEO does.

## Prove it (check)

```screen
strip 3
strip done 2 @start 2 replaced, 2 deleted
# All ten answers
[left 50]
table tight Note 1 | Answer
- @a1 Use of estimates | Replace
- Cash equivalents | Replace
- Inventories: the test | Replace
- Inventories: the amounts | Delete
- Property and equipment | Keep
- Revenue recognition | Keep
[right]
table tight Note 9 | Answer
- @b1 Cedar Hollow purchases | Replace
- Arm's-length prices | Delete
- Ashgrove Logistics | Delete
- The CEO's other companies | Replace
--- @turn
strip done 3 @k7 Every fact has a place
# Now go through the email, a fact at a time
table tight The email says | Where it ended up
- @k1 Bought $1,860,000, and owed $148,000 | Note 9
- @k3 Paid $1,712,000 | @k3b Left out, but it ties
- @k4 No one compared the prices | The sentence is gone
- (hl@miss) @k5 The CEO controls Brookfield | Note 9
- @k6 Logistics charged $2,100,000 | Eliminated
- @k7 Inventory amounts | Note 4
```

[a1] So here are all ten. In Note 1, three replaced, one deleted, and two kept. [b1] In Note 9, two replaced, and two deleted. But there's no balance sheet to land on here, so how do you prove it? [turn] Turn it around. You went from the draft to the exhibits. Now go from the exhibits to the draft, and make sure that every fact has a place. [k1] The purchases and the amount owed are in Note 9. [k3] The payments are left out, [k3b] but they tie. $1,860,000, minus $148,000, is $1,712,000. [k4] Nobody compared the prices, and that sentence is gone. [k5] Brookfield is in. [k6] Logistics is eliminated. [k7] The inventory is in Note 4. And the farm, we let go. This is how you catch what's missing. [miss] The draft never mentioned Brookfield, and you could read it ten times without noticing.

## The habits to keep (recap)

```screen
# Five habits for a draft to review
recap
- @r1 Read every part first | @r1 Two notes, ten passages
- @r2 Does it belong? Then, is it right? | @r2 Right amounts, wrong note
- @r3 Leave alone what agrees | @r3 Property and revenue
- @r4 Match the number to the question | @r4 Bought, not paid
- @r5 Prove it from the other side | @r5 Every fact in the email
```

Here's what to keep for the next draft you review. [r1] Read every part first. [r2] Ask whether a sentence belongs, and only then whether it's right. [r3] Leave alone what agrees. [r4] Match the number to the question. An amount can be true, and still be the wrong one. [r5] And prove it from the other side. Take each fact in the exhibits, and find its place in the notes.

## Where to go next (outro)

That's a whole note review. [links] It's free on cpabear.com, along with the full chapter on the notes. [next] In the next video, we'll start on the assets, with the one that seems the simplest: what counts as cash. [date] See you there.
