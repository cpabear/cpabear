---
number: 7.11
title: Test everything, some things, // or a sample
subtitle: Three ways to choose items, and what each can prove
bear: painting
voice: Tegan
spoken: shine
links: Audit Evidence: the chapter, practice questions, and simulations
---

## You can't always check them all (hook)

```screen
# How does an auditor __@h0 choose what to test__?
[left 38]
image harvest 1:1 w=520
[right]
big @h1 You buy a truckload of apples
list numbers
- @h2 Look at __@h2b every apple__
- @h3 Look at the ones that are // __@h3b big, or look bad__
- @h4 Take a few __@h4b* from all over the pile__
--- @ko
# What you pick decides __@ko0* what you can prove__
[left 38]
image delivery-truck 1:1 w=520
[right]
big @k1 Kodiak Distribution Inc.
list plain
- @k2 It sells __@k2b fruit and vegetables__ to restaurants
- @k3 You are testing __@k3b Year 2__
```

How does an auditor [h0] choose what to test? Well, [h1] say that you buy a truckload of apples, and you want to know if they're good. [h2] You could look at [h2b] every apple. [h3] You could look at the ones that are [h3b] really big, or look bad. [h4] Or you could take a few [h4b] from all over the pile. Auditors choose in the same three ways. [ko] And the way that you pick decides [ko0] what you can prove at the end. Here's our company. [k1] Kodiak Distribution sells [k2] [k2b] fruit and vegetables to restaurants, [k3] and we're auditing [k3b] Year 2. [title] In this video, we'll see when to [all] test everything, when to [specific] pick specific items, and when to [sample] take a sample. We'll [combine] use two of them together, on one account. And then, [earlier] can last year's evidence help you this year?

## Test everything (all)

```screen
# Test them all when there are __@al0 a few big ones__
[left 54]
doc Equipment bought ;; Year 2
- @a1 Cold storage room | $440,000
- @a2 Three trucks | 360,000
- @a3 (total) Total, 4 items | ((@a3b $800,000))
[right]
image three-trucks 1:1 w=400
list plain
- @a4 Look at __@a4b* all 4__, // bill by bill
--- @ri
# Test them all when __@ri0 the risk is high__
[left 38]
image calendar 1:1 w=480
[right]
big @b1 3 large sales on __@b1b December 31__
list plain
- @b2 Somebody typed them in __@b2b by hand__
- @b3 A sample might __@b3b=yellow miss the fake one__
- @b4 So read the papers for __@b4b* all 3__
--- @pc
# Test them all when __@pc0 a computer can do it__
[left 38]
image typing 1:1 w=480
[right]
big @c1 ((@c1b 50,000)) lines on Kodiak Distribution Inc.'s bills
list plain
- @c2 The math: __@c2b price times quantity__
- @c3 Software does it again, __@c3b* on every line__
--- @no
# What does that __@no0=yellow not prove__?
list
- (v@d1) @d1 The __@d1b* math__ is right, on all 50,000 lines
- (x@d2) @d2 That the __@d2b=yellow price__ is right ;; Compare it with the price list
- (x@d3) @d3 That the __@d3b=yellow sale__ really happened ;; Look for the shipping document
text @d4 One test proves __@d4b* one thing__ about each item
--- @wn
# Why not __@wn0 always__ test everything?
[left 38]
image bills 1:1 w=480
[right]
big @ww1 Say there are 9,000 bills to read
eq @ww2 9,000 bills × | @ww3 10 minutes | @ww4 = ((@ww4b=black 1,500 hours))
text @ww5 You need __@ww5b* reasonable assurance__, // and two other ways can give it
```

So when do you test everything? There are three good times. First, when there are only [al0] a few items, and they're big. This year, Kodiak bought [a1] a cold storage room for $440,000, [a2] and three trucks for $360,000. [a3] That's 4 items, and [a3b] $800,000. [a4] So you look at [a4b] all 4, bill by bill. Nothing is left that you could be wrong about. [ri] Second, when [ri0] the risk is high. [b1] On [b1b] December 31, Kodiak recorded 3 large sales. [b2] And somebody typed them in [b2b] by hand. [b3] If one is fake, a sample could [b3b] miss it. [b4] So you read the papers for [b4b] all 3. [pc] And third, when [pc0] a computer can do the work. [c1] Kodiak's bills have [c1b] 50,000 lines. [c2] Each line has the same math: [c2b] price times quantity. [c3] Your software can do that again [c3b] on every line, in minutes. [no] But what does that [no0] not prove? [d1] It proves that [d1b] the math is right. [d2] It doesn't prove that [d2b] the price was right. For that, you'd compare it with the price list. [d3] And it doesn't prove that [d3b] the sale ever happened. For that, you'd look for the shipping document. [d4] So even when you test every item, you've only proved [d4b] one thing about it. [wn] Then why not [wn0] always test everything? [ww1] Well, say that somebody has to read 9,000 bills. [ww2] [ww3] At 10 minutes each, [ww4] that's [ww4b] 1,500 hours. Nobody would pay for that audit. [ww5] And you don't need it, because an audit gives [ww5b] reasonable assurance, and not a guarantee. You can get there in two other ways.

## Pick specific items (specific)

```screen
# Which items would you pick __@sp0 on purpose__?
cards h=230
- @e1 ![three-storefronts] __@e1b Big ones__ ;; Everything over // an amount
- @e2 ![one-bad-apple] __@e2b Odd ones__ ;; Late, strange, // or risky
- @e3 ![explains-books] __@e3b Ones that teach you__ ;; To see how // the work is done
--- @ar
# Restaurants owe Kodiak Distribution Inc. __@ar0 $5,000,000__
stack max=5000000 Accounts receivable
- @f1 green 3500000 __@f1b $3,500,000__ ;; 20 big chains, over $60,000 each
- @f2 gray 1500000 __@f2b=yellow $1,500,000__ ;; 600 small restaurants
text @f3 You ask the __@f3b 20 big chains__ what they owe: // 20 letters cover __@f4* 70% of the account__
--- @fi
# The 20 replies show __@fi0 a mistake__
[left 38]
image envelope 1:1 w=480
[right]
list plain
- @g1 The big chains' balances are __@g1b $35,000 too high__
- @g2 That is 1% of their __@g2b $3,500,000__
- @g3 Is the same true of // the 600 small ones? __@g3b=yellow* You do not know__
--- @tr
# So do not __@tr0=yellow project it__ to the small ones
eq @j1 1% × | @j2 $1,500,000 | @j3 = __@j3b=yellow $15,000__
big @j6 This is called __@j6b projecting__ ;; @j7 Using what you found to estimate the rest
list plain
- @j4 You picked the chains __@j4b=yellow because they are big__
- @j5 A small restaurant __@j5b=yellow* had no chance__ of being picked
- @j8 So the chains __@j8b=yellow cannot speak for them__
--- @le
# And what is left is __@le0=yellow too big to skip__
columns h=380 $
- @m1 gray Performance // materiality | ((@m1b=black 200000))
- @m2 green Small restaurants, // not tested yet | ((@m2b 1500000))
text @m3 A __@m3b=yellow* material mistake__ could hide in there
```

The second way is to pick specific items. You choose them [sp0] on purpose. [e1] You might take [e1b] the big ones, so everything over some amount. [e2] You might take [e2b] the odd ones, like a bill that's very late. [e3] Or you might take a few just [e3b] to learn how the work is done. [ar] Here's an example. Restaurants owe Kodiak [ar0] $5 million. [f1] 20 big chains owe [f1b] $3.5 million of that. [f2] And 600 small restaurants owe the other [f2b] $1.5 million. [f3] So you write to [f3b] the 20 big chains, and ask what they owe. It takes only 20 letters, and they cover [f4] 70% of the account. [fi] The replies come back, and they show [fi0] a mistake. [g1] Those 20 balances are [g1b] $35,000 too high. [g2] That's 1% of the [g2b] $3.5 million. [g3] So is the same true of the 600 small ones? [g3b] You don't know. [tr] It's tempting to guess. [j1] You could take 1% [j2] of the $1.5 million, [j3] and call it [j3b] $15,000. [j6] That's called [j6b] projecting. [j7] You take what you found, and use it to estimate the rest. But with specific items, you [tr0] can't do that. [j4] You picked the chains [j4b] because they're big. [j5] A small restaurant [j5b] never had a chance of being picked. [j8] So the chains [j8b] can't speak for them, even though they owe most of the money. [le] And can you just [le0] skip the small ones? [m1] Performance materiality here is [m1b] $200,000. That's the limit that you use for your tests, and it's lower than materiality. [m2] The small restaurants owe [m2b] $1.5 million. [m3] So [m3b] a material mistake could hide in there, and you have to test them, too.

## Take a sample (sample)

```screen
# In a sample, every item __@sa0* has a chance__
svg h=500
<many picture="cafe" count="60" across="15" x="0" y="0" size="88" step="100" green="4 13 21 38 47 55" data-at="n1" />
<text x="0" y="470" class="ax" data-at="n1">Each picture is 10 restaurants</text>
<text x="700" y="470" font-weight="500" hl="n2b" data-at="n2">Pick 60 of the 600</text>
--- @hp
# How do you __@hp0 pick the 60__?
list
- (x@hp1) @hp1 The __@hp1b=yellow first 60__ on the list ;; The rest had no chance
- (x@hp2) @hp2 The 60 with __@hp2b=yellow the neatest files__ ;; Their mistakes may be fewer
- (v@hp3) @hp3 Let the computer pick __@hp3b* 60 at random__ ;; Every restaurant had a chance
--- @pj
# So now you __@pj0* can project__ what you find
table The small restaurants | Balances | Mistakes
- @o1 Your sample of 60 | @o1b $150,000 | @o1c $6,000
- @o2 How much is wrong | | @o2b ((@o2c=black 4%))
- @o3 (total) All 600 | @o3b $1,500,000 | @o3c ((@o3d $60,000))
--- @sr
# But a sample can __@sr0=yellow mislead you__
[left 38]
image sample-selection-jar 1:1 w=480
[right]
big @q1 Sampling risk
list plain
- @q2 The 60 may __@q2b=yellow not look like the 600__
- @q3 A bigger sample makes that // __@q3b* less likely__
--- @ns
# And you can make a mistake __@ns0=yellow with any of the three__
[left 38]
image covered-eyes 1:1 w=480
[right]
big @s1 Nonsampling risk
list plain
- @s2 You __@s2b read a reply wrong__
- @s3 You run __@s3b the wrong test__
- @s4 Testing everything __@s4b=yellow* does not fix that__
--- @ta
# So what can you say __@ta0 at the end__?
table You test | It tells you about | Sampling risk?
- @t1 Everything | @t1b Every item | @t1c No
- @t2 Specific items | @t2b __@t2c=yellow* Only those items__ | @t2d No
- @t3 A sample | @t3b __@t3c* Every item, by projecting__ | @t3d __@t3e* Yes__
```

That's where the third way comes in: you take a sample. This is audit sampling. [n1] You can't write to 600 restaurants. [n2] So you pick [n2b] 60 of them, from all over the list. [sa0] And every one of the 600 has a chance of being picked. [hp] How do you [hp0] pick the 60? [hp1] Don't take [hp1b] the first 60 on the list, because then nobody else had a chance. [hp2] Don't take the 60 with [hp2b] the neatest files, either. Those may have fewer mistakes than the rest. [hp3] You could let the computer pick [hp3b] 60 at random. Then they're likely to look like the whole group, and they can speak for it. [pj] And now, you [pj0] can project. [o1] The 60 balances in your sample [o1b] add up to $150,000, [o1c] and you find $6,000 of mistakes. [o2] That's [o2b] [o2c] 4%. [o3] The small restaurants owe [o3b] $1.5 million in all, and 4% of that [o3c] is [o3d] $60,000. That's the projected misstatement. [sr] But a sample can [sr0] mislead you. [q1] That's called sampling risk. [q2] The 60 that you picked may [q2b] not look like the 600. [q3] With a bigger sample, that's [q3b] less likely. [ns] And there's another kind, that you have [ns0] with all three ways. [s1] It's called nonsampling risk, and it's just human mistakes. [s2] You [s2b] read a reply wrong, [s3] or you run [s3b] the wrong test. [s4] Even testing everything [s4b] doesn't fix that. [ta] So what can you say [ta0] at the end? [t1] Test everything, [t1b] and you know about every item, [t1c] with no sampling risk. [t2] Pick specific items, [t2b] and you know about [t2c] only those. [t2d] There's no sampling risk, because you don't project. [t3] Take a sample, [t3b] and you can say something about [t3c] every item. [t3d] And the price is [t3e] sampling risk.

## Put two of them together (combine)

```screen
# Add up __@cb0 both halves of the account__
table Who owes it | How you tested | Mistakes
- @u1 20 big chains | @u1b All of them | @u1c $35,000
- @u2 600 small restaurants | @u2b A sample of 60 | @u2c 60,000
- @u3 (total) All of them | | @u3b ((@u3c $95,000))
--- @pm
# Is that __@pm0 under the limit__?
columns h=300 $
- @v1 green Mistakes | ((@v1b 95000))
- @v2 gray Performance // materiality | ((@v2b=black 200000))
text @v3 Yes, and there is room left: // __@v3b an allowance for sampling risk__
text @v4 Over the limit? __@v4b* Do more work__, or have it fixed.
--- @ot
# What if the small ones owed __@ot0 only $20,000__?
fork
- @w1 Could they hide a material mistake? | @w1b No > You can stop
- @w2 (end) Test them, too
text @w3 A sample is one way. __@w3b* A substantive analytic__ is another.
```

Look at what we just did. We used [cb0] two ways on one account. [u1] For the 20 big chains, [u1b] we tested every one, [u1c] and found $35,000. We don't project that. [u2] For the 600 small ones, [u2b] we took a sample, [u2c] and projected $60,000. [u3] Together, that's [u3b] [u3c] $95,000. [pm] Is that [pm0] under the limit? [v1] It's [v1b] $95,000, [v2] and performance materiality is [v2b] $200,000. [v3] So yes. And you want some room left over, in case the sample was a little off. That's called [v3b] an allowance for sampling risk. [v4] And if the total had come out over the limit? You'd [v4b] do more work, or ask Kodiak to find the mistakes, and fix them. [ot] Now, what if the small restaurants had owed [ot0] only $20,000? [w1] Could they hide a material mistake? [w1b] No. Then you can stop after the big chains. [w2] But if they could, you have to test them. [w3] A sample isn't the only way to do that. You could also use [w3b] a substantive analytic: work out what they should owe, and compare.

## Can last year's evidence help? (earlier)

```screen
# Last year's file is __@ea0 a place to start__
[left 38]
image dusty-files 1:1 w=500
[right]
big Before you use any of it, ask:
list numbers
- @x1 Is it still __@x1b relevant__?
- @x2 Is it still __@x2b reliable__?
- @x3 What has __@x3b* changed__ since then?
--- @ol
# Two things from __@ol0 the Year 1 file__
buckets h=210
- @y1 ![envelope] A chain's letter: // "We owe $180,000"
  - @y2 It has __@y2b paid that__, and now // it owes for new fruit
  - @y3 __@y3b=yellow* No help__ for Year 2
- @y4 ![lawyer] A lawyer's opinion // on a 10-year lease
  - @y5 You read the lease: // __@y5b nothing has changed__
  - @y6 __@y6b* It may still help__
--- @nt
# What about last year's __@nt0 notes on how orders work__?
[left 50]
image phonecall 1:1 w=400
big @z1 Year 1
text @z2 Restaurants __@z2b called__
[right]
image smartphone 1:1 w=400
big @z3 Year 2
text @z4 They order __@z4b=yellow* in an app__
--- @wa
# Do not just ask. __@wa0* Look.__
[left 38]
image from-order-to-correction 1:1 w=480
[right]
list numbers
- @i1 Ask what __@i1b has changed__
- @i2 Take one order, and __@i2b follow it // from start to end__
- @i3 Then __@i3b* update the notes__
```

One more question. Last year's audit file is full of evidence. Can you use it again? It's [ea0] a place to start. But first, you ask [x1] if it's [x1b] still relevant, [x2] if it's [x2b] still reliable, [x3] and what has [x3b] changed. [ol] Here are [ol0] two things from the Year 1 file. [y1] One of the big chains wrote, "We owe $180,000." [y2] But it's [y2b] paid that since, and now it owes for new fruit. [y3] So that letter is [y3b] no help for Year 2. That's how it goes with most balances, because a balance is made of new sales every year. [y4] The other is a lawyer's opinion on a 10-year lease. [y5] You read the lease, and [y5b] nothing has changed. [y6] So that one [y6b] may still help. [nt] And what about your notes on [nt0] how orders work? [z1] Last year, [z2] restaurants [z2b] called in their orders. [z3] This year, [z4] they use [z4b] an app. So last year's notes are out of date. [wa] How would you find that out? [wa0] Don't just ask. [i1] Ask what [i1b] has changed, [i2] and then take one order, and [i2b] follow it from start to end. [i3] And [i3b] update your notes.

## What can you prove? (recap)

```screen
# Before you pick, ask __@rc0 what you need to prove__
recap
- @r1 :layers: Test everything | @r1b A few big ones, high risk, __@r1c* or a computer__
- @r2 :target: Specific items | @r2b They speak __@r2c=yellow* only for themselves__
- @r3 :shuffle: A sample | @r3b It speaks __@r3c* for the rest__
- @r4 :triangle-alert: Sampling risk | @r4b The sample may __@r4c=yellow* not look like the rest__
- @r5 :search: What is left | @r5b If it could be material, __@r5c* test it, too__
- @r6 :history: Last year's evidence | @r6b First see __@r6c* what has changed__
```

So before you pick anything, ask [rc0] what you need to prove. [r1] Test everything [r1b] when there are a few big items, when the risk is high, [r1c] or when a computer can do it. [r2] Specific items [r2b] speak [r2c] only for themselves, so never project them. [r3] A sample [r3b] speaks [r3c] for the rest. [r4] Its price is sampling risk, because [r4b] it may [r4c] not look like the rest. [r5] If what's left [r5b] could be material, [r5c] test it, too. [r6] And before you use last year's evidence, [r6b] see [r6c] what has changed.

## Where to go next (outro)

[links] So the next time that you read, "the auditor tested every balance over some amount," ask what that says about the rest. It says nothing. [next] Next, we'll test a control: one person's signature on a supplier's bill. How do you test it, when, and how often?
