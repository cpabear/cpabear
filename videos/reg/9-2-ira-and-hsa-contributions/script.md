---
number: 9.2
title: Putting money away: // IRA and HSA contributions
subtitle: Two jars, and what happens when they spill
bear: piggy
---

## A good year for Bruno (hook)

```screen
[left 44]
image coin-jars 4:3 ;; A bear in a kitchen, dropping coins into one of two big glass jars on the counter, while the other jar is already spilling over
[right]
# How much of this can Bruno deduct?
table He put into | In 2026
- @a An HSA | $4,000
- @b A traditional IRA | $6,000
- @c A Roth IRA | $2,500
- (total) @d All together | $12,500
```

Bruno is 40, he's single, and he had a good year. So he puts some money away. [a] $4,000 goes into a health savings account, or HSA. [b] $6,000 goes into a traditional IRA, [c] and $2,500 into a Roth IRA. [d] That's $12,500, and he'd like to deduct all of it. He can deduct $9,400. And $1,600 of it is a problem. If he leaves that where it is, he'll pay a tax on it every year. [title] In this video, we'll fill two jars. You'll see where each one is full, whose money counts, and what to do when it spills.

## Who can have an HSA (who)

```screen
# One kind of health plan, and no other
flow
- @q1 Does he have a high-deductible plan? | No > No contribution
- @q2 Does any other plan cover him? | Yes > No contribution
- @q3 Is he enrolled in Medicare? | Yes > No contribution
- @q4 (end) He can put money in an HSA
--- @new
# These do not get in the way anymore
cards
- @n1 :shopping-bag: A bronze or catastrophic plan ;; From an exchange
- @n2 :stethoscope: A monthly fee to a primary care doctor ;; Within a cap
- @n3 :video: Telehealth visits ;; Paid before the deductible
```

First, can he have an HSA at all? [q1] It goes with a high-deductible health plan. That's a plan where you pay a lot yourself before the insurance starts. Bruno has one at work, just for himself. [q2] But the second question is the one that people miss. He can't have any other health coverage, unless that's a high-deductible plan, too. Dental and vision plans are fine. But for a regular plan, it doesn't matter who pays for it, or whose job it comes from. [q3] And every month that he's in Medicare is out. [q4] Bruno passes, so he can put money in. [new] The 2025 tax law made this easier in three ways, and new rules are good for exam questions. [n1] Starting in 2026, a bronze or catastrophic plan from an exchange counts as a high-deductible plan. [n2] You can also pay a primary care doctor a monthly fee, as long as it's within a cap. [n3] And one rule is now permanent: the plan can pay for telehealth before you've met the deductible.

## The first jar (hsa)

```screen
# Two people are filling this jar
[left 60]
svg h=520
<defs><clipPath id="hclip"><path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" /></clipPath></defs>
<path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" fill="var(--track)" />
<path d="M258 86V50H492V86Z" fill="var(--track)" />
<rect x="242" y="28" width="266" height="20" rx="8" fill="var(--line)" />
<g data-at="emp" data-fx="fade" clip-path="url(#hclip)"><rect x="210" y="407" width="330" height="93" fill="var(--ahead)" /><rect x="210" y="407" width="330" height="5" fill="var(--quiet)" /></g>
<g data-at="emp"><text x="576" y="450" font-weight="500">$1,000</text><text class="ax" x="576" y="496">His employer</text></g>
<g data-at="his" data-fx="fade" clip-path="url(#hclip)"><rect x="210" y="90" width="330" height="317" fill="var(--tint)" /><rect x="210" y="90" width="330" height="5" fill="var(--green)" /></g>
<g data-at="his"><text x="576" y="244" font-weight="500">$3,400</text><text class="ax" x="576" y="290">Bruno, deducted</text></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="48" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="116" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="82" y="412" size="58" class="gray" /></g>
<g data-at="over"><text x="82" y="304" text-anchor="middle" font-weight="500">$600</text><text class="ax" x="82" y="350" text-anchor="middle">Over</text></g>
[right]
table The limit for 2026 | Amount
- @lim One person | $4,400
- @fam A family plan | $8,750
- @old Age 55 or older | + $1,000
```

Here's the first jar. [lim] For 2026, a plan that covers one person has a limit of $4,400. [fam] For a family plan, it's $8,750. [old] And if you're 55 or older, you can add $1,000. Bruno is 40, so his jar holds $4,400. Now fill it. [emp] His employer already put in $1,000. That money isn't in his income, so he can't deduct it, but it takes up room. That's the part that everybody forgets. [his] So there's room for $3,400 from Bruno, and that's what he deducts. [over] He put in $4,000. The last $600 doesn't fit.

## Only part of the year (months)

```screen
# The jar fills by the month
timeline 0..24 pad=90
- @apr 3 April 1, 2026 ;; Coverage starts
- @dec 11 December 1 ;; Covered
- @end2 24 December 31, 2027 ;; Safe
- @cov span row=1 green 3..12 9 months
- @test span row=2 gray 11..24 The testing period
table Wren's limit for 2026 | Amount
- @m1 9 of 12 months | $3,300
- @m2 With the December 1 shortcut | $4,400
text @m3 If she drops the plan in 2027, ==@m3+1 $1,100 is taxed==, plus 10%
```

What if you have the plan for only part of the year? Bruno's sister, Wren, [apr] starts hers on April 1. [cov] You count the months when she's covered on the first day. That's nine, [m1] so she gets nine twelfths of the limit, $3,300. Then there's a shortcut. [dec] If she's covered on December 1, [m2] she can put in the whole $4,400, as if she'd had the plan all year. But that comes with a promise. [test] She has to keep that kind of coverage through the end of the next year. [m3] If she drops it before then, the extra $1,100 goes into her income, with another 10% on top. That's $110. [end2] Once she makes it to the end of 2027, it's hers.

## In and out (inout)

```screen
# Where the tax break is
table | Money going in | Money coming out
- @h HSA | @h1 Deducted | @h2 Tax free, for medical costs
- @t Traditional IRA | @t1 Deducted | @t2 Taxed
- @r Roth IRA | @r1 Not deducted | @r2 Tax free, if it qualifies
text @vac HSA money for a vacation: taxed, plus ==@vac+4.5 20%== before age 65
```

Before we fill the second jar, look at why people want these. [h] An HSA is the only one [h1] with a break on the way in [h2] and on the way out. The money has to go for medical costs, though. [vac] Take out $500 for a vacation, and it's income. And before you're 65, there's an extra 20%, so that's $100 more. [t] A traditional IRA [t1] gives you the break going in, [t2] and you're taxed later. [r] A Roth is the other way around. [r1] There's never a deduction, [r2] but a qualified withdrawal is tax free.

## The second jar (ira)

```screen
# Both IRAs share one jar
[left 60]
svg h=520
<defs><clipPath id="iclip"><path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" /></clipPath></defs>
<path d="M244 90H506Q540 90 540 124V454Q540 500 494 500H256Q210 500 210 454V124Q210 90 244 90Z" fill="var(--track)" />
<path d="M258 86V50H492V86Z" fill="var(--track)" />
<rect x="242" y="28" width="266" height="20" rx="8" fill="var(--line)" />
<g data-at="trad" data-fx="fade" clip-path="url(#iclip)"><rect x="210" y="172" width="330" height="328" fill="var(--tint)" /><rect x="210" y="172" width="330" height="5" fill="var(--green)" /></g>
<g data-at="trad"><text x="576" y="332" font-weight="500">$6,000</text><text class="ax" x="576" y="378">Traditional, deducted</text></g>
<g data-at="roth" data-fx="fade" clip-path="url(#iclip)"><rect x="210" y="90" width="330" height="82" fill="var(--ahead)" /><rect x="210" y="90" width="330" height="5" fill="var(--quiet)" /></g>
<g data-at="roth"><text x="576" y="127" font-weight="500">$1,500</text><text class="ax" x="576" y="173">Roth</text></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="48" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="116" y="470" size="58" class="gray" /></g>
<g data-at="over" data-fx="fade"><icon name="circle-dollar-sign" x="82" y="412" size="58" class="gray" /></g>
<g data-at="over"><text x="82" y="304" text-anchor="middle" font-weight="500">$1,000</text><text class="ax" x="82" y="350" text-anchor="middle">Over</text></g>
[right]
list plain
- @who $7,500 for 2026 ;; For a person, not an account
- @pay Needs earned income ;; Interest doesn't count
- @first Traditional goes in first ;; The Roth gets what is left
--- @else
# Two facts that can change the answer
buckets
- @plan A retirement plan at work ;; Yours, or your spouse's
  - @plan1 The deduction fades out at higher incomes
- @sp A spouse with no pay ;; On a joint return
  - @sp1 Can use the other spouse's earnings
```

Now the IRAs. Bruno has two of them, but there's only one jar. [who] The limit for 2026 is $7,500 for each person, no matter how many accounts there are. At 50 or older, it's a little more. [pay] And you need earned income, like wages. Interest and dividends don't count. [first] So which one goes in first? The traditional IRA. [trad] That's $6,000, and Bruno can deduct it. [roth] The Roth gets whatever room is left. That's $1,500. [over] But he put $2,500 in it, so $1,000 spills, and it's the Roth money that spills. At higher incomes, you can't use a Roth at all, but he's below that. [else] Two facts can change this. [plan] If you or your spouse has a retirement plan at work, [plan1] the deduction fades out at higher incomes. Bruno's job doesn't have one, so he gets all of it. [sp] And on a joint return, [sp1] a spouse who earns nothing can still have an IRA, using the other one's pay.

## Your turn with a couple (try)

```screen
# How much can Opal and Finn deduct?
[left 58]
table
- @f1 Opal's wages | $10,000
- @f2 Finn's wages | $0
- @f3 Interest on their savings | $3,000
- @f4 Each puts in a traditional IRA | $7,500
- @f5 Retirement plan at work | None
[right]
countdown
--- @work
# The two jars cannot hold more than their pay
stack @in max=15000 They put in $15,000
- @w1 green 7500 $7,500 ;; Opal
- @w2 green 2500 $2,500 ;; Finn
- @w3 (hatch) 5000 $5,000 ;; Over
table If you got | You probably
- @x1 $7,500 | Left Finn out, because he has no wages
- @x2 $13,000 | Counted the interest as pay
- @x3 $15,000 | Gave each of them a full jar
```

Try that one. Opal and Finn file a joint return. [f1] Opal has a part-time job that pays $10,000, [f2] and Finn doesn't work. [f3] They have some interest, too. [f4] Each of them puts $7,500 in a traditional IRA, [f5] and there's no plan at work. How much can they deduct together? [stop] Stop the video here, and work it out. [pause 8] [work] Both of them can have an IRA. But together, [in] they can't put in more than the two of them earned, and that's $10,000. [w1] Opal's jar takes $7,500. [w2] That leaves $2,500 of her pay for Finn, [w3] and the other $5,000 is over the limit. So they deduct $10,000. [x1] $7,500 forgets that Finn can use her wages. [x2] $13,000 counts the interest, and that isn't pay. [x3] And $15,000 looks only at the limit, and not at what they earned.

## When it spills (spill)

```screen
# Take the extra out in time, or pay every year
table Bruno's extra money | Over | 6% a year
- @s1 HSA | $600 | $36
- @s2 Roth IRA | 1,000 | 60
- (total) @s3 Total | $1,600 | $96
timeline 0..12 pad=130
- @t1 0 December 31, 2026 ;; The year ends
- @t2 4 April 15, 2027 ;; Last day to put in for 2026
- @t3 10 October 15, 2027 ;; Last day to take out, with an extension
```

So what happens to the money that spilled? It isn't deductible, and there's a tax of 6%, [s1] $36 on the HSA, [s2] and $60 on the Roth. [s3] That's $96, and it isn't just once. It's every year that the money stays there. [t1] The year is over, but Bruno still has time. He can take the extra out, along with whatever it earned, [t3] by the due date of his return, and that includes an extension. Then there's no 6%. Don't mix that up with the other date. [t2] You can also put money in an IRA after the year ends, and still count it for 2026. But that has to be done by April 15, and an extension doesn't help.

## The two jars (recap)

```screen
# Before you deduct a contribution
recap
- @r1 Can you have an HSA? | @r1 One kind of plan, and no other
- @r2 What fills the HSA? | @r2 Your money, and your employer's
- @r3 What fills the IRA? | @r3 Traditional first, and then Roth
- @r4 Is there enough pay? | @r4 On a joint return, use both
- @r5 Did it spill? | @r5 Take it out, or pay 6% a year
```

Here it is on one screen. [r1] For an HSA, you need a high-deductible plan, and no other kind. [r2] Your employer's money takes up room in the jar. [r3] Both IRAs share a jar, and the traditional one goes in first. [r4] You can't put in more than you earned, but on a joint return, you can use both people's pay. [r5] And if it spills, take it out in time, or pay 6% every year. For Bruno, that's a deduction of $3,400 for the HSA, and $6,000 for the IRA. $9,400.

## Your turn (question)

Now you try one from the book. Rae has the right kind of health plan, and she's had it all year. The question gives you four more facts, and one of them means that she can't put anything in an HSA. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The second test is the one that fails
[left 45]
table The test | Rae
- @a The right plan | @a Yes, all year
- @b No other plan | @b2 Her spouse's
[right]
answers
- @x1 Her HDHP is a bronze plan... ;; It counts, starting in 2026
- @x2 She pays a direct primary care... ;; Allowed, within the cap
- @x3 Her HDHP pays for telehealth... ;; Allowed, for good
- @ok She is also covered by her spouse's...
```

Take the tests in order. [a] Rae has a high-deductible plan, so she passes the first one. [b] The second one says that she can't have any other kind of coverage. [b2] Her spouse's plan covers her, too, and it isn't a high-deductible plan. [ok] So she's out, for every month that she has it. It doesn't matter that it comes from somebody else's job. The other three are all things that the law allows now. [x1] A bronze plan from an exchange counts as a high-deductible plan. [x2] A monthly fee to a primary care doctor is fine, within the cap. [x3] And telehealth before the deductible is allowed permanently. If you picked one of those, you know the old rules.

## Where to go next (outro)

So before you deduct it, check the jar. Ask who else put money in, and how much room was left. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we get to the other kind of deduction. We'll fill in Schedule A with medical bills and state taxes, and see if it can beat the standard deduction. [date] See you there.
