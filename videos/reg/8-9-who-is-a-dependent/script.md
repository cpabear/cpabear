---
number: 8.9
title: Who is a dependent
subtitle: One table, six people, and two sets of rules
bear: pie
---

## Dinner at Grace's (hook)

```screen
# Who at this table is Grace's dependent?
svg h=550
<g><path d="M440 280 a400 130 0 1 0 800 0 a400 130 0 1 0 -800 0 z" style="fill:none;stroke:var(--text);stroke-width:4" /><circle cx="840" cy="284" r="40" style="fill:var(--tint);stroke:var(--text);stroke-width:4" /><path d="M840 244 V324 M805 264 L875 304 M875 264 L805 304" style="fill:none;stroke:var(--text);stroke-width:4" /></g>
<g data-at="g"><circle cx="494" cy="280" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="408" y="272" text-anchor="end" font-weight="500">Grace</text><text class="ax" x="408" y="320" text-anchor="end">Drives a school bus</text></g>
<g data-at="o"><circle cx="590" cy="222" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="590" y="56" text-anchor="middle" font-weight="500">Eli</text><text class="ax" x="590" y="104" text-anchor="middle">Son, 20</text></g>
<g data-at="b"><circle cx="840" cy="194" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="840" y="56" text-anchor="middle" font-weight="500">Bea</text><text class="ax" x="840" y="104" text-anchor="middle">Daughter, 22</text></g>
<g data-at="i"><circle cx="1090" cy="222" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="1090" y="56" text-anchor="middle" font-weight="500">Tess</text><text class="ax" x="1090" y="104" text-anchor="middle">Niece, 11</text></g>
<g data-at="n"><circle cx="700" cy="360" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="700" y="476" text-anchor="middle" font-weight="500">Nell</text><text class="ax" x="700" y="524" text-anchor="middle">Sister, 35</text></g>
<g data-at="f"><circle cx="980" cy="360" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="980" y="476" text-anchor="middle" font-weight="500">Frank</text><text class="ax" x="980" y="524" text-anchor="middle">Friend, 60</text></g>
<g data-at="w"><circle cx="1186" cy="280" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="1276" y="272"  font-weight="500">Walter</text><text class="ax" x="1276" y="320" >Father, 79</text></g>
```

[g] This is Grace. She drives a school bus, and on Sundays, everybody sits down to dinner. [o] There's her son, Eli, who's home from college. [b] Her daughter, Bea. [i] Her niece, Tess, [n] and Tess's mother, Nell, who's Grace's sister. [f] Frank, who's an old friend. [w] And her father, Walter. Grace buys all the food, and most of them live with her. So how many of them can she put on her tax return? [title] It's more than you might guess, and one of them isn't even family. In this video, we'll go around the table, with the two sets of rules that decide it.

## What it's worth (worth)

```screen
# A dependent opens the door to other things
table What Grace can get | From
- @a Head of household | A dependent who is a relative
- @b Child tax credit | A child under 17
- @c The $500 credit | Any other dependent
text @d A dependent can't file a **joint return**, except to get a refund
text @e And has to be a U.S. citizen or resident, or live in Canada or Mexico
```

First, why does it matter? There used to be a deduction for each dependent, and there isn't anymore. [a] But a dependent can make her head of household. [b] There's a credit for children, [c] and a smaller one for everybody else. So it's still worth a lot. And a few rules go for everyone. [d] A dependent can't file a joint return with a husband or wife, unless it's only to get a refund. [e] They have to be a U.S. citizen, or a resident, or they can live in Canada or Mexico. And Grace can't be somebody else's dependent. Everybody at this table is fine on all of that. So now, the first set of rules.

## The rules for a child (child)

```screen
# Eli passes all five tests for a child
table The test | Eli
- @c **C**lose relative | @c1 Her son
- @a **A**ge: under 19, or under 24 in school | @a1 20, and a full-time student
- @r **R**esidency: more than half the year | @r1 Away at college counts as home
- @e **E**xempt from any income limit | @e1 He earned $9,000, and it is fine
- @s **S**upport: he can't pay more than half | @s1 He pays for very little
```

This one's called a qualifying child, and there are five tests. The first letters spell cares. [c] He has to be a close relative. That's a child, a brother or a sister, or anybody who comes down from them, like a niece. A cousin isn't on the list. [c1] Eli's her son. [a] Then age. He has to be younger than Grace, and under 19, or under 24, if he's a full-time student. If he's permanently and totally disabled, any age is fine. [a1] Eli's 20, and he's in college. [r] He has to live with her for more than half the year. [r1] He's in a dorm, but that's only for school, so it counts as being at home. [e] The next one isn't really a test. There's no limit on income. [e1] He made $9,000 last summer, and it doesn't matter. [s] And he can't pay for more than half of his own support. [s1] He doesn't. So Eli's a yes.

## Two people, and one child (tess)

```screen
# Tess could go on either return
flow
- @q1 Does her mother claim her? | @n1 Yes > Nell gets her | No
- @q2 Is Grace's income higher than Nell's? ;; $61,000, and $22,000 | @n2 No > Nobody does | Yes
- (end) @q3 Grace can claim her
--- @par
# When it's two parents
table Who gets the child | <
- @par+1 First | The one the child lived with longer
- @hi If it's equal | The one with the higher income
note @sign Divorced? The claim can be signed over ;; On **Form 8332**, to the other parent
text @keep The one who signs can still be ==@keep+1.5 head of household==
```

Now Tess, who's 11. She and her mother have lived with Grace all year. Tess is a niece, she's young enough, and she lives there, so she's Grace's qualifying child. But she's Nell's, too. They can't both have her, so there's a tie to break. [q1] A parent goes first. [n1] If Nell claims her, that's the end of it. [q2] If she doesn't, then Grace can, but only if her income's higher than Nell's. [n2] If it's lower, nobody gets Tess. But Grace makes $61,000, and Nell makes $22,000, [q3] so they get to choose. What if two parents want the same child? [par] Then it's the one that the child lived with longer. [hi] If it's equal, it's the one with the higher income. [sign] And if they're divorced, the parent that the child lives with can sign the claim over to the other one, on Form 8332. That moves the child tax credit. [keep] But the parent who signed can still be head of household.

## The rules for everybody else (relative)

```screen
# Walter has an income limit
table Walter's money in 2026 | Amount | Counts?
- @a Social Security, not taxable | $17,000 | @a1 No
- @b Interest on his savings | $2,900 | @b1 Yes
eq @c $2,900 is less than | @d **the limit of $5,300**
note @e Rent would count before expenses ;; $6,000 of rent, with $5,000 of repairs, is still **$6,000**
```

Walter's 79, so he's nobody's qualifying child. For him, there's a second set of rules, called a qualifying relative. He's her father, so that part's easy. But here, there's a limit on income. In 2026, he has to have less than $5,300. [a] Walter gets $17,000 of Social Security. That sounds like far too much. But none of it is taxable, [a1] and if it isn't taxable, it doesn't count. [b] He has $2,900 of interest on his savings, [b1] and that does. [c] [d] So he's under the limit. [e] And watch out for rent. If he rented out his old house, you'd count all the rent, before any expenses. So he could make almost nothing on it, and still be over.

## Who pays for him? (support)

```screen
# Grace pays for more than half of Walter's support
stack @t max=20000 What was spent on Walter: $20,000
- @g green 12500 $12,500 ;; Grace
- @w gray 7500 $7,500 ;; Walter
table @g What counts | Amount
- @a Grace: his room, at what it would rent for | $7,000
- @b Grace: his food, and his health insurance | 5,500
- @w Walter: his clothes, and a trip | 7,500
- @s Walter: money he put in the bank | 0
--- @m
# What if nobody pays for more than half?
stack max=100 Say that three people support Walter
- @m+1 green 45 45% ;; Grace
- @m+1 green 35 35% ;; Nell
- @m+1 gray 20 20% ;; Walter himself
text @m2 Together, Grace and Nell pay ==@m2+1 more than half==
text @m3 Either one can claim him, if she paid **more than 10%** and the other agrees
```

Then there's support. Grace has to pay for more than half of it. So add up what was really spent on Walter this year. [t] It's $20,000. [g] Grace's part is his room, his food, and his health insurance. [a] For the room, don't look at her mortgage. Ask what it would rent for, and that's $7,000. [b] With the food and the insurance, she's at $12,500. [w] Walter spent $7,500 of his own money, on clothes, and on a trip. [s] He put the other $12,400 in the bank. It wasn't spent on anything, so it isn't support. $12,500 is more than half of $20,000, so Walter's a yes. [m] And what if Grace paid for 45%, and Nell paid for 35%? Nobody's over half. [m2] But together, they are. [m3] So they can agree on one of them to claim him, and that one has to have paid more than 10%.

## Three left (try)

```screen
# Which of these three is a dependent?
[left 68]
list plain
- @a **Bea**, 22, works full time, and earns $38,000.
- @b **Nell**, 35, earns $22,000.
- @c **Frank**, 60, earns nothing. Grace supports him.
text @c+3 They all lived there for the whole year
[right]
countdown
--- @done
# Only Frank
table | As a child | As a relative
- @w1 Bea | @w1a Too old | @w1b Earns too much
- @w2 Nell | @w2a Too old | @w2b Earns too much
- @w3 Frank | @w3a Not related | @w3b Yes: he lived there all year
text @h But Frank can't make her ==@h+2 head of household==
```

There are three left, so you do them. [a] Bea is 22, and she lives at home, but she has a full-time job, and earns $38,000. [b] Nell is Grace's sister, and she earns $22,000. [c] And Frank lived there all year. He has no income, and Grace pays for everything. Which of them is her dependent? Try both sets of rules on each one. [stop] Stop the video here, and work it out. [pause 8] [done] [w1] Bea's 22, and she isn't a student, [w1a] so she's too old for the first set. [w1b] And she earns far more than $5,300, so she fails the second. [w2] [w2a] It's the same for Nell, [w2b] on both. [w3] Frank isn't related, [w3a] so he can't be a qualifying child. [w3b] But the second set takes anybody who lives there all year, as part of the household. So he's a yes. [h] He just can't make her head of household, because for that, it takes a relative.

## Around the table (all)

```screen
# Four of the six
svg h=550
<g><path d="M440 280 a400 130 0 1 0 800 0 a400 130 0 1 0 -800 0 z" style="fill:none;stroke:var(--text);stroke-width:4" /><circle cx="840" cy="284" r="40" style="fill:var(--tint);stroke:var(--text);stroke-width:4" /><path d="M840 244 V324 M805 264 L875 304 M875 264 L805 304" style="fill:none;stroke:var(--text);stroke-width:4" /></g>
<g><circle cx="494" cy="280" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="408" y="272" text-anchor="end" font-weight="500">Grace</text><text class="ax" x="408" y="320" text-anchor="end">Drives a school bus</text></g>
<g data-at="o"><circle cx="590" cy="222" r="26" style="fill:var(--green);stroke:var(--text);stroke-width:4" /><text x="590" y="56" text-anchor="middle" font-weight="500">Eli</text><text class="ax" x="590" y="104" text-anchor="middle">Yes</text></g>
<g data-at="b"><circle cx="840" cy="194" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="840" y="56" text-anchor="middle" font-weight="500">Bea</text><text class="ax" x="840" y="104" text-anchor="middle">No</text></g>
<g data-at="i"><circle cx="1090" cy="222" r="26" style="fill:var(--green);stroke:var(--text);stroke-width:4" /><text x="1090" y="56" text-anchor="middle" font-weight="500">Tess</text><text class="ax" x="1090" y="104" text-anchor="middle">Yes</text></g>
<g data-at="b"><circle cx="700" cy="360" r="26" style="fill:none;stroke:var(--text);stroke-width:4" /><text x="700" y="476" text-anchor="middle" font-weight="500">Nell</text><text class="ax" x="700" y="524" text-anchor="middle">No</text></g>
<g data-at="f"><circle cx="980" cy="360" r="26" style="fill:var(--green);stroke:var(--text);stroke-width:4" /><text x="980" y="476" text-anchor="middle" font-weight="500">Frank</text><text class="ax" x="980" y="524" text-anchor="middle">Yes</text></g>
<g data-at="w"><circle cx="1186" cy="280" r="26" style="fill:var(--green);stroke:var(--text);stroke-width:4" /><text x="1276" y="272"  font-weight="500">Walter</text><text class="ax" x="1276" y="320" >Yes</text></g>
```

So let's go around again. [o] Eli's a yes. He's in college, so his age is fine, and his job doesn't matter. [b] Bea and Nell are both a no. They're too old for one set, and they earn too much for the other. [i] Tess is a yes, if Nell lets Grace claim her. [f] Frank's a yes, because he lives there all year, with no income, and Grace supports him. [w] And Walter's a yes, because he has very little taxable income, and Grace pays for most of what he needs.

## Two sets of rules (recap)

```screen
# Try the first set, and then the second
recap
- @r1 A qualifying child | @r1b Relative, age, home, own support
- @r2 Income of a qualifying child | @r2b No limit
- @r3 A qualifying relative | @r3b A relative, or lives there all year
- @r4 Income of a qualifying relative | @r4b Less than $5,300 in 2026
- @r5 Support of a qualifying relative | @r5b Grace pays more than half
```

Here are the two sets, side by side. [r1] A qualifying child is a close relative, [r1b] young enough, who lives there more than half the year, and doesn't pay for most of their own support. [r2] And their income [r2b] doesn't matter. [r3] A qualifying relative [r3b] is on a longer list of relatives, or lives there all year. [r4] Now there's an income limit, [r4b] and it counts only what's taxable. [r5] And Grace [r5b] has to pay for more than half.

## Your turn (question)

Now you try one from the book. Four relatives all lived with Lori for the whole year. The question asks for a qualifying child, so use the first set of rules. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A qualifying child can be 40
[left 44]
table | The test
- (hl@ok) @a Brother | Disabled, so any age
- @b Niece | Fails support
- @c Cousin | Fails relative
- @d Son | Fails age
[right]
answers
- @ok Her brother, 40...
- @x1 Her niece, 17... ;; She supports herself
- @x2 Her cousin, 12... ;; Cousins are not on the list
- @x3 Her son, 21... ;; Part-time school is not enough
```

It sounds strange, but it's the brother. [a] A brother is a close relative. He's 40, but he's permanently and totally disabled, so there's no age limit. [ok] And he doesn't have to be younger than Lori, either. [b] The niece is 17, so her age is fine. But she pays for more than half of her own support, [x1] and that rules her out. [c] The cousin is 12, and lives there, [x2] but a cousin isn't a close enough relative. [d] And her son is 21. He'd have to be a full-time student, [x3] and he only goes part time.

## Where to go next (outro)

So go around the table, and try both sets of rules on everybody. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with six new clients, where you work out the filing status and the dependents for each one. [next] That's everything that comes in, and everyone who's on the return. In the next video, we'll start taking things off, and get from gross income down to adjusted gross income. [date] See you there.
