---
number: 3.2
title: Do you materially participate? // Hours, grouping, // and real estate
subtitle: The same hours, counted two ways
bear: watering-can
voice: Reece
spoken: shine
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## 540 hours (hook)

```screen
# Can Carmen use __@ti1 her loss__?
[left 40]
image shopkeeper 1:1 w=450 | @ca Carmen
[right]
text @j1 She has __@j1b a full-time job__
text @j2 She also owns __@j2b two small businesses__
big @j3 Does she __@j3b* materially participate__ // in them?
--- @hr
# Together, she worked __@ti2 540 hours__ in them
[left 64]
table Carmen in 2026 | Her hours | Result
- @g Garden center | __@g1b 460__ | __@g2b ($60,000)__
- @f Flower shop | __@f1b 80__ | $0
- (total) @t Together | ((@ti2 540)) | ($60,000)
text @no As it stands, she is __@nob=yellow* only an investor__ in both
[right]
image hourjar 1:1 w=340
```

[ca] This is Carmen. [j1] She has [j1b] a full-time job, [j2] and she also owns [j2b] two small businesses, across the street from each other. One of them just lost money. [ti1] Can she take that loss off her salary? [j3] It depends on one thing. Does she [j3b] materially participate? That's the tax law's way of asking if she really works there. [hr] So look at her hours in 2026. [g] She worked [g1b] 460 hours in the garden center, and it lost [g2b] $60,000. [f] She worked [f1b] 80 hours in the flower shop, and it broke even. [t] That's [ti2] 540 hours, on top of her job. And the answer is still no. [no] As it stands, she's [nob] only an investor, in both of them. [title] In this video, you'll see [lines] which lines she has to get past, and how [group] treating two businesses as one can change the answer, without one more hour of work. Then we'll look at [several] hours in several businesses, [years] work from years ago, [not] whose hours count, and [estate] real estate, which has a test of its own.

## Two lines to get past (lines)

```screen
# Why does it matter if she __@ti1 works there__?
[left 42]
image silent-or-working-owner 1:1 w=500
[right]
cap @m1 If she materially participates
text @m2 The loss can come off __@m2b* any income__
cap @m3 If she doesn't, the loss is passive
text @m4 It can come off __@m4b=yellow* only passive income__
text @m5 There are seven ways to pass, // and __@m5b one is enough__
--- @two
# Neither business gets past __@ti2=yellow the 500-hour line__
svg h=560
<path d="M0 50H1300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="l5" />
<text x="1330" y="62" font-weight="500" data-at="l5" hl="l5b">500 hours</text>
<path d="M0 370H1300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="l1" />
<text x="1330" y="382" font-weight="500" data-at="l1" hl="l1b">100 hours</text>
<column x="210" y="82" width="280" height="368" class="gray" data-at="g" />
<column x="810" y="386" width="280" height="64" class="gray" data-at="f" />
<path d="M190 370H510" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="l1" />
<path d="M0 452H1300" stroke="var(--text)" stroke-width="3" />
<text class="ax" data-at="sh!" data-fx="fade" x="510" y="118">40 hours short</text>
<g data-at="g"><text x="350" y="504" text-anchor="middle" font-weight="500">Garden center</text><text class="ax" x="350" y="550" text-anchor="middle">460 hours</text></g>
<g data-at="f"><text x="950" y="504" text-anchor="middle" font-weight="500">Flower shop</text><text class="ax" x="950" y="550" text-anchor="middle">80 hours</text></g>
--- @staff
# Over 100 hours can be enough, __@ti3 if nobody did more__
stack max=1900 Carmen, in the garden center
- @e1 green 460 __@e1b 460 hours__
stack max=1900 An employee there
- @e2 gray 1900 __@e2b=yellow 1,900 hours__
text @e3 So both businesses are passive, and __@e3b=yellow* the $60,000 waits__
```

Why does it matter? [m1] If she [ti1] really works there, [m2] the loss can come off [m2b] any income that she has, so off her salary, too. [m3] If she doesn't, the loss is passive. [m4] Then it can come off [m4b] only passive income. You saw that in REG. What TCP adds is how you decide. [m5] There are seven ways to pass, [m5b] and she needs just one. [two] Most of them come down to two lines. [l5] The top one is [l5b] 500 hours a year. If you're over it, you pass, and it doesn't matter what anybody else did. [g] The garden center got 460, so it's [sh] 40 hours short. [l1] The lower line is [l1b] 100 hours. [f] The flower shop got 80, so it doesn't even reach that one. [ti2] Neither of them passes on hours alone. [staff] But the garden center is well over 100 hours. Doesn't that help? It does, [ti3] if nobody else worked more than she did. [e1] She worked [e1b] 460 hours. [e2] But one of her employees is there all week, and that's [e2b] 1,900 hours. So no. [e3] That leaves two passive businesses, [e3b] and the $60,000 has to wait.

## Two businesses, or one? (group)

```screen
# Are they __@ti0 two businesses, or one__?
[left 38]
image puzzle-fit 1:1 w=450
[right]
text @t1 The tests look at __@t1b one activity__ at a time
text @t2 She can treat two of them as one activity, // if they really __@t2b work as a unit__
big @t3 That is called __@t3b* grouping__
--- @sh
# Do the two shops __@ti1 work as a unit__?
cards h=230
- @c1 ![panda-manager] __@c1b One manager__ ;; The same bear runs both
- @c2 ![delivery-truck] __@c2b One supplier__ ;; It delivers to both
- @c3 ![payslips-sealed] __@c3b One payroll__ ;; The staff works in both
text @c4 They also have __@c4b one owner__, and they are on __@c4c one street__
--- @sum
# As one activity, they are __@ti2 over the line__
svg h=560
<path d="M0 50H1300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1330" y="62" font-weight="500">500 hours</text>
<column x="40" y="82" width="280" height="368" class="gray" />
<column x="460" y="386" width="280" height="64" class="green" />
<column x="960" y="88" width="280" height="362" class="gray" data-at="one" />
<column x="960" y="18" width="280" height="64" class="green" data-at="top" />
<path d="M940 50H1260" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="top" />
<path d="M0 452H1300" stroke="var(--text)" stroke-width="3" />
<text x="180" y="504" text-anchor="middle" font-weight="500">Garden center</text><text class="ax" x="180" y="550" text-anchor="middle">460 hours</text>
<text x="600" y="504" text-anchor="middle" font-weight="500">Flower shop</text><text class="ax" x="600" y="550" text-anchor="middle">80 hours</text>
<g data-at="tot"><text x="1100" y="504" text-anchor="middle" font-weight="500">One activity</text><text class="ax" x="1100" y="550" text-anchor="middle">540 hours</text></g>
<text data-at="ok!" data-fx="fade" x="1330" y="280" font-weight="500" hl="okb*">Not passive</text>
--- @rule
# Grouping comes with __@ti3 three rules__
[left 38]
image locked-files 1:1 w=450
[right]
list numbers
- @u1 She has to __@u1b report the group__ on her return
- @u2 She has to __@u2b keep it__ in later years ;; She can't split it up __@u2c when it suits her__
- @u3 A rental __@u3b=yellow usually can't join__ a business ;; Unless one is __@u3c tiny__, or __@u3d the owners match__
```

But who says that these are [ti0] two businesses? [t1] The tests look at [t1b] one activity at a time. [t2] And the law lets her treat two of them as one activity, if they really [t2b] work as a unit. [t3] That's called [t3b] grouping. [sh] So do these two [ti1] work as a unit? Look at what they share. [c1] [c1b] The same manager runs both. [c2] [c2b] One supplier delivers to both. [c3] They're on [c3b] one payroll, and the staff goes back and forth. [c4] And they have [c4b] the same owner, [c4c] on the same street. So that's a good case for treating them as one. [sum] Now count again. [one] It's one activity, with 460 hours in the garden center, [top] and 80 in the flower shop. [tot] That's 540 hours, and it's [ti2] over the line. [ok] So the $60,000 [okb] isn't passive anymore, and it can come off her salary. [rule] But grouping comes with [ti3] a few rules. [u1] She has to [u1b] report the new group on her return. [u2] Then she has to [u2b] keep it, year after year, unless the facts really change, or it was clearly wrong from the start. So she can't group them for the loss, and split them up [u2c] when it suits her. [u3] And a rental [u3b] usually can't join a business. It can if one of the two [u3c] is tiny next to the other, or if [u3d] each owner has the same share of both.

## Over 100 hours in each (several)

```screen
# Two are over 100 hours, and __@ti1 over 500 together__
svg h=560
<path d="M0 50H1300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1330" y="62" font-weight="500" hl="fiv">500 hours</text>
<path d="M0 370H1300" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1330" y="382" font-weight="500" hl="hun">100 hours</text>
<column x="30" y="162" width="220" height="288" class="green" data-at="a" />
<column x="350" y="314" width="220" height="136" class="green" data-at="b" />
<column x="670" y="402" width="220" height="48" class="gray" data-at="d" />
<column x="1040" y="168" width="220" height="282" class="green" data-at="tot" />
<column x="1040" y="26" width="220" height="136" class="green" data-at="tot" />
<path d="M1020 50H1280" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="tot" />
<path d="M10 370H270M330 370H590" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><path d="M1020 370H1280" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" data-at="tot" />
<path d="M0 452H1300" stroke="var(--text)" stroke-width="3" />
<g data-at="a"><text x="140" y="504" text-anchor="middle" font-weight="500">Garden center</text><text class="ax" x="140" y="550" text-anchor="middle">360 hours</text></g>
<g data-at="b"><text x="460" y="504" text-anchor="middle" font-weight="500">Flower shop</text><text class="ax" x="460" y="550" text-anchor="middle">170 hours</text></g>
<g data-at="d"><text x="780" y="504" text-anchor="middle" font-weight="500" hl="d2=yellow*">Farm stand</text><text class="ax" x="780" y="550" text-anchor="middle">60 hours</text></g>
<g data-at="tot"><text x="1150" y="504" text-anchor="middle" font-weight="500" hl="in">The first two</text><text class="ax" x="1150" y="550" text-anchor="middle">530 hours</text></g>
```

What if she hadn't grouped them, but she'd split her time in another way? [a] Say that it was 360 hours in the garden center, [b] and 170 in the flower shop. Neither one gets [fiv] to 500. But there's a test for people who work in several businesses. First, [hun] each one has to be over 100 hours. Both of these are. [tot] Then add those up, and the total has to be over 500. This is [ti1] 530. So [in] she passes in both of them, with no grouping at all. [d] Now give her a farm stand, with 60 hours. It's under the 100-hour line, so it doesn't add to the total, [d2] and it doesn't pass, either. The farm stand is passive.

## Work from earlier years (years)

```screen
# Carmen's father is __@ti1 retired__
[left 40]
image amos 1:1 w=480
[right]
text @fa He owns __@fab a hardware store__
text @fb He ran it full time __@fbb through 2021__
text @fc His hours in 2026: ((@fcb none))
big @fd Is the store __@fdb passive__ for him?
--- @back
# He needs any __@ti2 5 of the last 10 years__
cap @y1 In 2026, he looks back at 2016 through 2025
blocks @y1 10 ;; 2016 | 2025
- @y1b green 6
text @y1c He was in for __@y1d* 6 of them__, 2016 through 2021
--- @mv
# Every year, __@ti4 the 10 years move up__
table Is he still in? | The 10 years | He worked | Passive?
- In 2026 | 2016-2025 | 6 years | No
- @y2 In 2027 | 2017-2026 | __@y2b 5 years__ | __@y2c No__
- @y3 In 2028 | 2018-2027 | __@y3b 4 years__ | __@y3c=yellow* Yes__
--- @acc
# A personal service needs only __@ti3 any 3 years__
[left 62]
list
- @z1 Health, law, engineering, accounting
- @z2 And consulting, and the performing arts
cap @z3 __@z3b* Any 3 earlier years__, however long ago
blocks @z3 20 ;; 2006 | 2025
- @z4 green 3
[right]
image old-office 1:1 w=390
```

Two of the tests don't look at this year's hours at all. This is Carmen's father, and [ti1] he's retired. [fa] He owns [fab] a hardware store. [fb] He ran it full time [fbb] through 2021, and then he stopped. [fc] In 2026, he worked [fcb] no hours at all. [fd] So is it [fdb] passive for him? [back] No. If he materially participated in any [ti2] five of the last 10 years, he still passes. [y1] So count back, from 2016 through 2025. [y1b] Here are the years when he ran it. [y1c] That's [y1d] six of them, and he needs five. So for 2026, it isn't passive. [mv] But the 10 years [ti4] move up every year. [y2] In 2027, he counts from 2017, [y2b] and he still has five, [y2c] so it's still not passive. [y3] In 2028, [y3b] he has only four. [y3c] That's the year when it becomes passive. [acc] The other test is for businesses that sell personal services. [z1] That's work like health, law, engineering, and accounting, [z2] and also consulting, and the performing arts. If he'd had an accounting practice, [z3] then [ti3] any three earlier years would be enough, [z3b] no matter how long ago they were. [z4] Three years, and he's never passive in it again.

## Whose hours, and which ones (not)

```screen
# Some hours __@ti1=yellow never count__
[left 42]
image reading-is-not-working 1:1 w=500
[right]
cap This is an investor's work
list plain
- @h1 Reading the __@h1b monthly reports__
- @h2 Going over __@h2b the finances__
text @h3 It counts only if you also // __@h3b* run the place from day to day__
--- @sp
# But __@ti3 her husband's hours__ count as hers
[left 40]
image couple 1:1 w=490
[right]
table The garden center | Hours
- @i1 Carmen | __@i1b 460__
- @i2 Her husband, on weekends | __@i2b 50__
- (total) @i3 Counted for Carmen | ((@i3b 510))
--- @lp
# A limited partner can use __@ti2 only three tests__
list numbers
- @p1 More than __@p1b 500 hours__
- @p2 Any __@p2b 5 of the last 10__ years
- @p3 Any __@p3b 3 years__, in personal services
table 300 hours, and nobody worked more | Does that pass?
- @w1 The owner runs the business herself | __@w1b Yes__
- @w2 The owner is a limited partner | __@w2b=yellow* No__
```

Next, be careful about which hours you add up. Some of them [ti1] never count. [h1] Reading the [h1b] monthly reports, [h2] or going over [h2b] the finances, is what any investor does. [h3] So it doesn't count, unless you also [h3b] run the place from day to day. So check what the hours were spent on. [sp] But here's some good news for couples. [ti3] A husband's or a wife's hours count, too. [i1] Say that Carmen worked her [i1b] 460 hours, [i2] and her husband helped out there for [i2b] 50. [i3] That's [i3b] 510 hours for her, so she'd be over the line. [lp] Limited partners have it harder. Most of the seven tests are closed to them. They get [ti2] only three: [p1] the [p1b] 500 hours, [p2] the [p2b] five of the last 10 years, [p3] and the [p3b] three years in personal services. So say that somebody works 300 hours, and nobody else works more. [w1] If she runs her own business, [w1b] she passes. [w2] If she's a limited partner, [w2b] she doesn't.

## Is real estate her job? (estate)

```screen
# A rental is passive, __@ti1 unless real estate is your job__
[left 40]
image full-time-realtor 1:1 w=490
[right]
cap @be This is Bea
text @be1 She owns __@be1b an apartment building__
text @be2 She also owns a company // that __@be2b manages buildings__ for others
text @be3 Is she a __@be3b* real estate professional__?
--- @pro
# Bea has to pass __@ti2 two tests__
table Real estate has to be | Bea in 2026 | Passes?
- @s1 __@s1b Over 750 hours__ | @s1c __@s1d 900 hours__ | @s1e Yes
- @s2 __@s2b Over half__ of all her work | @s2c __@s2d 900 of 1,400__ | @s2e Yes
text @s3 Her other 500 hours are __@s3b teaching, part time__
--- @full
# What if she __@ti3 taught full time__?
stack max=2900 Teaching part time
- green 900 900 hours ;; Real estate
- gray 500 500 hours ;; Teaching
stack max=2900 Teaching full time
- @x1 gray 900 __@x1b 900 hours__ ;; Real estate
- @x2 gray 2000 __@x2b 2,000 hours__ ;; Teaching
text @x3 Now real estate is __@x3b=yellow* less than half__, so she fails
--- @step
# Then she has to pass __@ti4 in the rental, too__
[left 36]
image apartments 1:1 w=420
[right]
text @v1 She worked __@v1b 250 hours__ on her own building
text @v2 That's over 100, and __@v2b nobody did more__
text @v3 So its loss can come off __@v3b* any income__
--- @more
# Three things to know about __@ti5 those hours__
cards h=230
- @k1 ![seven-rentals] __@k1b Several rentals__ ;; She can choose to // __@k2b count them as one__
- @k3 ![wedding] __@k3b Her husband's hours__ ;; __@k4 Good for the rental__, // __@k4b=yellow not for her tests__
- @k5 ![leaving] __@k5b Hours as an employee__ ;; Only if __@k6b* she owns // over 5%__ of it
```

Now, real estate. A rental is passive, however many hours you put in, [ti1] unless real estate is your job. [be] This is Bea. [be1] She owns [be1b] an apartment building, [be2] and she also owns and runs a company that [be2b] manages buildings for other people. [be3] The question is if she's what's called [be3b] a real estate professional. [pro] There are [ti2] two tests. [s1] She has to work [s1b] more than 750 hours in real estate. [s1c] She worked [s1d] 900, [s1e] so that's a yes. [s2] And that has to be [s2b] more than half of all the work that she does. [s3] She also teaches part time, [s3b] and that's another 500 hours. [s2c] So it's [s2d] 900 of 1,400, [s2e] and that's a yes, too. [full] Now say that she [ti3] teaches full time. [x1] Nothing changes in real estate. It's still [x1b] 900 hours. [x2] But now there are [x2b] 2,000 hours of teaching, [x3] so real estate is [x3b] less than half of her work, and she fails. That's what stops most people with a full-time job. [step] And passing is only the first step. It just means that her rental isn't passive automatically. She still has to [ti4] materially participate in it, like Carmen. [v1] She worked [v1b] 250 hours on her own building. [v2] That's over 100, and [v2b] nobody worked more on it. [v3] So if the building has a loss, it can come off [v3b] any income. [more] Three more things about [ti5] those hours. [k1] If she has [k1b] several rentals, it's hard to pass in each one, so she can choose to [k2b] count them all as one. [k3] If she's married, [k3b] her husband's hours [k4] help with the rental, [k4b] but never with the first two tests. [k5] And hours [k5b] as an employee of somebody else's firm count only if she [k6b] owns more than 5% of it.

## The seven tests (recap)

```screen
# Any __@ti1 one of the seven__ is enough
table tight Look at | The test
- @r1 This year's hours | More than __@r1c* 500 hours__
- @r2 | __@r2c Nearly all__ of the work that anybody did
- @r3 | Over 100, and __@r3c nobody did more__
- @r4 | Over 100 in each of several, and __@r4c over 500 in all__
- @r5 Earlier years | Any __@r5c* 5 of the last 10__
- @r6 | Any __@r6c 3, in personal services__
- @r7 All of the facts | __@r7c Regular, continuous, substantial__, and __@r7d* over 100__
```

So here are [ti1] all seven. [r1] More than [r1c] 500 hours. [r2] [r2c] Nearly all of the work that anybody did, even if it wasn't much. [r3] More than 100 hours, and [r3c] nobody did more. [r4] Over 100 in each of several businesses, and [r4c] over 500 in all. [r5] Any [r5c] five of the last 10 years. [r6] Any [r6c] three years, in personal services. [r7] And the last one looks at all of the facts. Was the work [r7c] regular, continuous, and substantial? Even there, you need [r7d] more than 100 hours. So first decide what counts as one activity. Then go down the list.

## Where to go next (outro)

[links] So before you call somebody an investor, ask what counts as one business, and look at the years behind them. [next] In the next video, we'll take somebody with three passive activities, and net them against each other. We'll also see why renting a building to your own business doesn't help. [date] Stretch your legs first.
