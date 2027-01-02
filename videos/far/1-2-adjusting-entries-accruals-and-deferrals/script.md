---
number: 1.2
title: Adjusting entries: // accruals and deferrals
subtitle: What to do when the cash and the work fall in different years
bear: hourglass
voice: Boyd
spoken: shine
links: Adjusting Journal Entries: the chapter, practice questions, and a simulation
---

## Cash has its own calendar (hook)

```screen
# An adjusting entry __@ti1 fixes the year__
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @a3 At year-end, it puts each amount // __@a3b* in the right year__
- @a0 Cash moves on one day, // but __@a0b the work can take months__
- @a1 Some amounts were recorded __@a1b too early__
- @a2 Some are __@a2b not recorded yet__
--- @nf
# Netflix gets paid __@ti2 before the month starts__
logo netflix
[left 38]
image movie-night 1:1 w=480
[right]
list plain
- @n1 On December 31, 2025, it had // __@n1b about $1.8 billion__ it had not earned yet
- @n2 That is __@n2b about two weeks__ of its revenue
- @n3 So it was __@n3b* not in 2025's revenue__
small Rounded, from Netflix's Form 10-K for 2025
```

An adjusting entry [ti1] fixes the year. [a3] You make it at the end of a year, to put each amount [a3b] in the year where it belongs. Why would it be in the wrong one? [a0] Because cash moves on one day, and [a0b] the work behind it can take months. [a1] So some amounts were recorded [a1b] too early, [a2] and some [a2b] aren't recorded yet. [nf] You can see it at Netflix. Its members pay [ti2] before each month starts. [n1] So on December 31, 2025, it had [n1b] about $1.8 billion, mostly from monthly fees, for days that hadn't come yet. [n2] That's [n2b] about two weeks of its revenue. [n3] And because it hadn't earned that money, it [n3b] wasn't in the revenue for 2025. [title] In this video, we'll close the year at a small movie theater. We'll start with [map] one question, and then [prepaid] what it paid for early, [unearned] and what its customers did. After that, there's [accrue] work that isn't in the books yet, [real] and a real balance sheet. Then we'll see [equip] a projector, [skip] what happens when you forget an entry, [flip] and when an entry runs backwards.

## Which came first? (map)

```screen
# Cub Entertainment runs __@ti1 a small movie theater__
[left 38]
image theater 1:1 w=480
[right]
list plain
- @c1 Its year ends __@c1b on December 31__
- @c2 Revenue goes in the year // it is __@c2b earned__
- @c3 An expense goes in the year // it is __@c3b incurred__
--- @ask
# Ask __@ti2* which came first__
buckets h=190
- @d0 ![cash] The cash came first
  - @d1 This is __@d1b a deferral__
  - @d2 Insurance, paid for early
  - @d3 Passes, sold early
- @w0 ![hourglass] The work came first
  - @w1 This is __@w1b an accrual__
  - @w2 Wages, not paid yet
  - @w3 A party, not billed yet
--- @thr
# An adjusting entry has __@ti3 three features__
list numbers
- @f1 It is made __@f1b at the end of the period__
- @f2 It has __@f2b=yellow no cash__ in it
- @f3 It has one income statement account // and __@f3b one balance sheet account__
```

This is Cub Entertainment, and it runs [ti1] a small movie theater. [c1] Its year ends [c1b] on December 31. [c2] Revenue goes in the year that Cub [c2b] earns it. [c3] An expense goes in the year that Cub [c3b] incurs it, which means that it used something up, or came to owe for it. [ask] So for each amount, ask [ti2] which came first: the cash, or the work? [d0] If the cash came first, [d1] that's [d1b] a deferral. [d2] Cub paid for insurance ahead of time, [d3] and it sold passes that run into next year. [w0] If the work came first, [w1] that's [w1b] an accrual. [w2] Cub owes its people wages, [w3] and it hosted a party that it hasn't billed yet. [thr] All of these entries have [ti3] three things in common. [f1] You make them [f1b] at the end of the period. [f2] There's [f2b] no cash in them. [f3] And each one has an income statement account on one side, and [f3b] a balance sheet account on the other.

## You paid first (prepaid)

```screen
# On September 1, Cub Entertainment __@ti1 buys insurance__
[left 38]
image insurance 1:1 w=480
[right]
list plain
- @i1 It pays __@i1b $12,000__ for one year
- @i2 So that is __@i2b $1,000 a month__
- @i3 On that day, all of it is __@i3b* an asset__: // prepaid insurance
--- @tim
# By December 31, __@ti2 four months are used__
timeline -1.2..13.2 pad=0
- @t0 year gray -1.2..4 Year 1
- @t2 year gray 4..13.2 Year 2
- @t0 0 w=260 September 1 ;; It starts
- @t1 4 w=300 December 31 ;; Year-end
- @t2 12 w=260 August 31 ;; It ends
- @u1 span green 0..4 $4,000 used
- @u2 span gray 4..12 $8,000 left
eq @u0 4 months | @u0b × $1,000 a month | @u1 = **$4,000**
--- @jrn
# So __@ti3 the used part__ becomes an expense
journal December 31, Year 1
- @j1 Dr __@j1b Insurance expense__ | ((@j1c 4,000))
- @j2 Cr __@j2b Prepaid insurance__ | ((@j2c 4,000))
text @j3 The asset that is left is __@j3b* $8,000__
```

Let's start with the insurance. On September 1, Cub [ti1] buys a policy. [i1] It pays [i1b] $12,000 for one year, [i2] and that's [i2b] $1,000 a month. [i3] On that day, it hasn't used any of it, so the whole amount is [i3b] an asset, called prepaid insurance. [tim] [t0] The policy starts in September, [t2] and it runs through next August. [t1] But Cub's year ends here, on December 31. [u0] So [ti2] four months are used up. [u0b] At $1,000 a month, [u1] that's $4,000. [u2] The other eight months are still ahead, and that's $8,000. [jrn] The entry moves [ti3] the used part. [j1] Debit [j1b] insurance expense for [j1c] $4,000, [j2] and credit [j2b] prepaid insurance for [j2c] the same amount. [j3] So the income statement shows $4,000 of expense, and the balance sheet still has [j3b] $8,000, for next year.

## The customers paid first (unearned)

```screen
# On November 1, Cub Entertainment __@ti1 sells yearly passes__
[left 38]
image season-pass 1:1 w=480
[right]
list plain
- @p1 Customers pay __@p1b $6,000__ for 12 months
- @p2 It now owes them __@p2b a year of movies__
- @p3 So this is __@p3b* a liability__: // unearned revenue
--- @prt
# Two of the 12 months __@ti2 are earned__
stack max=6000 The passes sold on November 1: __@q0 $6,000__
- @q1 green 1000 __@q1b $1,000__ ;; Earned
- @q2 gray 5000 __@q2b $5,000__ ;; Still owed to the customers
text @q3 Unearned revenue is __@q3b=yellow not revenue__
--- @jrn
# So __@ti3 the earned part__ becomes revenue
journal December 31, Year 1
- @j1 Dr __@j1b Unearned revenue__ | ((@j1c 1,000))
- @j2 Cr __@j2b Pass revenue__ | ((@j2c 1,000))
text @j3 The liability that is left is __@j3b* $5,000__
```

Now turn it around. This time, the customers pay Cub early. On November 1, it [ti1] sells yearly passes. [p1] They pay [p1b] $6,000 for 12 months. [p2] Cub has the cash, but it also owes them [p2b] a year of movies. [p3] So it records [p3b] a liability, called unearned revenue. [prt] By December 31, November and December are over. So of the [q0] $6,000, two of the 12 months [ti2] are earned. [q1] That's [q1b] $1,000. [q2] The other [q2b] $5,000 is still owed to the customers. [q3] And don't let the name fool you: unearned revenue is [q3b] not revenue. [jrn] The entry moves [ti3] the earned part. [j1] Debit [j1b] unearned revenue for [j1c] $1,000, because Cub owes less than before, [j2] and credit [j2b] pass revenue for [j2c] the same amount. [j3] The other [j3b] $5,000 stays on the balance sheet until next year.

## The work came first (accrue)

```screen
# People worked in December, and __@ti1 payday is in January__
[left 38]
image popcorn-shift 1:1 w=480
[right]
list plain
- @w1 They earned __@w1b $3,000__ in the last week
- @w2 Cub Entertainment pays them // __@w2b on January 5__
- @w3 The work was done __@w3b* in Year 1__
--- @jw
# So the expense is __@ti2 in Year 1__, too
journal December 31, Year 1
- @j1 Dr __@j1b Wages expense__ | ((@j1c 3,000))
- @j2 Cr __@j2b Wages payable__ | ((@j2c 3,000))
text @j3 In January, the cash pays off __@j3b* the liability__
--- @pty
# The party was in December, and __@ti3 the bill goes out later__
[left 32]
image party 1:1 w=400
[right]
journal December 31, Year 1
- @k1 Dr __@k1b Accounts receivable__ | ((@k1c 2,500))
- @k2 Cr __@k2b Rental revenue__ | ((@k2c 2,500))
--- @int
# Interest grows __@ti4 every day__
timeline -1.2..13.2 pad=0
- @t0 year gray -1.2..3 Year 1
- @t2 year gray 3..13.2 Year 2
- @t0 0 w=300 October 1 ;; It borrows $40,000
- @t1 3 w=300 December 31 ;; Year-end
- @t2 12 w=260 September 30 ;; It is due
- @g1 span green 0..3 Three months
eq @x1 $40,000 | @x2 × 9% a year | @x3 × 3/12 | @x4 = **$900**
--- @jin
# So __@ti5 $900 is owed__ at year-end
journal December 31, Year 1
- @y1 Dr __@y1b Interest expense__ | ((@y1c 900))
- @y2 Cr __@y2b Interest payable__ | ((@y2c 900))
text @y3 The bank records the other side: // interest receivable, and __@y3b* interest income__
```

Next is work that isn't in the books at all, because no cash has moved. These are easy to miss. [w1] Cub's people earned [w1b] $3,000 in the last week of December, [w2] and [ti1] payday is [w2b] on January 5. [w3] But the work was done [w3b] in Year 1. [jw] So the expense [ti2] belongs there, too. [j1] Debit [j1b] wages expense for [j1c] $3,000, [j2] and credit [j2b] wages payable for [j2c] the same amount. [j3] On January 5, the cash just pays off [j3b] that liability. It isn't an expense again. [pty] What about the party? Somebody rented the theater in December, and [ti3] the bill goes out in January. Cub has already earned that money. [k1] So debit [k1b] accounts receivable for [k1c] $2,500, [k2] and credit [k2b] rental revenue for [k2c] the same. [int] The last one is interest, and it grows [ti4] every day. [t0] On October 1, Cub borrowed $40,000 at 9%, [t2] and all of it is due in a year. [t1] But at year-end, [g1] three months have passed. [x1] So take $40,000, [x2] times 9% a year, [x3] times three twelfths of a year. [x4] That's $900. [jin] Nothing is due yet, but [ti5] Cub owes it. [y1] So debit [y1b] interest expense for [y1c] $900, [y2] and credit [y2b] interest payable for [y2c] the same. [y3] The bank records the other side: a receivable, [y3b] and interest income.

## On a real balance sheet (real)

```screen
# Here is what the entries __@ti2 leave behind__
statement Cub Entertainment ;; From the balance sheet, December 31, Year 1 | Year 1
- @s1 Accounts receivable, __@s1b the party__ | $2,500
- @s2 Prepaid insurance, __@s2b eight months__ | 8,000
- @s3 Wages payable, __@s3b the last week__ | 3,000
- @s4 Interest payable, __@s4b three months__ | 900
- @s5 Unearned revenue, __@s5b ten months of passes__ | 5,000
--- @aal
# American Airlines has __@ti1 the same accounts__
logo american-airlines
[left 38]
image plane 1:1 w=460
[right]
statement American Airlines Group ;; Balance sheet, December 31, 2025 | 2025
- @m1 __@m1b Prepaid expenses and other__ | @m1c $0.8 billion
- @m2 __@m2b Air traffic liability__ | @m2c 7.2 billion
- @m3 __@m3b Accrued salaries and wages__ | @m3c 2.1 billion
[full]
text @m4 The big one is __@m4b* tickets for flights that have not left__
small Rounded, from American Airlines Group's Form 10-K for 2025
```

So what do those entries [ti2] leave on Cub's balance sheet? There are two assets. [s1] There's the $2,500 that it should get for [s1b] the party, [s2] and the insurance, where [s2b] eight months are left, at $8,000. And there are three liabilities. [s3] Cub owes $3,000 for [s3b] the last week of wages. [s4] It owes $900 for [s4b] three months of interest. [s5] And it still owes its customers [s5b] ten months of movies, and that's the $5,000. [aal] This is a real one, from American Airlines at the end of 2025, and it has [ti1] the same accounts. [m1] In [m1b] prepaid expenses and other, it had [m1c] about $0.8 billion. Costs paid early go there, like Cub's insurance. [m2] The [m2b] air traffic liability was [m2c] about $7.2 billion. [m4] Those are [m4b] tickets for flights that hadn't left yet, so they're like Cub's passes. [m3] And [m3b] accrued salaries and wages were [m3c] about $2.1 billion, for work that was done and not paid for yet.

## The projector (equip)

```screen
# A projector is __@ti1 paid for once__ and used for years
[left 38]
image projector 1:1 w=480
[right]
list plain
- @e1 On January 1, Cub Entertainment // pays __@e1b $10,000__
- @e2 After __@e2b five years__, // it should sell for __@e2c $2,000__
- @e3 So the part to use up is __@e3b* $8,000__
--- @spr
# Each year uses up __@ti2 $1,600__
stack max=10000 What the projector cost: $10,000
- @s1 green 1600 Year 1
- @s2 gray 1600 Year 2
- @s2+0.4 gray 1600 Year 3
- @s2+0.8 gray 1600 Year 4
- @s2+1.2 gray 1600 Year 5
- @s3 (hatch) 2000 $2,000 ;; Salvage value
text @s4 It is a deferral, but the amount is __@s4b* an estimate__
--- @jrn
# The credit goes to __@ti3 a contra account__
journal December 31, Year 1
- @j1 Dr __@j1b Depreciation expense__ | ((@j1c 1,600))
- @j2 Cr __@j2b* Accumulated depreciation__ | ((@j2c 1,600))
text @j3 The balance sheet keeps __@j3a the $10,000 cost__, // and shows __@j3b $8,400__ after depreciation
```

There's one more thing that Cub [ti1] paid for early, and it's a big one. [e1] On January 1, it bought a projector for [e1b] $10,000. [e2] It should last [e2b] five years, and then sell for [e2c] $2,000. [e3] So the part to use up is [e3b] $8,000. [spr] Over five years, that's [ti2] $1,600 a year. [s1] The first piece goes in Year 1, [s2] and there's one for each of the next four years. [s3] The salvage value stays. [s4] So this is a deferral, too, but the amount is [s4b] an estimate. Nobody knows what a used projector will sell for in five years. [jrn] [j1] Debit [j1b] depreciation expense for [j1c] $1,600. [j2] The credit is different this time. It goes to [ti3] a contra account, [j2b] accumulated depreciation, [j2c] for the same amount. [j3] That way, the balance sheet still shows [j3a] the $10,000 cost, and then [j3b] $8,400 after depreciation.

## What if you forget one? (skip)

```screen
# The six entries change __@ti1 income before taxes__
bridge h=420 $
- @b0 (start) Before | 30,000
- @b1 Party | +2,500
- @b2 Passes | +1,000
- @b3 Insurance | -4,000
- @b4 Wages | -3,000
- @b5 Interest | -900
- @b6 Projector | -1,600
- @b7 (total) After | ((@b7b 24,000))
--- @ins
# Forget the insurance, and __@ti2 two statements are wrong__
table If the insurance is forgotten | Right | Wrong
- @m1 Insurance expense | $4,000 | ((@m1b $0))
- @m2 Prepaid insurance | $8,000 | ((@m2b $12,000))
- @m3 Income before taxes | $24,000 | ((@m3b $28,000))
text @m4 Income and assets are both __@m4b=yellow $4,000 too high__
--- @wag
# Forget the wages, and __@ti3 next year is wrong, too__
[left 38]
image dominoes 1:1 w=480
[right]
list plain
- @g1 Year 1's income is __@g1b $3,000 too high__
- @g2 In January, the payment becomes // __@g2b a Year 2 expense__
- @g3 Year 2's income is __@g3b $3,000 too low__
--- @col
# Over two years, the error __@ti5* cancels out__
columns h=240 $
- (legend) gray Right
- (legend) green With the error
- @y1 Income before taxes, // Year 1 | 24,000 | @y1b 27,000
- @y2 Income before taxes, // Year 2 | 32,000 | @y2b 29,000
text @y3 Together, both are __@y3b $56,000__: // this is __@y4* a counterbalancing error__
text @y5 Retained earnings are right __@y5b at the end of Year 2__
--- @dep
# A forgotten projector __@ti4=yellow does not fix itself__
[left 38]
image forgotten-tool 1:1 w=480
[right]
list plain
- @z1 Wages: the January payment // __@z1b brings the expense in__
- @z2 Insurance: it runs out // __@z2b in Year 2__
- @z3 Depreciation: nothing brings back // __@z3b=yellow Year 1's $1,600__
```

Do six small entries matter? [b0] Before them, Cub's [ti1] income before taxes was $30,000. [b1] The party adds $2,500, [b2] and the passes add $1,000. [b3] The insurance takes away $4,000, [b4] the wages $3,000, [b5] the interest $900, [b6] and the projector $1,600. [b7] So the right number is [b7b] $24,000. [ins] Now say that somebody forgets the insurance. [m1] The expense is [m1b] zero, when it should be $4,000. [m2] The asset stays at [m2b] $12,000. [m3] And income is [m3b] $28,000. So [ti2] two statements are wrong, [m4] and both are [m4b] $4,000 too high. [wag] What if it's the wages? [g1] Then Year 1's income is [g1b] $3,000 too high. [g2] In January, Cub pays the wages, and it calls them [g2b] a Year 2 expense. [g3] So [ti3] Year 2 is wrong, too: its income is [g3b] $3,000 too low. [col] [y1] Year 1 should be $24,000, and it shows [y1b] $27,000. [y2] And say that Year 2 should be $32,000. It shows [y2b] $29,000. [y3] Add the two years, and you get [y3b] $56,000 both ways. The error [ti5] cancels out, so it's called [y4] a counterbalancing error. [y5] And if nobody forgets again, retained earnings are right [y5b] at the end of Year 2. [dep] [z1] It works because the payment in January [z1b] brings the expense in. [z2] The insurance is the same, since the policy runs out [z2b] in Year 2. [z3] But a missed depreciation entry [ti4] doesn't fix itself. Nothing in Year 2 brings back [z3b] the $1,600 from Year 1.

## When the entry runs backwards (flip)

```screen
# First, see __@ti1 where the $12,000 went__
table Insurance expense | Recorded as an asset | Recorded as an expense
- @r1 September 1 | $0 | ((@r1b $12,000))
- @r2 Adjusting entry | +4,000 | ((@r2b -8,000))
- @r3 (total) December 31 | $4,000 | ((@r3b $4,000))
--- @bck
# So this time, __@ti2 the asset is debited__
journal December 31, Year 1
- @j1 Dr __@j1b Prepaid insurance__ | ((@j1c 8,000))
- @j2 Cr __@j2b Insurance expense__ | ((@j2c 8,000))
text @j3 It moves the part that is __@j3b not used yet__
text @r4 Forget it, and income is __@r4b=yellow* $8,000 too low__
--- @cor
# Fixing a mistake is __@ti3 a correcting entry__
[left 38]
image refile 1:1 w=480
[right]
list plain
- @o1 An adjusting entry __@o1b updates the timing__
- @o2 A correcting entry __@o2b fixes an error__
- @o3 It may use cash, or two accounts // __@o3b on the same statement__
```

Here's the trap in this topic. Cub recorded its insurance as an asset, but some companies debit [ti1] the whole payment to expense. [r1] Then the expense starts at [r1b] $12,000, and there's no asset at all. That's too much expense, not too little. [r2] So the adjustment runs the other way, and takes [r2b] $8,000 out. [r3] You end at [r3b] $4,000 either way. [bck] Here's that entry. [j1] [ti2] Debit [j1b] prepaid insurance for [j1c] $8,000, [j2] and credit [j2b] insurance expense for [j2c] the same amount. [j3] It moves the part that's [j3b] not used yet. [r4] And if you forget this one, income is [r4b] $8,000 too low, not too high. So first, check how the cash was recorded. [cor] One last difference. [o1] An adjusting entry [o1b] updates the timing. [o2] When a payment is in the wrong account, that's an error, and [ti3] a correcting entry [o2b] fixes it. [o3] That one may use cash, or two accounts [o3b] on the same statement.

## The whole thing on one screen (recap)

```screen
# What does the year-end entry do?
recap
- @v1 :shield-check: You paid first | @v1 Expense up, __@vv1* asset down__
- @v2 :ticket: They paid first | @v2 Revenue up, __@vv2* liability down__
- @v3 :hourglass: You owe for work done | @v3 Expense up, __@vv3* liability up__
- @v4 :party-popper: They owe you for work done | @v4 Revenue up, __@vv4* asset up__
- @v5 :projector: Equipment | @v5 Expense up, and __@vv5* a contra account up__
- @v6 :triangle-alert: Before you adjust | @v6 See __@vv6* how the cash was recorded__
```

So here's the whole thing. [v1] When you paid first, an expense goes up and [vv1] an asset goes down. [v2] When the customer paid first, revenue goes up and [vv2] a liability goes down. [v3] When you owe for work that's done, an expense goes up, and so does [vv3] a liability. [v4] When a customer owes you, revenue goes up, and so does [vv4] an asset. [v5] For equipment, the credit goes to [vv5] a contra account. [v6] And before you adjust, see [vv6] how the cash was recorded.

## Where to go next (outro)

[links] That's adjusting entries. [next] In the next video, we'll take the finished statements of a small security company, and see how each number connects to another one.
