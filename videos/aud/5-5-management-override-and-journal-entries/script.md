---
number: 5.5
title: Management override: // three tests in every audit
subtitle: What do you do when the boss can skip the rules?
bear: flag
voice: Boyd
spoken: shine
links: Limitations of Controls and Management Override: the chapter, practice questions, and a simulation
---

## What management override is (hook)

```screen
# The boss can __@bos* go around the controls__
[left 38]
image around-gate 1:1 w=500
[right]
big @mo __@mo+0.3* Management override__
list plain
- @els The controls __@els+0.4 work for everybody else__
- @tel The boss tells somebody // to __@tel+1.0=yellow skip them__
--- @hs
# The SEC said it happened __@ti1 at HealthSouth__
logo healthsouth
[left 38]
image hospital 1:1 w=460
[right]
list plain
- @hos It ran __@hos+0.2 surgery and rehab centers__
- @h14 Earnings too high by // __@b14* at least $1.4 billion__
- @je Made up with __@je+0.2* journal entries__
[full]
small @h14 SEC v. HealthSouth Corporation, complaint, March 19, 2003
--- @ev
# So there are __@ti2 three tests__, in every audit
cards h=250
- @t1 ![ledger] __@t1+0.1 Journal entries__
- @t2 ![telescope] __@t2+0.1 Estimates__
- @t3 ![handshake] __@t3+0.1 Big, unusual deals__
text @no1 Even if you __@no1+0.4 trust the people__ who run it
```

Management override is when [bos] the boss goes around the company's own controls. [mo] [els] The controls aren't broken. They work for everybody else. [tel] But the boss can tell somebody to skip them. [hs] In 2003, the SEC sued a company called [ti1] HealthSouth, [hos] which ran surgery and rehab centers all over the country. [h14] It said that HealthSouth's earnings were too high by [b14] at least $1.4 billion, and that the company had made the numbers up, [je] with journal entries. [ev] Management in any company could do something like this. So in every audit, there are [ti2] three tests: [t1] journal entries, [t2] estimates, and [t3] big, unusual deals. [no1] You do them even if you trust the people who run the company. [title] In this video, we'll see [limits] what controls can't do, and [line] when it's fine to skip one. Then we'll do the three tests at a company that runs movie theaters: [all] on its entries, [lean] its estimates, and [deal] one strange deal.

## What controls can't do (limits)

```screen
# Every set of controls __@ti1 has limits__
cards h=210
- @c1 ![signpost] __@c1+0.4 Bad judgment__ ;; Someone decides wrong
- @c2 ![sticky-notes] __@c2+0.4 Mistakes__ ;; Someone is tired
- @c3 ![answer-keys] __@c3+0.8* Collusion__ ;; __@two Two people__ work together
- @c4 ![cash] __@c4+0.4 Cost__ ;; Some are not worth it
--- @c5
# And __@ti2 the fifth limit__ is the boss
[left 38]
image boss 1:1 w=480
[right]
big @sm A small company, with // __@sm+1.0 three people in the office__
list plain
- @own The owner __@own+0.3 checks everything__
- @who But __@who+0.3=yellow* who checks the owner__?
```

No set of controls is perfect, and the exam likes to ask you [ti1] why. [c1] People use bad judgment. [c2] They make mistakes, because they're tired, or they misread something. [c3] There's collusion, when [two] two people work together to get around a control that needs both of them. [c4] And a control costs money, so a company doesn't pay for one that isn't worth it. [c5] And then there's [ti2] management override. [sm] Think of a small company, with three people in its office. You can't split the work up very well, [own] so the owner checks everything. [who] But who checks the owner?

## When it's fine to skip a control (line)

```screen
# __@ti1 Sometimes, you have to__ skip a control
[left 38]
image courthouse 1:1 w=480
[right]
big @co Bear Co. has to pay // __@c250 $250,000 in two days__
list plain
- @wk Its normal payments __@wk+0.4 take a week__
- @cfo The CFO approves a __@wir wire by hand__
small @cfo CFO: chief financial officer
--- @int
# What did the CFO __@ti2 do next__?
table | __@inn* Intervention__ | __@ov2=yellow* Override__
- @wr The records | The reason is __@wr+0.5 written down__ | @ov The payment is __@ov+1.2=yellow left out__
- @tl The audit committee | __@tl+0.3 Is told__ | @nb __@nb+0.1=yellow Is not told__
- @pu What it was for | A court order | @pu2 __@pu2+0.2=yellow Better-looking numbers__
```

Now, skipping a control isn't always wrong. [co] Say that a court tells Bear Co. to pay [c250] $250,000 in two days, [wk] and its normal payments take a week. [cfo] So the CFO, the chief financial officer, approves [wir] a wire by hand. [ti1] That's fine. [int] What matters is [ti2] what happens next. [wr] Say that the CFO writes down the reason, [tl] and tells the audit committee. That's called [inn] intervention. It's out in the open, and it's for [pu] a good reason. [ov] But say that the CFO leaves the payment out of the books, [nb] and tells nobody, [pu2] so that the year looks better. That's [ov2] override. So ask what it was for, and whether anybody hid it.

## A risk in every audit (every)

```screen
# You can __@ti1=yellow* never set it aside__
table | Fraud in revenue | Management override
- @fr A fraud risk? | @fr Yes | @fr __@fr+0.5 Yes__
- @sg A significant risk? | @sg Yes | @sg __@sg+0.5 Yes__
- @rv Can we set it aside? | @rv __@rv+0.6 Yes, sometimes__ | @nv __@nv+0.2=yellow* No__
--- @th
# __@ti2 Three common ways__, and a test for each
table How they do it | What we do
- @w1 A __@w1+0.2 made-up entry__ | @x1 __@x1+0.1* Test the journal entries__
- @w2 An __@w2+0.2 estimate that leans__ | @x2 __@x2+0.1* Look for bias__
- @w3 A __@w3+0.2 big, unusual deal__ | @x3 __@x3+0.1* Ask what it is for__
small @bth The same three under AICPA standards (nonissuers) and PCAOB standards (issuers)
```

Because the boss can do this in any company, the standards call it [fr] a fraud risk, and [sg] a significant risk, in every audit. [rv] With revenue, you can sometimes decide that the fraud risk doesn't apply. [nv] With override, [ti1] you never can. [th] There are [ti2] three common ways to do it. [w1] One is a made-up journal entry, [w2] one is an estimate that leans the way management wants, and [w3] one is a big, unusual deal. So we have a test for each. [x1] We test the entries, [x2] we look for bias in the estimates, [x3] and we ask what the deal is for. [bth] They're the same three for a private company and for a public one.

## Test one: get every entry (all)

```screen
# One of these __@ti1 is fake__
[left 38]
image cinema 1:1 w=480
[right]
big Cub Entertainment runs movie theaters
list plain
- @n40 __@n40+0.4 About 40,000__ journal entries this year
- @allm First, do we have __@allm+0.2* all of them__?
- @mis A fake one could be __@mis+0.3=yellow missing // from the list__
--- @e1
# The list has to __@ti2 explain the change__
bridge h=430 $
- @e1 (start) January 1 | 4200000
- @e2 Entries on the list | +1900000
- @e3 (total) December 31 | 6100000
text @gd It agrees with the ledger, so __@gd2 nothing seems to be missing__
text @rf This is called __@rf+0.2* a roll-forward__
--- @led
# Some changes are __@ti3=yellow not in the ledger__
[left 38]
image books-close 1:1 w=480
[right]
big @sp Changes in __@sp+0.2* a spreadsheet__
list plain
- @lt Made __@lt+0.1 late__
- @snr By __@snr+0.1 senior people__
- @few And __@few+0.1 hardly anybody checks them__
small @tst On the exam: top-side entries, eliminations, and reclassifications
--- @c6
# Which ones do we test? __@ti5 The end of the year__
timeline 0..13 pad=130
- @c6 0 January 1
- @c6 12 December 31
- @ti5 span green 11..13 __@ti5+0.4 Always here__
- @c7 span gray 0..11 And __@c7+0.6 think about the rest__
--- @chart
# The big ones, __@ti4 around year-end__
chart h=560 x=0..18 y=0..2400000:800000 $ xt="0 December 25, 6 December 31, 11 January 5, 18 January 12" right=150
- @chart dot gray 0.6,240000
- @chart dot gray 1.2,90000
- @chart dot gray 1.7,410000
- @chart dot gray 2.3,160000
- @chart dot gray 2.8,60000
- @chart dot gray 3.3,330000
- @chart dot gray 3.9,120000
- @chart dot gray 4.3,520000
- @chart dot gray 4.8,210000
- @chart dot gray 5.2,70000
- @chart dot gray 5.6,380000
- @chart dot gray 6,640000
- @chart dot gray 6.4,280000
- @chart dot gray 6.9,150000
- @chart dot gray 7.5,460000
- @chart dot gray 8.1,190000
- @chart dot gray 8.6,90000
- @chart dot gray 9.2,350000
- @chart dot gray 9.8,230000
- @chart dot gray 10.4,130000
- @close vline gray 11 at=11.3,2150000 ;; Books closed
- @hit dot green 15,1652400
- @hit ring 15,1652400
```

We're auditing Cub Entertainment, which runs movie theaters. It made [n40] about 40,000 journal entries this year, and one of them [ti1] is fake. [allm] Before we pick any, we have to know that we've got them all. [mis] A fake entry could be the one that isn't on the list. So we test the list. [e1] Here's one account, at $4.2 million on January 1. [e2] The entries on the list add $1.9 million. [e3] That gets us to $6.1 million, [gd] and the ledger says the same thing at the end of the year. So the list [ti2] explains the whole change, and [gd2] nothing seems to be missing. [rf] This is called a roll-forward. [led] But some changes [ti3] never go through the ledger. [sp] They're made in a spreadsheet, while the statements are being put together. [lt] They're made late, [snr] by senior people, [few] and hardly anybody checks them. [tst] The exam calls them top-side entries, eliminations, and reclassifications. We test those, too. [c6] So which ones do we test? Always the ones at [ti5] the end of the year, because that's where this often happens. [c7] Then we think about whether we need to test the rest of the year, too. [chart] Now, a computer can look through the whole list. These are the bigger entries [ti4] around year-end. [close] The books closed on January 5. [hit] So what's this one doing here, four days later?

## Test one: pick the odd one (clues)

```screen
# __@ti1 Three odd things__ on one entry
[left 50]
doc Journal entry 38,214 ;; Cub Entertainment
- @c0 Dated | __@dt December 31__
- (hl@c1b) @c0 Posted | January 9, 11:42 p.m.
- (hl@c2b) @c0 Account | Other revenue
- (hl@c3b) @c0 Explanation | Blank
- @c0 By | L. Reyes, accountant
- @c0 Amount | $1,652,400
[right]
table tight Ask | What would be odd
- @c1 When? | After closing
- @c2 Where? | Rarely used
- @c3 Why? | No reason
- @c4 Who? | __@c4b Never posts__
- @c5 How much? | __@c5b Round number__
--- @inn
# Several clues are __@sev2* a reason to ask__
[left 38]
image statement-detective 1:1 w=480
[right]
list plain
- @inn One clue can be __@inn+0.9 innocent__
- @inn2 Accountants do __@inn2+0.5 post things after closing__
- @sev But __@sev+0.5=yellow several on one entry__?
--- @bh
# There is __@bh+0.4=yellow nothing behind it__
[left 38]
image review-talk 1:1 w=480
[right]
list
- (x@q1) @q1 __@q1+0.2 A contract__? No
- (x@q2) @q2 __@q2+0.2 An invoice__? No
- (x@q3) @q3 __@q3+0.4 Any cash__? No
text @seen We ask __@seen+0.3 the people who // keep the books__, __@pt* in every audit__
text @qt "The vice president of sales // __@qt+1.2=line told me to__."
--- @why
# Why would somebody __@ti2b want this entry__?
stack max=6000000 Cub Entertainment's profit
- @p1 gray 3400000 __@p1+0.9 $3,400,000__ ;; Without the entry
- @p2 green 1652400 $1,652,400 ;; __@p2+0.4 The entry__
- (mark) @p3 5000000 Bonus target
text @p3 At __@bt* $5,000,000__, the managers get __@bn a bonus__
```

[c0] Let's look at it. [c1] When was it posted? It's dated [dt] December 31, but somebody posted it [c1b] on January 9, at 11:42 at night. That's after closing. [c2] Where did it go? To an account called [c2b] other revenue, and nothing else went there all year. [c3] And why was it made? That box is [c3b] blank. [c4] Now, who posted it? An accountant, who does this every day, so that's normal. If it were [c4b] somebody who never makes entries, that would be a clue. [c5] And how much is it? It isn't [c5b] a round number, which would be a clue, too. So this one has [ti1] three. [inn] Any one of these can be innocent. [inn2] Accountants do post things after closing. [sev] But when there are several on one entry, [sev2] you stop and ask. [bh] Now we ask for what's behind the entry. [q1] Is there a contract? No. [q2] An invoice? No. [q3] Has anybody paid? No. [seen] We also ask the people who keep the books if they've seen anything odd. We do that [pt] in every audit, because it's part of this test. And the accountant tells us, [qt] "The vice president of sales told me to." [why] So why would somebody [ti2b] want this entry? [p1] Without the entry, Cub made $3,400,000. [p2] With it, it made a little over $5 million. [p3] And at exactly [bt] $5 million, the managers get [bn] a bonus. So now we can see what the entry may be for.

## Don't let them guess your test (guess)

```screen
# The SEC said these assets __@fk=yellow did not exist__
logo healthsouth
[left 38]
image fake-equipment 1:1 w=480
[right]
big @h1 Fake __@h1+1.4 property and equipment__
list plain
- @h2 Center __@h2+0.2 by center__
- @h2b __@h2b+0.2* A different amount__ at each one
[full]
small @h1 SEC v. HealthSouth Corporation, complaint, March 19, 2003
--- @h3
# And it said __@ti1=yellow the entries stayed small__
logo healthsouth
svg h=400
<g data-at="abv" data-fx="fade"><text x="0" y="42" hl="abv+0.8">Above this line, the auditors asked</text><path d="M0 84H1240" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" /></g>
<g data-at="ti1"><picture name="fake-equipment" x="140" y="310" width="240" height="180" /><picture name="fake-equipment" x="460" y="310" width="240" height="180" /><picture name="fake-equipment" x="780" y="310" width="240" height="180" /><picture name="fake-equipment" x="1100" y="310" width="240" height="180" /></g>
<text x="0" y="384" data-at="ti1">Below it, they did not</text>
big @hq "...__@hq+0.1=line careful not to exceed the threshold__..."
small @h3 From the same complaint. It does not say what the amount was.
--- @les
# If they know your test, __@ti2=yellow they know where to hide__
[left 38]
image search 1:1 w=480
[right]
big @unp __@unp+0.1* Unpredictability__
list plain
- @so1 Test __@so1+0.2 some small entries__, too
- @so2 __@so2+0.2 Change what you test__ from year to year
- @so3 Do not __@so3+0.2 tell them first__
```

So can we just test the big entries? Here's why that isn't enough. [h1] The SEC said that HealthSouth's books had property and equipment that [fk] didn't exist, [h2] center by center, [h2b] with a different amount at each one. [h3] It also said that HealthSouth knew [abv] what the auditors asked about: only additions above a certain amount. So, the SEC said, [ti1] the company kept them small. It was, quote, [hq] "careful not to exceed the threshold." [les] If the client knows what you test, [ti2] it knows where to hide things. [so1] So look at some small entries, too. [so2] Change what you test from year to year, [so3] and don't tell them about it first. The standards call that [unp] unpredictability.

## Test two: which way they lean (lean)

```screen
# __@ti1 A low estimate__ makes profit look better
[left 38]
image refund-window 1:1 w=480
[right]
big @t2 What will ticket refunds cost?
list plain
- @gl Guess __@gl+0.4=yellow too low__, // and sales look bigger
- @bk So look back: __@rr* a retrospective review__
--- @y1
# Too low, __@ti2=yellow three years in a row__
columns h=430 $
- (legend) gray Refunds that Cub Entertainment expected
- (legend) green Refunds that it paid
- @y1 Year 1 | ((@y1a=black 400000)) | ((@y1b 480000))
- @y2 Year 2 | 420000 | ((@y2b 500000))
- @y3 Year 3 | 450000 | ((@y3b 540000))
text @can One miss __@can+0.4 is not an error__. Three, all one way, are __@pat+0.4=yellow* a pattern__
--- @each
# Do they __@ti3=yellow all lean one way__?
[left 38]
image tilted-scale 1:1 w=480
[right]
list plain
- @each Each one may be __@each+0.6 reasonable__
- @all1 All toward more profit: // that is __@bia=yellow* bias__
- @tw1 Look at this year's __@tw1+0.4 all together__
- @tw2 And __@tw2+0.1 look back__ at last year's
```

The second test is estimates. [t2] Cub has to estimate what it'll pay back on canceled tickets. [gl] If it guesses too low, [ti1] its profit looks better, and it didn't need a fake entry. [bk] So we look back, and compare last year's estimate with what really happened. That's called [rr] a retrospective review. [y1] In Year 1, Cub expected [y1a] $400,000, and it paid [y1b] $480,000. [can] That can happen. One miss doesn't make last year's statements wrong. [y2] In Year 2, it paid [y2b] more than it expected again. [y3] And in Year 3, [y3b] again. That's [ti2] three in a row, [pat] and now it's a pattern. [each] Any one of a company's estimates can be reasonable by itself. [all1] But if they [ti3] all lean toward more profit, that's [bia] bias. [tw1] So we look at this year's estimates all together, [tw2] and we look back at last year's.

## Test three: why do this deal? (deal)

```screen
# A big gain, __@ti1=yellow three days before year-end__
[left 38]
image theater 1:1 w=460
[right]
big @sut __@sut+0.5* A significant unusual transaction__
stack max=9000000 Sold for __@pr9 $9,000,000__ on __@dec December 28__
- @d1 gray 5000000 $5,000,000 ;; __@d1+0.8 On the books__
- @gn green 4000000 __@gn+0.3* $4,000,000__ ;; Gain
--- @o1
# And the buyer __@o1d=yellow hardly paid anything__
columns h=450 $
- (legend) gray What Cub Entertainment gets for the theater
- @o1 Cash now | ((@o1c 300000))
- @o1b Owed over 10 years | ((@o1e=black 8700000))
--- @o2
# What __@ti2 bothers you__ about it?
table What is odd | What we do
- @o2 The buyer was __@nov=yellow formed in November__ | @a2 Find out __@a2+0.4 who is behind it__
- @a1 It __@a1+0.3=yellow still owes $8,700,000__ | @a1b Ask if it __@a1b+0.4 can really pay__
- @o3 The board __@nev=yellow never approved it__ | @a3 __@a3+0.2 Read the minutes__ and the contract
--- @mn
# __@ti3 What is this deal for__?
[left 38]
image empty-front 1:1 w=500
[right]
big @br Is there __@br+0.2* a business reason__?
list plain
- @nor If not, it may only be there // to __@fl=yellow fool the readers__
- @rel Watch for __@rel+0.3 related parties__
```

The third test is for [sut] significant unusual transactions. Those are big deals that aren't part of the normal business. On [dec] December 28, Cub sold an old theater. [d1] It was on the books at $5 million, and it sold for [pr9] $9 million. [gn] So there's a $4 million gain, just [ti1] three days before the end of the year. [o1] And the buyer [o1d] hardly paid anything. It gave Cub [o1c] $300,000 in cash, [o1b] and it owes [o1e] the other $8.7 million, over ten years. [o2] What [ti2] bothers you about that? The buyer is a company that was [nov] formed in November. [a2] So we find out who's behind it. [a1] It owes almost all of the price, [a1b] so we ask if it can really pay. [o3] And Cub's board [nev] never approved the sale. [a3] We know, because we read the board's minutes, and the contract. [mn] All of that leads to one question: [ti3] what's this deal for? [br] Is there a business reason, apart from what it does to the numbers? [nor] If there isn't, somebody may have done it to [fl] fool the people who read the statements. [rel] And watch for related parties, like a buyer who's a relative of the CEO.

## When three tests aren't enough (more)

```screen
# There are __@ti1 other ways__, too
table What management does | How we find it
- @m1 Keeps the books open, so __@m1+0.6 January's // sales land in December__ | @m1b __@m1b+0.3 Check the shipping dates__
- @m2 Holds a December bill __@m2+0.6 until January__ | @m2b Look at what is __@m2b+0.6 paid after year-end__
- @m3 Makes a __@m3+0.3 side agreement__ // that is not in the books | @m3b __@m3b+0.3 Ask the customer__
--- @sd
# Some promises are __@ti2=yellow kept off the books__
[left 38]
image side-letter 1:1 w=500
[right]
big @sd A __@sd+0.4* side agreement__
list plain
- @rt "Send it all back, if you want"
- @rec Ask __@rec+0.6 the customer__
- @sls And __@sls+0.2 the sales staff__
--- @hi
# The three tests are __@ti3* the least we do__
table When the risk is higher | We do more
- @hi1 Nature | More evidence from __@hi1+1.0* outside the company__
- @hi2 Timing | More of the work __@hi2+0.9* close to year-end__
- @hi3 Extent | __@hi3+0.6* More entries__ tested
```

Those are the three common ways, but there are [ti1] others. [m1] Management can keep the books open after year-end, so that January's sales land in December. [m1b] So we check the shipping dates. [m2] It can hold a December bill until January, [m2b] so we look at what gets paid after year-end. [m3] And it can make a side agreement, so [m3b] we ask the customer. [sd] That's a promise that [ti2] isn't in the contract, or in the books. [rt] For example, "You can send it all back if you don't sell it." The company's own records won't show it. [rec] So we ask the customer, [sls] and the sales staff, too. [hi] So the three tests are [ti3] the least that we do. Say there's a new CEO, with a tough target, and a board that doesn't ask questions. Then we do more. [hi1] We get more evidence from outside the company. [hi2] We do more of the work close to year-end. [hi3] And we test more entries.

## Three tests, every time (recap)

```screen
# What to do in every audit
recap
- @r1 :crown: Override | It is a risk __@z1* in every audit__
- @r2 :file-pen: Intervention | It is __@z2* out in the open__, for a good reason
- @r3 :notebook-text: Journal entries | __@z3* Get them all__, then pick the odd ones
- @r4 :scale: Estimates | See if they __@z4* all lean one way__
- @r5 :handshake: Big, unusual deals | Ask for __@z5* the business reason__
- @r6 :shuffle: Your tests | __@z6* Do not let them guess__
```

So, [r1] management override is a risk [z1] in every audit. [r2] Intervention is different. It's [z2] out in the open, and for a good reason. [r3] Test journal entries: [z3] get them all first, then pick the odd ones. [r4] Test the estimates, and see if they [z4] all lean one way. [r5] For a big, unusual deal, ask for [z5] the business reason. [r6] And [z6] don't let them guess what you'll test.

## Where to go next (outro)

[links] So when every control says that a number is fine, ask one more question: who could have told somebody to skip them? [next] In the next video, the company broke a law, and it's up to you to work out who has to hear about it.
