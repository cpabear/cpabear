---
number: 1.4
title: The kiddie tax: // whose rate applies
subtitle: What a gift of bonds to a child really saves
bear: birthday-cake
---

## Nora's plan (hook)

```screen
# Can Nora use her son's low tax rate?
[left 44]
image parent-child 1:1 w=430
[right]
table $7,700 of bond interest | Tax for 2026
- @her Taxed to Nora, at 35% | $2,695
- @his Taxed to Theo, at 10% | $635
- (total) @save What she hopes to save | $2,060
```

Nora has a plan. She owns some bonds that pay her $7,700 of interest a year. [her] She's in the 35% bracket, so that costs her almost $2,700 of income tax. But her son Theo is 15, and he has no income at all. If the bonds were his, the interest would be taxed at 10%. [his] After his standard deduction, that's $635. [save] So she gives him the bonds, and expects to save about $2,000 a year. It's a nice idea. But plenty of parents have had it, and that's why there's a kiddie tax. [title] In this video, we'll work out what Theo really owes, and when this rule leaves a child alone. Then we'll find some gifts that work better.

## Three layers (layers)

```screen
# Only the first two layers stay low
svg h=600
<column x="0" y="426" width="260" height="84" class="gray" data-at="one" />
<column x="0" y="336" width="260" height="84" class="gray" data-at="two" />
<column x="0" y="18" width="260" height="312" class="green" data-at="three" />
<g data-at="one"><text x="320" y="482" font-weight="500">First $1,350</text><text class="ax" x="720" y="482">His standard deduction</text></g>
<g data-at="onea"><text x="1680" y="482" text-anchor="end" font-weight="500">$0</text></g>
<g data-at="two"><text x="320" y="392" font-weight="500">Next $1,350</text><text class="ax" x="720" y="392">His rate, 10%</text></g>
<g data-at="twoa"><text x="1680" y="392" text-anchor="end" font-weight="500">$135</text></g>
<g data-at="three"><text x="320" y="188" font-weight="500">Other $5,000</text><text class="ax" x="720" y="188">Nora's rate, 35%</text></g>
<g data-at="threea"><text x="1680" y="188" text-anchor="end" font-weight="500">$1,750</text></g>
<g data-at="tot"><path d="M320 528H1680" stroke="var(--text)" stroke-width="3" /><text x="320" y="586" font-weight="500">Theo's tax</text><text x="1680" y="586" text-anchor="end" font-weight="500">$1,885</text></g>
```

Here's Theo's $7,700. The tax cuts it into three layers. [one] The first $1,350 is covered by his own standard deduction, [onea] so there's no tax on it. That's all the standard deduction he gets here, because he's Nora's dependent. [two] The next $1,350 is taxed at his own rate. [twoa] At 10%, that's $135. [three] And everything above those two layers is called his net unearned income. That's $5,000, and it's taxed at Nora's rate, as if she'd never given the bonds away. [threea] At 35%, it's $1,750. [tot] So Theo owes $1,885. Nora was hoping for $635. The cutoff that you'll see in a question is those two layers together, $2,700 for 2026. Up to there, the kiddie tax doesn't touch him.

## What the gift saves (cap)

```screen
# The savings stop at $810
chart h=520 x=0..13000 y=0..1200:600 $ xt="0 No interest, 2700 Two layers, 7700 Theo now, 12000 More bonds" right=60
- @up line green 0,0 1350,472.5 2700,810
- @flat line gray 2700,810 13000,810
- @flat dot 2700,810 at=2700,985 ;; $810 at $2,700
- @dot dot 7700,810 at=7700,985 ;; $810 at $7,700
note @why After the first $2,700, his interest is taxed at her rate ;; So a bigger gift saves no more income tax
```

So how much income tax did the gift save? She'd have paid $2,695, and he pays $1,885. [dot] That's $810. Now say that she's stubborn, and wants to give him more bonds. Look at the savings as his interest goes up. [up] They climb at first, while the interest falls in those two low layers. [flat] Then at $2,700, they go flat. [why] From there on, every extra dollar is taxed at 35%, whether it's his or hers. If she gave him enough for $12,700 of interest, she'd still save $810. The kiddie tax doesn't punish the gift. It just takes away the reason to make a bigger one.

## Which children (who)

```screen
# How old is the child on December 31?
timeline 12..26
- @u span green 12.2..18 Under 18: always
- @m span gray 18..24 18, or a student to 23
- @m 18 18
- @t24 24 24
note @sup From 18 to 23, look at the child's own wages ;; @half Covered unless they're more than half of the child's support
--- @two
# It matters what kind of income it is
[left 68]
table Theo has | Whose rate?
- @gm Interest on bonds from his mother | His, and then Nora's
- @gg Interest on bonds from his grandmother | @gn His, and then Nora's
- (hl@wn) @w Pay from a summer job | @wn Always his
[right]
image option-shares 1:1 w=360
```

Which children does this reach? Look at the age on the last day of the year. [u] Under 18, it always applies. It doesn't matter how much the child earns. [m] At 18, or from 19 through 23 for a full-time student, there's one more test. [sup] You look at the child's wages. [half] If they're more than half of the child's own support, the kiddie tax lets go. [t24] At 24, it's over for everyone. There are two smaller conditions, too. At least one parent has to be living, and the child can't file a joint return. [two] Next, what kind of income is it? [gm] The bonds that Nora gave him go through the three layers. [gg] What if they'd come from his grandmother? [gn] It's just the same. The rule doesn't ask who gave them, so it's still Nora's rate, not the grandmother's. [w] But say that Theo spends the summer scooping ice cream. [wn] That pay is always taxed at his own rates. Only unearned income gets hers, like interest, dividends, and capital gains.

## The parent's election (elect)

```screen
# Nora can put it on her own return
[left 70]
table | Theo files | Nora elects
- @f Form | @f1 8615, on his return | @f2 8814, on hers
- @x Tax | @x1 $1,885 | @x2 $1,885
- @g Nora's AGI | @g1 No change | ==@g2 Up by $5,000==
[right]
image roth-trad-buckets 1:1 w=340
--- @when
# The child's return has to be a simple one
[left 50]
note @a1 Under 19 ;; Or under 24, if a full-time student
note @a2 Only interest and dividends ;; No wages, and no sales of stock
[right]
note @a3 Between $1,350 and $13,500 ;; For 2026
note @a4 Nothing paid in ;; No withholding or estimated tax
image w2 1:1 w=280
```

Who files all this? [f] [f1] Normally, it's Theo. He files his own return, with Form 8615. [f2] But Nora can elect to put his interest on her return, with Form 8814, and then he doesn't have to file. [x] [x1] [x2] The tax comes out the same. She adds the top $5,000 to her income, and pays the $135 for the middle layer. So is it free? [g] [g1] Not quite. [g2] That $5,000 goes into her adjusted gross income. If she has deductions or credits that shrink as her income grows, she could lose some of them. And if Theo had qualified dividends, the middle layer might've been taxed at 0% on his return. On hers, it's always 10%. [when] She can't always choose this, either. [a1] The child has to be under 19, or under 24 as a full-time student. [a2] The only income can be interest and dividends, so one paycheck rules it out. [a3] The total has to be more than $1,350, and less than $13,500. [a4] And no tax can have been withheld or prepaid in the child's name.

## Gifts that work (better)

```screen
# Give something that pays nothing yet
cards h=180
- @g ![pay-stubs] :sprout: Growth stock ;; Sold when he's older
- @m ![weigh-dates] :landmark: Tax-exempt bonds ;; No taxable interest
- @p ![two-forms] :graduation-cap: A 529 plan ;; Nothing taxed inside
text @why The kiddie tax only reaches ==@why+1.5 this year's income==
```

So what should Nora give him? Think about what the rule can reach. [why] It only taxes the income that the child has this year. So the trick is to give something that doesn't pay any. [g] Growth stock is the classic one. It pays little or no dividend, and there's no gain until Theo sells. If he waits until the kiddie tax is behind him, the gain is taxed at his own rates. [m] Tax-exempt bonds work, too, because there's no taxable interest to split into layers. [p] And a 529 plan or a Trump account keeps the income inside. While the money stays in there, the kiddie tax has nothing to look at. But if the stock is sold while he's 16, that gain is unearned income, and it goes right through the same three layers.

## The whole thing (recap)

```screen
# Ask these before you pick a rate
[left 66]
recap
- @r1 The child's age | @r1b Under 18, or up to 23 with a test
- @r2 The kind of income | @r2b Wages always get the child's rates
- @r3 First $1,350 | @r3b No tax
- @r4 Next $1,350 | @r4b The child's rate
- @r5 The rest | @r5b The parent's rate
[right]
image tax-return 1:1 w=360
```

So when a child has investment income, take it in this order. [r1] [r1b] Check the age on December 31. [r2] [r2b] Set the wages aside, because they get the child's own rates. [r3] [r3b] Then the first $1,350 is free, [r4] [r4b] the next $1,350 is at the child's rate, [r5] [r5b] and the rest is at the parent's. Those are the 2026 amounts. For 2027, each layer is $1,400, so the cutoff is $2,800. A question will give you the amount, so what you need to remember is the order.

## One from the book (question)

Try this one from the chapter. It's another parent and child, for 2026, and the interest is a lot smaller. Before you reach for a rate, count how many layers it fills. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The $2,500 never reaches the third layer
[left 50]
table $2,500 of interest | Tax
- @a First $1,350 | $0
- (hl@b) @b Next $1,150, at 10% | 115
- @c Above $2,700 | None
- (total) @d The child's tax | $115
[right]
answers
- @x0 $0 ;; Uses the full $16,100 deduction
- @ok $115
- @x250 $250 ;; Leaves out the $1,350
- @x368 $368 ;; Uses the parent's rate
```

[a] The first $1,350 is covered. [b] That leaves $1,150, and it all fits in the second layer. So it's taxed at the child's own rate, 10%. [c] Nothing gets past $2,700, so the parent's rate never comes up. [d] [ok] The tax is $115. Now look at the traps. [x0] Zero comes from giving the child the whole standard deduction of a single adult. A dependent with only interest gets just $1,350. [x250] $250 forgets that deduction, and taxes all $2,500. [x368] And $368 is the one that catches people who've just learned about the kiddie tax. It uses the parent's 32%, but there's nothing in the third layer to use it on.

## Where to go next (outro)

So Nora's gift saves her $810, not $2,000. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that works through the kiddie tax with a 529 plan. [next] In the next video, somebody moves overseas for work, and a big part of the salary isn't taxed here at all. But the rest of it gets a surprise. [date] See you there.
