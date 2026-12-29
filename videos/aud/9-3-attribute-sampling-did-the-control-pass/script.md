---
number: 9.3
title: Attribute sampling 2: // did the control pass?
subtitle: The rate you found is not the rate you compare
bear: scale
voice: Rob
spoken: shine
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## Rely on it, or not? (hook)

```screen
# You tested a sample. __@ti1 Now you decide.__
[left 38]
image checklist 1:1 w=460
[right]
big Can you __@rel+0.4* rely on this control__?
list numbers
- @cnt Count the __@cnt+0.5 failures__
- @wor Find out __@wor+0.9 how bad it could be__
- @cmp Compare that with the most // that __@cmp+1.2 you can tolerate__
--- @hon
# Every big bill needs __@ti2 two approvals__
[left 38]
image theater 1:1 w=480
[right]
big @hon Honey Entertainment ;; It runs movie theaters
list plain
- @two Two people approve every bill // __@two+1.2 over $1,000__
- @hun We test 100 of those bills
- @fnd 98 are fine, and __@fnd+0.6=yellow two are not__
--- @stk
# 2% is less than 6%, __@ti3=yellow and it fails__
stack max=8 100 bills tested
- @stk green 2 __@stk+1 2%__ ;; Failed
- (mark) @lin 6 The most we can tolerate: 6%
list plain
- @low 2 is a lot less than 6
- @nop But we __@nop+0.6=yellow* can't rely__ on this control
```

You've tested a sample of a control. [ti1] Now you decide. [rel] Can you rely on it, or not? [cnt] You count the failures. [wor] You find out how bad it could really be. [cmp] And you compare that with the most that you can tolerate. [hon] Take Honey Entertainment, which runs movie theaters. [two] There, two people have to [ti2] approve every bill over $1,000. [hun] We test 100 of those bills. [fnd] 98 are fine, and two have only one approval. [stk] So that's 2%. [lin] Before we began, we decided that we could tolerate 6%. [low] And 2 is a lot less than 6, so the control passes, right? [nop] It doesn't. [ti3] We can't rely on it. [title] In this video, we'll see why. [count] First, what counts as a failure. [upper compare] Then the number that you really compare with the 6%. [why fails] Then what you ask, and what you do, when a control fails. [both cards kinds] And last, two controls at once, a real case, and two other kinds of samples.

## Count the failures (count)

```screen
# The bill is right, and __@ti1=yellow it still counts__
[left 50]
doc Vendor bill ;; Honey Entertainment
- @doc Projector lamps | $4,200
- @cam Lamps received | Yes
- @a1 First approval | __@a1+0.4 Mina__
- @a2 Second approval | __@a2+0.3=yellow Nobody__
[right]
big @dev __@dev+0.3* A deviation__
list plain
- @tst We are testing whether // __@tst+0.9 two people approved it__
- @tst2 We are not testing the price
--- @odd
# Two more that __@ti2 are less clear__
cards h=240
- @void ![strike-line] __@void+0.4 Canceled, properly__ ;; It never needed an approval ;; @v2 __@v2* Pick another one__
- @lost ![lost-records] __@lost+0.4 The bill is lost__ ;; Nothing else shows an approval ;; @l2 __@l2=yellow* It counts as a failure__
```

[doc] Here's a bill for projector lamps. The price is right, [cam] and the lamps came in. [a1] Mina approved it. [a2] And nobody else did. Is that a failure, when nothing's wrong with the bill? [dev] Yes, [ti1] it counts. It's a deviation, because [tst] we're testing whether two people approved it, [tst2] and not whether the price is right. [odd] What about two that are [ti2] less clear? [void] Say that a bill was properly canceled before anybody paid it. It never needed an approval, [v2] so pick another one in its place. [lost] Or say that a bill is lost. Nobody can find it, and nothing else shows that anyone approved it. [l2] That counts as a failure, too. You can't swap it for an easier one.

## Your best guess, and the worst case (upper)

```screen
# The rate you found is __@ti1 your best guess__
[left 42]
image one-signs 1:1 w=540
[right]
table tight Say that only one had failed |
- @e1 Failures | 1
- @e2 Bills tested | 100
- (total) @srt Sample deviation rate | ((@srt+1.4 1%))
text @but We tested 100 bills __@but+0.9=yellow out of thousands__
--- @how
# How bad __@ti2 could it really be__?
timeline 0..8 pad=40
- @fou 1 __@fou+0.3 1%__ ;; We found this
- @up 4.7 __@up+0.5 4.7%__ ;; It could be this bad
- @fou 0 0%
- @alw span green 1..4.7 Allowance for sampling risk: 3.7 points
eq @fou 1% | @alw + 3.7% | @up = [g:**4.7%**]
text @udr That is the __@udr+0.4* upper deviation rate__
--- @mean
# What __@ti3 the upper rate__ tells you
[left 38]
image magnifier 1:1 w=440
[right]
big @mean We are __@mean+0.8* 95% confident__: // the real rate is 4.7%, or less
list plain
- @al0 Other names for the same number:
- @al1 The __@al1+0.2 upper limit__
- @al2 The __@al2+0.2 achieved upper precision limit__
```

Let's say, for a moment, that only one of the 100 had failed. [e1] One, [e2] divided by 100, [srt] is a sample deviation rate of 1%. That's [ti1] your best guess for the whole year. [but] But we tested 100 bills out of thousands. Maybe we just happened to pick the good ones. [how] So [ti2] how bad could it really be? [fou] We found 1%. [alw] We add an allowance for sampling risk. It comes from a table, or from software, and here it's 3.7 points. [up] That takes us to 4.7%, [udr] and it's called the upper deviation rate. [mean] Here's what [ti3] it tells you. We're 95% confident that the real rate is 4.7%, or less. [al0] The exam has other names for it, too: [al1] the upper limit, or [al2] the achieved upper precision limit. It's all the same number, and it's the one that you compare.

## One failure, and then two (compare)

```screen
# One failure passes, and __@ti1=yellow two do not__
stack max=8 One failure in 100: an upper rate of __@one+0.8 4.7%__
- @one green 1 1% ;; Found
- 3.7 3.7% ;; Allowance
- (mark) @l1 6 We can tolerate 6%
stack max=8 Two failures in 100: an upper rate of __@t62=yellow* 6.2%__
- @two green 2 2% ;; Found
- 4.2 4.2% ;; Allowance
- (mark) @l1 6 6%
--- @say
# What __@ti2 6.2%__ does and doesn't say
[left 38]
image shrug 1:1 w=460
[right]
list
- (x@sx) @sx "More than 6% of the bills are bad." // Our best guess is __@sx2 still 2%__.
- (v@sv) @sv "We __@sv+0.7=yellow* can't be 95% sure__ // that it is __@sv2 6% or less."__
--- @col
# The upper rate __@ti3=yellow is never zero__
text 100 bills tested, at 95% confidence
columns h=350
- @c0 green None failed | ((@c0+0.6 3.0%))
- @c1 gray One failed | 4.7%
- @c2 gray Two failed | 6.2%
- @c3 gray Three failed | 7.6%
text @sml A smaller sample needs __@sml+0.8* a larger allowance__
--- @frk
# So you __@ti4 ask two questions__
fork
- @q1 Is the rate that you found __@q1+1 under your limit__? | @n1 No > It fails __@n1+2=yellow at once__
- @q2 (no) Is the upper rate __@q2+0.6 at or under your limit__? | @n2 No > __@n3=yellow Don't rely on it as planned__
- (end) Rely on it, once you know why it failed
```

[one] With one failure, the upper rate is 4.7%. [l1] We can tolerate 6%, so it's under, and we can rely on the control. [two] With two, we found 2%, and the allowance grows a little, too. [t62] That makes 6.2%, and it's over. So [ti1] two failures are too many. [say] Be careful with what [ti2] that means. [sx] It doesn't mean that more than 6% of the bills are bad. Our best guess is [sx2] still 2%. [sv] It means that we can't be 95% sure that it's [sv2] 6% or less, and we need that to rely on it. [col] See how the upper rate climbs. [c0] Even if you find no failures at all, it's 3%, because you only saw a part of the bills. So [ti3] it's never zero. [c1] With one, it's 4.7. [c2] With two, 6.2. [c3] And with three, 7.6. [sml] And if you test fewer bills, the allowance is larger, because you know less. [frk] So [ti4] ask two questions. [q1] Is the rate that you found under your limit? [n1] Say you found 7%, and you can tolerate 6. Then it fails at once, because the upper rate is always higher. [q2] If you pass that one, is the upper rate at or under your limit? [n2] At Honey, it isn't, [n3] so we don't rely on the control as planned.

## Ask why it failed (why)

```screen
# Look at __@ti1 when it failed__
text @yr The 100 bills, by month
svg h=170
<icon name="file-text" x="13.5" y="4" size="27" class="gray" /><icon name="file-text" x="47.5" y="4" size="27" class="gray" /><icon name="file-text" x="81.5" y="4" size="27" class="gray" /><icon name="file-text" x="13.5" y="38" size="27" class="gray" /><icon name="file-text" x="47.5" y="38" size="27" class="gray" /><icon name="file-text" x="81.5" y="38" size="27" class="gray" /><icon name="file-text" x="13.5" y="72" size="27" class="gray" /><icon name="file-text" x="47.5" y="72" size="27" class="gray" />
<text x="47.5" y="158" text-anchor="middle" class="ax">Jan</text>
<icon name="file-text" x="144.5" y="4" size="27" class="gray" /><icon name="file-text" x="178.5" y="4" size="27" class="gray" /><icon name="file-text" x="212.5" y="4" size="27" class="gray" /><icon name="file-text" x="144.5" y="38" size="27" class="gray" /><icon name="file-text" x="178.5" y="38" size="27" class="gray" /><icon name="file-text" x="212.5" y="38" size="27" class="gray" /><icon name="file-text" x="144.5" y="72" size="27" class="gray" /><icon name="file-text" x="178.5" y="72" size="27" class="gray" />
<text x="178.5" y="158" text-anchor="middle" class="ax">Feb</text>
<icon name="file-text" x="275.5" y="4" size="27" class="gray" /><icon name="file-text" x="309.5" y="4" size="27" class="gray" /><icon name="file-text" x="343.5" y="4" size="27" class="gray" /><icon name="file-text" x="275.5" y="38" size="27" class="gray" /><icon name="file-text" x="309.5" y="38" size="27" class="gray" /><icon name="file-text" x="343.5" y="38" size="27" class="gray" /><icon name="file-text" x="275.5" y="72" size="27" class="gray" /><icon name="file-text" x="309.5" y="72" size="27" class="gray" /><icon name="file-text" x="343.5" y="72" size="27" class="gray" />
<text x="309.5" y="158" text-anchor="middle" class="ax">Mar</text>
<icon name="file-text" x="406.5" y="4" size="27" class="gray" /><icon name="file-text" x="440.5" y="4" size="27" class="gray" /><icon name="file-text" x="474.5" y="4" size="27" class="gray" /><icon name="file-text" x="406.5" y="38" size="27" class="gray" /><icon name="file-text" x="440.5" y="38" size="27" class="gray" /><icon name="file-text" x="474.5" y="38" size="27" class="gray" /><icon name="file-text" x="406.5" y="72" size="27" class="gray" /><icon name="file-text" x="440.5" y="72" size="27" class="gray" />
<text x="440.5" y="158" text-anchor="middle" class="ax">Apr</text>
<icon name="file-text" x="537.5" y="4" size="27" class="gray" /><icon name="file-text" x="571.5" y="4" size="27" class="gray" /><icon name="file-text" x="605.5" y="4" size="27" class="gray" /><icon name="file-text" x="537.5" y="38" size="27" class="gray" /><icon name="file-text" x="571.5" y="38" size="27" class="gray" /><icon name="file-text" x="605.5" y="38" size="27" class="gray" /><icon name="file-text" x="537.5" y="72" size="27" class="gray" /><icon name="file-text" x="571.5" y="72" size="27" class="gray" />
<text x="571.5" y="158" text-anchor="middle" class="ax">May</text>
<icon name="file-text" x="668.5" y="4" size="27" class="gray" /><icon name="file-text" x="702.5" y="4" size="27" class="gray" /><icon name="file-text" x="736.5" y="4" size="27" class="gray" /><icon name="file-text" x="668.5" y="38" size="27" class="gray" /><icon name="file-text" x="702.5" y="38" size="27" class="gray" /><icon name="file-text" x="736.5" y="38" size="27" class="gray" /><icon name="file-text" x="668.5" y="72" size="27" class="gray" /><icon name="file-text" x="702.5" y="72" size="27" class="gray" /><icon name="file-text" x="736.5" y="72" size="27" class="gray" />
<text x="702.5" y="158" text-anchor="middle" class="ax">Jun</text>
<icon name="file-text" x="799.5" y="4" size="27" class="gray" /><icon name="file-text" x="867.5" y="4" size="27" class="gray" /><icon name="file-text" x="799.5" y="38" size="27" class="gray" /><icon name="file-text" x="833.5" y="38" size="27" class="gray" /><icon name="file-text" x="799.5" y="72" size="27" class="gray" /><icon name="file-text" x="833.5" y="72" size="27" class="gray" />
<text x="833.5" y="158" text-anchor="middle" class="ax">Jul</text>
<icon name="file-text" x="930.5" y="4" size="27" class="gray" /><icon name="file-text" x="964.5" y="4" size="27" class="gray" /><icon name="file-text" x="998.5" y="4" size="27" class="gray" /><icon name="file-text" x="930.5" y="38" size="27" class="gray" /><icon name="file-text" x="964.5" y="38" size="27" class="gray" /><icon name="file-text" x="998.5" y="38" size="27" class="gray" /><icon name="file-text" x="930.5" y="72" size="27" class="gray" /><icon name="file-text" x="964.5" y="72" size="27" class="gray" />
<text x="964.5" y="158" text-anchor="middle" class="ax">Aug</text>
<icon name="file-text" x="1061.5" y="4" size="27" class="gray" /><icon name="file-text" x="1095.5" y="4" size="27" class="gray" /><icon name="file-text" x="1129.5" y="4" size="27" class="gray" /><icon name="file-text" x="1061.5" y="38" size="27" class="gray" /><icon name="file-text" x="1095.5" y="38" size="27" class="gray" /><icon name="file-text" x="1129.5" y="38" size="27" class="gray" /><icon name="file-text" x="1061.5" y="72" size="27" class="gray" /><icon name="file-text" x="1095.5" y="72" size="27" class="gray" /><icon name="file-text" x="1129.5" y="72" size="27" class="gray" />
<text x="1095.5" y="158" text-anchor="middle" class="ax">Sep</text>
<icon name="file-text" x="1192.5" y="4" size="27" class="gray" /><icon name="file-text" x="1226.5" y="4" size="27" class="gray" /><icon name="file-text" x="1260.5" y="4" size="27" class="gray" /><icon name="file-text" x="1192.5" y="38" size="27" class="gray" /><icon name="file-text" x="1226.5" y="38" size="27" class="gray" /><icon name="file-text" x="1260.5" y="38" size="27" class="gray" /><icon name="file-text" x="1192.5" y="72" size="27" class="gray" /><icon name="file-text" x="1226.5" y="72" size="27" class="gray" />
<text x="1226.5" y="158" text-anchor="middle" class="ax">Oct</text>
<icon name="file-text" x="1323.5" y="4" size="27" class="gray" /><icon name="file-text" x="1357.5" y="4" size="27" class="gray" /><icon name="file-text" x="1391.5" y="4" size="27" class="gray" /><icon name="file-text" x="1323.5" y="38" size="27" class="gray" /><icon name="file-text" x="1357.5" y="38" size="27" class="gray" /><icon name="file-text" x="1391.5" y="38" size="27" class="gray" /><icon name="file-text" x="1323.5" y="72" size="27" class="gray" /><icon name="file-text" x="1357.5" y="72" size="27" class="gray" />
<text x="1357.5" y="158" text-anchor="middle" class="ax">Nov</text>
<icon name="file-text" x="1454.5" y="4" size="27" class="gray" /><icon name="file-text" x="1488.5" y="4" size="27" class="gray" /><icon name="file-text" x="1522.5" y="4" size="27" class="gray" /><icon name="file-text" x="1454.5" y="38" size="27" class="gray" /><icon name="file-text" x="1488.5" y="38" size="27" class="gray" /><icon name="file-text" x="1522.5" y="38" size="27" class="gray" /><icon name="file-text" x="1454.5" y="72" size="27" class="gray" /><icon name="file-text" x="1488.5" y="72" size="27" class="gray" /><icon name="file-text" x="1522.5" y="72" size="27" class="gray" />
<text x="1488.5" y="158" text-anchor="middle" class="ax">Dec</text>
<g data-at="jul!"><icon name="file-x" x="833.5" y="4" size="27" /><icon name="file-x" x="867.5" y="38" size="27" /></g>
list plain
- @jul Both failures are in __@jul+0.6=yellow July__
- @vac Was the second approver __@vac+0.6 on vacation__?
- @clu Look at __@clu+0.5* one month, or one person__
--- @bos
# And look at __@ti2 who was behind it__
[left 40]
image hush-pay 1:1 w=540
[right]
big @say1 "Pay it, and __@say1+0.7=yellow don't ask__."
list plain
- @sam One failure in 100 is __@sam+0.8 still 1%__
- @frd It may be __@frd+0.4=yellow* fraud__
- @inv __@inv* Investigate__, whatever the rate is
```

[yr] The numbers aren't the whole story. Even when a control passes, you ask why it failed those few times. So look at [ti1] when it happened. [jul] Say that both of Honey's failures are in July. [vac] Maybe the second approver was on vacation, and nobody took over. [clu] Look for failures that come from one month, or from one person. [bos] And look at [ti2] who was behind it. Say that there's only one failure, but an executive went around the control. [say1] "Pay it, and don't ask." [sam] The rate is still 1%. [frd] But that may be fraud, [inv] and then one is enough. You investigate, whatever the rate is.

## When the control fails (fails)

```screen
# If you can't rely on it, __@ti1 do these four things__
[left 36]
image clear 1:1 w=440
[right]
list numbers
- @f1 Raise __@f1+0.6* control risk__
- @f2 Do more __@f2+0.6* substantive work__: __@f2b+0.4 test more bills__
- @f3 Look for __@f3+0.6* another control__, // such as __@f3b+1.2 a check of every payment__
- @f4 Judge __@f4+0.4* how serious it is__
--- @amt
# A failure is not __@ti4=yellow a wrong amount__
[left 38]
image projector 1:1 w=460
[right]
big The projector lamps, $4,200
list plain
- @amr They came in, // and __@amr+0.8 the price was right__
- @adj One approval is missing, // but there is __@cor* nothing to correct__
text @sub Are other bills wrong? // The __@sub2* substantive work__ finds out.
--- @tel
# Who has to __@ti3 hear about it__?
[left 40]
image board 1:1 w=520
[right]
big @def A control that fails is // __@def+0.8* a control deficiency__
list plain
- @tel1 Management, if it // __@tel1+0.8 deserves their attention__
- @tel2 Those charged with governance, such // as the board, __@tel2+0.8* if it is serious__
small @sig Serious: a significant deficiency, // or a material weakness. Both go in writing.
--- @more
# Can you __@ti2 just test more__?
[left 44]
table tight | Tested | Failed
- @m1 First sample | 60 | 3
- @m2 More bills | 40 | 1
- (total) @m3 Together | 100 | ((@m3+0.6 4))
[right]
list
- (v@tog) @tog Yes, and judge __@tog+0.6* all 100 together__
- (x@not) @not Count only the new ones: 1 of 40
- (x@kep) @kep Keep testing __@kep+0.6=yellow* until it passes__
```

So what do we do about Honey? [ti1] Four things. [f1] We assess control risk higher. [f2] That means more substantive work, [f2b] so we test more of the bills themselves. [f3] We look for another control that covers the same risk. [f3b] Maybe somebody in accounting checks every payment against its bill, and we can test that. [f4] And we judge how serious the failure is. [amt] One thing that doesn't follow is that the [ti4] amounts are wrong. Think of the projector lamps. [amr] They came in, and the price was right. [adj] One approval is missing, but there's [cor] nothing to correct. [sub] Could other bills be wrong? That's what [sub2] the substantive work finds out. [tel] What we do have [def] is a control deficiency. So who has to [ti3] hear about it? [tel1] Management does, if it deserves their attention. [tel2] And if it's serious, so do those charged with governance, like the board. [sig] That means a significant deficiency or a material weakness, and those go in writing. [more] Could we [ti2] just test more bills, and hope for a better result? [tog] You can test more, but you judge all of them together. [m1] Say that your first 60 had three failures, [m2] and the next 40 had one. [m3] That's four out of 100. [not] It isn't one out of 40, because you can't throw the first ones away, [kep] and you can't keep going until you like the answer.

## One sample, two controls (both)

```screen
# Count each control __@ti1 by itself__
table tight The bills with a problem | Two approvals? | __@rr Receiving report?__
- @i1 Projector lamps | __@i1b=yellow No__ | Yes
- @i2 Carpet | __@i2+0.6=yellow No__ | __@i2+1=yellow No__
- @i3 Film screens | Yes | __@i3+0.4=yellow No__
- @i4 Seats | Yes | __@i4+0.3=yellow No__
- (total) Failures in 100 | ((@s1 2)) | ((@s2 3))
text @twi The carpet bill counts __@twi+0.8* once for each control__
--- @res
# More failures, and it __@ti2 still passes__
table | Two approvals | Receiving report
- @h0 We found | 2% | 3%
- @h1 Upper deviation rate | 6.2% | __@h1+1.6 7.6%__
- @h2 We can tolerate | 6% | __@h2+0.8 8%__
- (total) @h3 Rely on it? | __@h3+0.2=yellow* No__ | __@h4* Yes__
text @lim Each control has __@lim+0.8* its own limit__
```

While we have those 100 bills, we test a second control. Does each one have [rr] a receiving report? Here are the bills with a problem. [i1] You know the projector lamps, with [i1b] one approval missing. [i2] The next one has neither. [i3] And these two [i4] have no report. So how many failures is that? [ti1] Count each control by itself, down the column. [s1] Two for the approvals, [s2] and three for the reports. [twi] The bill with both problems counts once in each. [res] Then compare. [h0] The reports did worse, with 3%. [h1] Their upper rate is 7.6. [h2] But we don't rely on that control as much, so we can tolerate 8. [h3] So the approvals fail, [h4] and the reports, with more failures, [ti2] still pass. [lim] Each control has its own limit.

## A real one: government credit cards (cards)

```screen
# The GAO __@ti1 tested 96 purchases__
[left 40]
image own-package 1:1 w=520
[right]
big The GAO ;; Government Accountability Office
list plain
- @crd Purchases on government credit cards
- @g1 Did somebody __@g1+0.4 approve it__?
- @g2 Did somebody else // __@g2+0.5 receive it__, not the buyer alone?
small GAO-08-333, Governmentwide Purchase Cards, March 2008
--- @rng
# What it found, for __@ti2 all of the purchases__
columns h=360
- @b1 gray Not approved | ((@b1+0.3 15%))
- @b2 gray Not received by another | ((@b2+0.3 34%))
- @b3 green Failed at least one | ((@b3+0.3 41%))
list plain
- @pap No paper to show it? That __@pap+1.2 counts as a failure__
- @add Some failed both, so they __@add+0.9 don't add up__
small GAO-08-333, table 1: estimates for purchases over $50
--- @rg2
# And it gave __@ti4 a range__ for each one
svg h=500
<text x="0" y="66">Not approved</text><path d="M560 52H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<g data-at="d1"><path d="M685 52H920" stroke="var(--marker)" stroke-width="34" /><circle cx="795" cy="52" r="15" fill="var(--green)" /><text x="795" y="118" text-anchor="middle">15%</text><text x="685" y="118" text-anchor="middle" class="ax">8%</text><text x="920" y="118" text-anchor="middle" class="ax">23%</text></g>
<text x="0" y="206">Not received by another</text><path d="M560 192H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<g data-at="d2"><path d="M952 192H1249" stroke="var(--marker)" stroke-width="34" /><circle cx="1093" cy="192" r="15" fill="var(--green)" /><text x="1093" y="258" text-anchor="middle">34%</text><text x="952" y="258" text-anchor="middle" class="ax">25%</text><text x="1249" y="258" text-anchor="middle" class="ax">44%</text></g>
<text x="0" y="346">Failed at least one</text><path d="M560 332H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<g data-at="d3"><path d="M1046 332H1359" stroke="var(--marker)" stroke-width="34" /><circle cx="1202" cy="332" r="15" fill="var(--green)" /><text x="1202" y="398" text-anchor="middle">41%</text></g>
<text data-at="lo!" x="1026" y="398" text-anchor="middle" hl="lo+0.1">31%</text><text data-at="hii!" x="1379" y="398" text-anchor="middle" hl="hii">51%</text>
<text x="560" y="476" text-anchor="middle" class="ax">0%</text><text x="1500" y="476" text-anchor="middle" class="ax">60%</text>
small GAO-08-333, table 1: estimates for purchases over $50, with 95% confidence
--- @best
# Even the best case __@ti3=yellow is bad__
[left 38]
image card 1:1 w=440
[right]
text @eff "__@eff=line both controls were ineffective__"
small @eff GAO-08-333, March 2008
list plain
- @ran The GAO's range has __@ran+0.8 two ends__: 31% to 51%
- @exa Your upper deviation rate has only one, // __@exa+1.6* the high end__
```

[ti1] In 2008, the GAO, the government's own auditor, reported on a test like this. [crd] It took 96 purchases on government credit cards, and asked two questions. [g1] Did somebody approve it? [g2] And did somebody else receive it, and not only the buyer? [rng] Then it estimated the rates for [ti2] all of the purchases. [b1] 15% failed the first question, the approval. [b2] 34% failed the second one. [b3] And 41% failed at least one of the two. [pap] If there was no paper to show it, that was a failure, and it's the same rule that we used. [add] The two rates don't add up to 41, because some purchases failed both. [rg2] It didn't stop there. It gave [ti4] a range for each one. [d1] For approvals, it was 8 to 23%. [d2] For the goods, 25 to 44. [d3] And for at least one of the two, it was 95% confident that the real rate was between [lo] 31 [hii] and 51%. [best] So even [ti3] the best case is that 31% failed. [eff] The GAO said, "both controls were ineffective." [ran] Notice that its range has two ends. [exa] The upper deviation rate has only one, the high end, because that's the one that could hurt you.

## Two other kinds of samples (kinds)

```screen
# What if it is __@ti1 not statistical__?
[left 36]
image alarm-install 1:1 w=460
[right]
big @slo Sloth Security ;; It sells alarms
list plain
- @nou A nonstatistical sample has // __@nou+0.9=yellow no upper rate__
- @sx60 We test 60 shipping documents
- @fo2 __@fo2+0.2=yellow Two of them__ fail
--- @cpx
# Compare it with __@ti3 what you expected__
timeline 0..8 pad=40
- @cpx 0 0%
- @ex 1 __@ex+0.3 1%__ ;; We expected
- @fo 3.3 __@fo+0.8=yellow* 3.3%__ ;; We found
- @tl 7 __@tl+0.3 7%__ ;; We can tolerate
list
- (v@und) @und It is less than you can tolerate
- (x@ovr) @ovr But it is __@ovr+0.6=yellow* more than you expected__, // so you generally __@gdr+0.2=yellow* don't rely__ on the control
--- @dis
# If it should __@ti2 never happen__
[left 38]
image lottery-balls 1:1 w=480
[right]
big Discovery sampling ;; 149 wire transfers at Grizzly Industries
list plain
- @grz You expect that __@grz+0.6 all 149 are fine__
list
- (v@z0) @z0 They are: you are 95% confident // that the rate is __@z02* below 2%__
- (x@z1) @z1 One is not: __@z1+1.4=yellow* stop, and investigate__
```

What if your sample is [ti1] not statistical? [nou] Then nobody measured the sampling risk, so you have no upper rate. [slo] Take Sloth Security, which sells alarms. [sx60] We test 60 of its shipping documents, [fo2] and two of them fail. [cpx] So compare it with [ti3] what you expected when you planned the sample. [ex] We expected 1%. [fo] We found 3.3%. [tl] And we can tolerate 7. [und] So we're under what we can tolerate. [ovr] But we're over what we expected, and there's no measured allowance to protect us. So we generally [gdr] don't rely on the control. [dis] And discovery sampling is for something that should [ti2] never happen, like a wire transfer without permission. At Grizzly, we test 149, [grz] and we expect all of them to be fine. [z0] If they are, we're 95% confident that the rate is [z02] below 2%. [z1] But if we find even one, we stop sampling, and investigate.

## From the count to the decision (recap)

```screen
# Compare __@ti1 the upper rate__, not the one you found
recap
- @r1 :list-checks: Count | Each control __@r1b* by itself__
- @r2 :divide: The rate you found | __@r2b* Failures ÷ items__: your best guess
- @r3 :trending-up: The upper rate | Add the __@r3b* allowance for sampling risk__
- @r4 :octagon-x: Over your limit | __@r4b=yellow* Don't rely on it__ as planned
- @r5 :circle-help: Under your limit | Rely on it, but __@r5b* ask why__ it failed
- @r6 :pencil: Not statistical | Compare with __@r6b* what you expected__
```

[r1] So count the failures, [r1b] one control at a time. [r2] Divide by [r2b] the number of items, and that's your best guess. [r3] Add the [r3b] allowance for sampling risk, and you have [ti1] the upper deviation rate. That's the one you compare. [r4] If it's over what you can tolerate, [r4b] don't rely on the control as planned. [r5] If it isn't, you can, but still [r5b] ask why it failed. [r6] And if your sample isn't statistical, compare the rate that you found with [r6b] what you expected.

## Where to go next (outro)

So 2% against 6% was never the right comparison. It was 6.2 against 6. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we go from counting mistakes to counting dollars, and every dollar gets a number. [date] See you there.
