---
number: 13.5
title: Subsequent events
subtitle: The year is over, but the statements are not out yet
bear: coffee
voice: Boyd
spoken: shine
links: Subsequent Events: the chapter, practice questions, and simulations
---

## After the year ends (hook)

```screen
# The year is over, and __@ti1 things keep happening__
timeline 0..10 pad=130
- @y1 0 December 31 ;; The year ends
- @y1 span gray 0..10
- @a1 2.6 ^ A customer goes __@a1b bankrupt__
- @a2 5 A lawsuit is __@a2b settled__
- @a3 7.4 ^ A warehouse __@a3b burns down__
- @a5 10 March 1 ;; The statements come out
text @a4 Does any of it change __@a4b* the year that just ended__?
--- @mor
# Morgan Stanley's 2014 __@ti2 was not finished__
logo morgan-stanley
timeline 0..10 pad=170
- @m1 0 w=380 December 31, 2014 ;; The year ends
- @m2 4 ^ w=460 January 20, 2015 ;; It announces its earnings
- @m3 8 w=520 February 25, 2015 ;; It sets aside __@m3b $2.8 billion__ more for legal matters
text @m4 Its annual report __@m4b* was not out yet__
small Morgan Stanley's Form 10-K for 2014
--- @why
# So the cost went into __@ti3 2014__
logo morgan-stanley
[left 40]
image newspaper 1:1 w=440
[right]
list plain
- @w1 Income already announced: // __@w1b* $2.7 billion lower__
- @w2 That is __@w2b $1.35 a share__
- @w3 The mortgages were __@w3b* years old__
- @w4 "a __@w4b=line recognizable subsequent event__"
small Morgan Stanley's Form 10-K for 2014
```

[y1] A company's year ends on December 31. But its statements come out weeks later, and [ti1] things keep happening. [a1] A customer goes [a1b] bankrupt. [a2] A lawsuit is [a2b] settled. [a3] A warehouse [a3b] burns down. [a5] And then the statements come out. [a4] So does any of that change [a4b] the year that just ended? [mor] Here's one that did. [m1] Morgan Stanley's year ended on December 31, 2014. [m2] In January, it announced what it had earned. [m3] Then, on February 25, it set aside [m3b] $2.8 billion more for legal matters, mostly for a settlement over its old mortgage business. [ti2] But 2014 wasn't finished, [m4] because its annual report [m4b] wasn't out yet. [why] So the cost went into [ti3] 2014. [w1] It took [w1b] $2.7 billion off the income that the bank had already announced, [w2] or [w2b] $1.35 a share. [w3] Why 2014? Because the mortgages were [w3b] years old, so the problem was there before the year ended. [w4] Morgan Stanley called it, quote, "a [w4b] recognizable subsequent event." [title] In this video, we'll see [window] how long a company has to keep looking, and [test] the question that sorts every event. Then we'll [more] change some numbers, [disclose] write a note, and [sort] sort five more. After that, [trap] two events that break the pattern, and [dividends] what a dividend does. Last, [again] what if the statements are issued again?

## How long do you have to look? (window)

```screen
# It depends on __@ti1 who the company is__
timeline 0..10 pad=130
- @c1 0 December 31 ;; The year ends
- @c2 5 February 20 ;; Available to be issued
- @c4 10 March 1 ;; Issued
- @c5 span row=1 green 0..10 Files with the SEC: __@c5b* until they are issued__
- @c6 span row=2 gray 0..5 Most others
--- @who
# Something happens on __@ti4 February 25__
buckets h=250
- @c3 ![shareholders] Files with the SEC
  - @c7 Its statements __@c7b are not issued yet__
  - @c8 It __@c8b* has to deal with it__
- @c9 ![office] Most others
  - @c10 They stopped __@c10b on February 20__
  - @c11 So it __@c11b=yellow* does not__
--- @ava
# What does __@ti2 available to be issued__ mean?
[left 40]
image send-reports 1:1 w=500
[right]
list plain
- @d1 The statements are __@d1b complete__
- @d2 They __@d2b follow GAAP__
- @d3 Everyone who has to approve them // __@d3b* has approved them__
--- @dat
# Most companies __@ti3 give the date__
[left 58]
doc Note 9 ;; Subsequent events
- @e1 We looked at events through
- @e1+0.1 (hl@e1b) February 20, the day that these
- @e1+0.2 statements were available to be issued.
[right]
text @e2 SEC filers __@e2b do not need__ // to give the date
text @e3 State and local governments: // __@e3b* give it, too__
```

A subsequent event happens after the year ends, but before the statements are out. When is that, exactly? [ti1] It depends on who the company is. [c1] Say the year ends on December 31. [c2] On February 20, the statements are available to be issued. [c4] On March 1, they're issued. [c5] A company that files with the SEC, the agency that watches the stock market, has to look [c5b] until the day they're issued. [c6] Most others stop once they're available. [who] So say that something happens on [ti4] February 25. [c3] A company that files with the SEC [c7] [c7b] hasn't issued its statements yet, [c8] so it [c8b] has to deal with this. [c9] The other one [c10] stopped looking [c10b] on February 20, [c11] so [c11b] it doesn't. [ava] Now, what does [ti2] available to be issued mean? [d1] The statements are [d1b] complete, [d2] they [d2b] follow GAAP, [d3] and everyone who has to approve them [d3b] has done it. [dat] Most companies have to [ti3] give the date in a note. [e1] They looked through [e1b] February 20, and that's when the statements were available. [e2] SEC filers [e2b] don't need to. The day they filed is public anyway. [e3] State and local governments work like most others, so they [e3b] give the date, too.

## Two shops, two answers (test)

```screen
# Kodiak Corp. has __@ti1 two customers__ who cannot pay
[left 40]
image ski-maker 1:1 w=500
[right]
list plain
- @k1 Kodiak Corp. __@k1b makes skis__
- @k2 Two ski shops owe it // __@k2b $50,000 each__
- @k3 Both go bankrupt // __@k3b on January 20__
- @k4 The answers are __@k4b* not the same__
--- @whx
# Ask __@ti2* why the customer failed__
buckets h=280
- @p1 ![quiet-shop] Pine Ski Shop
  - @p2 It had lost money __@p2b since the summer__
  - @p3 The problem __@p3b* was there at year-end__
- @l1 ![broken-pipe] Lake Ski Shop
  - @l2 A pipe broke __@l2b in January__
  - @l3 At year-end, __@l3b=yellow* nothing was wrong__
--- @nam
# The two types __@ti3 have names__
table | Type I | Type II
- @n1 Also called | __@n1b Recognized__ | __@n2 Nonrecognized__
- @n3 The cause | __@n3b* Was there at year-end__ | __@n4* Came after year-end__
- @n5 The statements | __@n5b Change the numbers__ | __@n6 Disclose it, if it matters__
- @n7 At Kodiak Corp. | Pine Ski Shop | Lake Ski Shop
--- @ent
# Pine Ski Shop goes into __@ti4 the old year__
journal December 31, Year 1
- @j1 Dr __@j1b Credit loss expense__ | 50,000
- @j2 Cr __@j2b Allowance for credit losses__ | 50,000
text @j3 Lake Ski Shop: __@j3b=yellow* no entry in Year 1__
```

[k1] Kodiak Corp. [k1b] makes skis. [k2] At the end of Year 1, two ski shops owe it [k2b] $50,000 each. [k3] On January 20, [k3b] both go bankrupt, so [ti1] neither customer can pay. It's the same day and the same amount. [k4] But they [k4b] don't get the same answer. [whx] Ask [ti2] why each one failed. [p1] Pine Ski Shop [p2] had been losing money [p2b] since the summer. [p3] So at year-end, the problem [p3b] was already there. The bankruptcy just proved it. [l1] Lake Ski Shop was doing fine. [l2] Then, [l2b] in January, a pipe broke and ruined everything it had to sell. [l3] At year-end, [l3b] nothing was wrong. [nam] The two types [ti3] have names. [n1] {Type I|Type one} is [n1b] recognized, and {Type II|type two} is [n2] nonrecognized. [n3] In {Type I|type one}, the cause [n3b] was there at year-end. In {Type II|type two}, it [n4] came later. [n5] So {Type I|type one} [n5b] changes the numbers. {Type II|Type two} doesn't. You [n6] disclose it, if leaving it out would mislead people. [n7] That puts Pine on one side, and Lake on the other. [ent] So Pine Ski Shop goes into [ti4] the old year. Say that Kodiak had no allowance for it yet. [j1] Debit [j1b] credit loss expense in Year 1, because the loss was already there. [j2] And credit [j2b] the allowance, because that receivable won't be collected. [j3] For Lake Ski Shop, there's [j3b] no entry in Year 1.

## Two more that change the numbers (more)

```screen
# A lawsuit settles for __@ti1 more than expected__
[left 40]
image gavel 1:1 w=470
[right]
list plain
- @q5 An accident __@q5b* in October__ of Year 1
- @q6 On the books: __@q6b $60,000__
- @q1 Settled in February: __@q1b $85,000__
- @q7 The difference: __@q7b* $25,000__
--- @law
# Year 1 takes __@ti4 the difference__
journal December 31, Year 1
- @q2 Dr __@q2b Loss from litigation__ | 25,000
- @q3 Cr __@q3b Estimated liability__ | 25,000
text @q4 What counts is __@q4b* the day of the accident__
--- @inv
# In February, old skis __@ti2 sell below cost__
[left 40]
image last-skis 1:1 w=470
[right]
text @i0 Kodiak Corp. has __@i0b 500 pairs__ left
columns h=330 $ max=300
- @i1 gray Cost of a pair | ((@i1b=black 300))
- @i2 green Sold for | ((@i2b 260))
text @i3 The price had dropped // __@i3b* before December 31__
--- @wri
# So the inventory was worth __@ti3 less at year-end__
eq @o1 $300 - $260 | = __@o1b $40__ a pair
eq @o2 $40 × 500 pairs | = __@o2b* **$20,000**__
journal December 31, Year 1
- @o3 Dr __@o3b Cost of goods sold__ | 20,000
- @o4 Cr __@o4b Inventory__ | 20,000
```

Here are two more that change the numbers. [q5] Someone got hurt at Kodiak's factory [q5b] in October, and sued. [q6] At year-end, Kodiak had [q6b] $60,000 on the books for it. [q1] In February, it settles for [q1b] $85,000, [ti1] which is more than it expected. [q7] The difference is [q7b] $25,000. [law] The accident was in Year 1, so [ti4] Year 1 takes it. [q2] Debit [q2b] the loss, [q3] and credit [q3b] the liability, because that's what it really owed. [q4] And what counts is [q4b] the day of the accident. If the person had sued in January, the answer would be the same. [inv] Next, inventory. [i0] Kodiak has [i0b] 500 pairs of last year's skis. [i1] They cost [i1b] $300 a pair. [i2] In February, it sells them for [i2b] $260, [ti2] so they went below cost. [i3] And the price had already dropped [i3b] before December 31. [wri] So [ti3] they were worth less at year-end, too. [o1] That's [o1b] $40 a pair. [o2] For 500 pairs, it's [o2b] $20,000. [o3] Debit [o3b] cost of goods sold for the write-down, [o4] and credit [o4b] inventory.

## An event that goes in a note (disclose)

```screen
# A large loss, and __@ti1 no entry__
[left 38]
image ski-warehouse 1:1 w=460
[right]
doc Note 9 ;; Subsequent events
- @s1 (hl@s1b) On January 25, a fire destroyed
- @s1+0.1 one of our warehouses.
- @s2 (hl@s2b) Estimated loss, not insured | $2,000,000
- @s3 (hl@s3b) It is not in these statements.
--- @one
# Now __@ti2 change one fact__
table The fire is on | Year 1's statements | Why
- @t1 January 25 | __@t1b A note__ | __@t1c The warehouse was fine at year-end__
- @t2 December 28 | __@t2b* The loss is recorded__ | __@t2c It happened in Year 1__
--- @bon
# Sometimes __@ti4 words are not enough__
[left 40]
image bond 1:1 w=470
[right]
list plain
- @u4 On February 1, Kodiak Corp. sells // __@u4b $5 million__ of bonds
- @u5 Its liabilities __@u5b almost double__
- @u6 The note can show the balance sheet // __@u6b* as if the bonds were already there__
--- @pro
# That is called __@ti3 pro forma__
table December 31, Year 1 | On the balance sheet | Pro forma, with the bonds
- @u1 Cash | __@u1a $1,000,000__ | __@u1b $6,000,000__
- @u2 Liabilities | __@u2a $6,000,000__ | ((@u2b $11,000,000))
text @u3 Next to the real numbers, __@u3b=yellow* never in place of them__
```

Now a big one that isn't recorded. [s1] On January 25, [s1b] a fire destroys one of Kodiak's warehouses. Nobody is hurt. [s2] The loss is about [s2b] $2 million, and it isn't insured. When the year ended, that building was standing, so there's [ti1] no entry in Year 1. But a reader would want to know. So a note says what happened, and about how much it cost, [s3] and that [s3b] it isn't in these statements. If nobody can estimate the loss yet, the note says that, too. [one] Now [ti2] change one fact. [t1] The fire on January 25 gets [t1b] a note, because the warehouse [t1c] was fine at year-end. [t2] But say that the fire was on December 28. Then [t2b] the loss is recorded, because it [t2c] happened in Year 1. It isn't a subsequent event at all. [bon] And sometimes [ti4] words aren't enough. [u4] Say that Kodiak sells [u4b] $5 million of bonds on February 1, [u5] and its liabilities [u5b] almost double. [u6] Its note can show the year-end balance sheet [u6b] as if the bonds were already there. [pro] Numbers like that are called [ti3] pro forma. They show what would have been. [u1] Cash would go from [u1a] $1 million to [u1b] $6 million, [u2] and liabilities from [u2a] $6 million to [u2b] $11 million. [u3] Those go next to the real numbers, and [u3b] never replace them.

## Adjust, or disclose? (sort)

```screen
# Was the cause there __@ti1 at year-end__?
buckets h=220
- @v1 ![covered-eyes] A theft is found
  - @v2 It began __@v2b last summer__
  - @v3 __@v3b* Adjust__
- @v4 ![handover] It buys a company
  - @v5 A new deal __@v5b in January__
  - @v6 __@v6b=yellow* Disclose__
- @v7 ![share-drop] Its investments fall
  - @v8 They fell __@v8b in January__
  - @v9 __@v9b=yellow* Disclose__
--- @two
# Watch __@ti2 the dates__
buckets h=220
- @z1 ![courthouse] Someone sues
  - @z2 The accident was __@z2b in January__
  - @z3 __@z3b=yellow* Disclose__
- @z4 ![warehouse] It decides to sell a building
  - @z5 At year-end, it __@z5b was still using it__
  - @z6 __@z6b=yellow* Disclose__
```

Let's sort five more. Each time, ask whether the cause was there [ti1] at year-end. [v1] Someone finds out that an employee has been stealing [v2] since [v2b] last summer. That was going on in Year 1, [v3] so [v3b] adjust. [v4] Kodiak buys another company. [v5] That's a new deal, [v5b] in January, [v6] so [v6b] disclose it. [v7] Its investments fall [v8] [v8b] in January. The price at year-end was still the right one for that day, [v9] so [v9b] disclose this, too, if it's a big drop. [two] Now watch [ti2] the dates. [z1] Someone sues Kodiak over an accident. [z2] But the accident was [z2b] in January, [z3] so [z3b] disclose it. [z4] And in February, Kodiak decides to sell a building. [z5] At year-end, it [z5b] was still using it, so it stays in property, plant, and equipment. [z6] The notes [z6b] disclose the plan.

## Two that break the pattern (trap)

```screen
# A gain __@ti1=yellow has to wait__
[left 40]
image handshake 4:3 w=560
[right]
list plain
- @g1 Kodiak Corp. __@g1b sued__ // another company in Year 1
- @g2 In February, it wins // a __@g2b $300,000__ settlement
- @g3 Year 1: __@g3b=yellow only a note__
- @g4 Year 2: __@g4b* the gain__
--- @flp
# If Kodiak Corp. __@ti3 were the one paying__
table A $300,000 settlement in February | Kodiak Corp. gets it | Kodiak Corp. pays it
- @g5 Year 1's statements | __@g5a A note__ | __@g5b* The loss__
- @g6 Year 2's statements | __@g6b* The gain__ | __@g6c Nothing more__
--- @tax
# Taxes use __@ti2 the law at year-end__
[left 38]
image tax-return 1:1 w=450
[right]
list plain
- @x1 An old tax dispute // is __@x1b settled in January__
- @x2 Or Congress __@x2b changes the tax rate__
- @x3 Both are in __@x3b* the year they happen__
```

Two events break the pattern. This time, [g1] Kodiak is the one who [g1b] sued. The case began in Year 1. [g2] In February, before the statements are out, the other company agrees to pay [g2b] $300,000. The cause was there at year-end, so it looks like you should record it. [ti1] But a gain has to wait until it's realized. [g3] Year 1 has [g3b] only a note, [g4] and [g4b] the gain is in Year 2. [flp] What if Kodiak [ti3] were the one paying? [g5] When it gets the money, Year 1 has [g5a] only a note. But if it had to pay, Year 1 would take [g5b] the loss. [g6] So in Year 2, there's [g6b] a gain on one side, and [g6c] nothing more on the other. Losses go in early, and gains wait. [tax] The other one is income taxes. [x1] Say that an old tax dispute gets [x1b] settled in January. [x2] Or Congress [x2b] changes the tax rate. [ti2] Taxes are measured with the facts and the law at year-end. [x3] So both of these go in [x3b] the year they happen, and Year 1 gets a note if it's significant.

## Dividends after year-end (dividends)

```screen
# A cash dividend is __@ti1=yellow not owed yet__
timeline 0..10 pad=170
- @b1 1 w=360 December 31 ;; No liability
- @b2 5 ^ w=440 January 25 ;; The board __@b2b declares__ a cash dividend
- @b3 9 w=360 March 1 ;; A note, __@b3b* if it is material__
--- @shr
# A stock dividend is __@ti3 only more shares__
[left 40]
image shares 1:1 w=470
[right]
list plain
- @h5 Kodiak Corp. declares // a __@h5b 10% stock dividend__ in January
- @h6 No money __@h6b comes in or goes out__
- @h7 It is Type II, but it __@h7b* changes one number__
--- @sto
# Year 1's __@ti2 earnings per share__ change
table Kodiak Corp., Year 1 | Before | After a 10% stock dividend
- @h1 Net income | __@h1b $330,000__ | $330,000
- @h2 Shares | __@h2a 100,000__ | __@h2b 110,000__
- @h3 (total) Earnings per share (EPS) | ((@h3b=black $3.30)) | ((@h3c $3.00))
text @h4 For __@h4b* every year in the report__
```

What about dividends? [b2] Say that the board [b2b] declares a cash dividend on January 25. [b1] A dividend becomes a liability when it's declared. So on December 31, [ti1] nothing is owed yet, even if it's paid out of last year's profit. [b3] It gets a note, [b3b] if it's material. [shr] A stock dividend is the unusual one. [h5] Say that Kodiak declares [h5b] a 10% stock dividend in January. [ti3] That's only more shares. [h6] No money [h6b] comes in or goes out. [h7] It's a {Type II|type two} event, but it does [h7b] change one number. [sto] That's [ti2] earnings per share. [h1] Kodiak earned [h1b] $330,000 in Year 1, [h2] on [h2a] 100,000 shares. Now it has [h2b] 110,000. [h3] So earnings per share go from [h3b] $3.30 to [h3c] $3.00. [h4] And that's for [h4b] every year in the report, so readers can compare them.

## If the statements are issued again (again)

```screen
# The second time, __@ti1 do not record new events__
timeline 0..10 pad=150
- @f1 0 w=340 December 31 ;; The year ends
- @f2 4 w=340 March 1 ;; Issued
- @f3 10 w=340 September 1 ;; Issued again
- @f4 span row=1 green 0..4 __@f4b* Record these events__
- @f5 span row=1 gray 4..10 __@f5b=yellow Not these__
text @f6 Unless __@f6b* GAAP or a regulator requires it__
--- @rev
# Revised statements have __@ti2 two dates__
[left 40]
image weigh-dates 1:1 w=480
[right]
list plain
- @r7 They __@r7b fix an error__, // or apply a new method to old years
- @r8 If the company is not an SEC filer, // it gives __@r8b* both dates__
```

Last, a company can issue the same statements again. Maybe they go into a new filing. [f1] Say the year ended in December, [f2] the statements came out on March 1, [f3] and they come out again in September. [f4] You still record events [f4b] from before the first time. [f5] After that, [ti1] don't record new events, [f5b] from the months in between, [f6] unless [f6b] GAAP or a regulator requires it. [rev] Statements that get revised count as issued again, too. [r7] That's when a company [r7b] fixes an error, or takes a new method back to old years. [r8] If it isn't an SEC filer, it gives [r8b] both dates: [ti2] how far it looked the first time, and how far it looked for the revised ones.

## The whole thing on one screen (recap)

```screen
# After year-end
recap
- @r1 :calendar: SEC filers | Look until the statements are __@r1b* issued__
- @r2 :calendar-check: Most others | Until they are __@r2b* available__
- @r3 :pencil: The cause was there | __@r3b* Change the numbers__
- @r4 :file-text: The cause came later | __@r4b* A note__, if it matters
- @r5 :hourglass: A gain | __@r5b=yellow* Wait for it__
- @r6 :layers: A stock dividend | A note, and __@r6b* restate EPS__
```

Here it is on one screen. [r1] An SEC filer looks for events until its statements are [r1b] issued. [r2] Most others stop when they're [r2b] available to be issued, and they give the date. [r3] If the cause was there at year-end, [r3b] change the numbers. [r4] If it came later, write [r4b] a note, when leaving it out would mislead people. [r5] A gain [r5b] waits until it's realized. [r6] And a stock dividend gets a note, and it also [r6b] changes earnings per share in every year.

## Where to go next (outro)

[links] So for almost anything that happens after year-end, ask one question. Was the cause already there on December 31? [next] In the next video, we'll go through ten things that happen after year-end, and decide what to do about each one.
