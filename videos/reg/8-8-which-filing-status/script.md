---
number: 8.8
title: Which filing status
subtitle: A few questions, and four families
bear: idea
---

## One day in December (hook)

```screen
[left 44]
image bakery 4:3 ;; A bear in a baker's apron and a cub with a school bag, sharing a bun outside a small bakery on a winter morning
[right]
# What is Dina's filing status?
table
- @a Divorced on | December 18, 2026
- @b Married for | Most of the year
- @c Her son, Sami | 9, and lives with her
```

Dina has a bakery, and a son named Sami, who's 9. [a] On December 18, 2026, her divorce became final. [b] So she was married for almost the whole year. [c] Sami lives with her. Now it's time to do her taxes, and the first thing on the return is a box to check. Is she married? Is she single? Or is it something else? [title] It matters more than you'd think. In this video, we'll go through the questions in the right order, for Dina and for three other families.

## What it is worth (worth)

```screen
# The status sets how much is tax free
columns h=430 $
- @j Married, jointly | 32200
- @q Surviving spouse | 32200
- @h green Head of household | 24150
- @s Single | 16100
- @m Married, separately | 16100
text @n Standard deduction for 2026. The brackets run in the same order.
```

There are five of them, and they aren't worth the same. This is the standard deduction for 2026. [n] The tax brackets run in the same order. [j] A married couple who file together get the most. [q] A surviving spouse gets that, too, for a while after a husband or wife dies. [h] Then there's head of household, [s] and then single. [m] At the end is married, filing separately. It looks the same as single, but it gives up a long list of other things, like the credits for college. So if somebody fits more than one, use the one that's farthest to the left.

## The questions, in order (order)

```screen
# If they were married on December 31
flow
- @a3 Are they filing together? | @a4 Yes > Married, filing jointly | No
- @a5 Was the other one gone for the last six months? | @a6 No > Married, filing separately | Yes
- (end) @a7 It may be head of household
--- @b
# If they were not
flow
- @b1 Did a husband or wife die in the last two years? ;; With a child still at home | @b2 Yes > Surviving spouse | No
- @b3 Does she keep up a home for a relative? | @b4 Yes > Head of household | No
- (end) @b5 Single
```

So here are the questions. Start with December 31. Only that one day counts, and whatever's true then is true for the whole year. If they were married, [a3] are they filing together? [a4] Then that's the answer. [a5] If they aren't, was the other one out of the house for the last six months? [a6] If not, it's married, filing separately. [a7] If so, it might be head of household. We'll come to that. [b] Now say that they weren't married. [b1] Did a husband or wife die in the last two years, with a child still at home? [b2] That's a surviving spouse. [b3] If not, does she keep up a home for a relative? [b4] Then it's head of household. [b5] And if it's none of those, she's single.

## Dina and Sami (dina)

```screen
# Dina pays more than half, so she is head of household
text @f On December 31, she was ==@f+0.5 not married==
[left 58]
table Their home in 2026 | Cost
- @a Rent and utilities | $17,400
- @b Food they eat at home | 6,600
- (total) @c To keep up the home | $24,000
- @d Dina pays | $14,000
[right]
note @e Leave these out
list plain
- @e1 Clothes
- @e2 School
- @e3 Doctors
- @e4 Vacations
```

Let's take Dina. Her divorce was final on December 18, so on December 31, [f] she wasn't married. It doesn't matter that she was for most of the year. Nobody died, so go on to the last question. Does she keep up a home for a relative? Sami lived with her all year, and it only takes more than half. But she also has to pay more than half of what the home costs. [a] Their rent and utilities came to $17,400. [b] The food that they ate at home was $6,600. [c] That's $24,000. [d] Dina paid $14,000 of it, and Sami's father paid the rest. Half would be $12,000, so she's over. She's head of household. [e] Be careful with the list. A question will throw in other things that she pays for, like [e1] clothes, [e2] school, [e3] doctors, [e4] and vacations. Those aren't part of the home.

## Arlo and his daughter (arlo)

```screen
# Arlo keeps the joint rates for two more years
timeline 2025..2029 pad=20
- @t0 2025.4 May 2025 ;; His wife dies
- @y2 2026 2026
- @y3 2028 2028
- @y1 span gray 2025..2026 Joint return
- @y2 span green 2026..2028 Surviving spouse
- @y3 span gray 2028..2029 Head of household
list tight
- @c1 He has not remarried
- @c2 His dependent child lives with him, all year
- @c3 He pays more than half the cost of the home
```

Next is Arlo. [t0] His wife died in May of 2025, and he has a daughter, who's 6. For 2025, he was still treated as married, [y1] so he filed one last joint return. In 2026, he isn't married. [y2] But for two more years, he can file as a qualifying surviving spouse, and use the same brackets and the same standard deduction as a couple. [c1] It stops if he gets married again. [c2] And his daughter has to live with him all year, not just half of it. She has to be his child, or a stepchild. If it were his mother at home, he wouldn't get this one. [c3] And he has to pay more than half of what the home costs. [y3] In 2028, the two years are over. If she's still at home then, he's head of household.

## Gwen, who's still married (gwen)

```screen
# Gwen is married, but she can file as if she isn't
timeline 0..12 pad=60
- @m 3.3 April 10 ;; Her husband moves out
- @j 6 July 1
- @s span green 6..12 He cannot live there at all
list tight
- @g1 She files a return of her own
- @g2 She pays more than half the cost of the home
- @g3 Her child lives there more than half the year
text @n What if he left on August 15? ==@n2 Married, filing separately==
```

Then there's Gwen. She and her husband have split up, but no court has divorced them, or legally separated them, so she's still married. And he won't sign a joint return. So she's stuck with married, filing separately, and that's the worst one. Unless she can be treated as if she weren't married. [m] He moved out on April 10. [j] The line is July 1. [s] He can't have lived in the home at any time in the last six months of the year. He was long gone. [g1] She files a return of her own. [g2] She pays more than half of what the home costs. [g3] And their daughter lived there for more than half the year, and she's Gwen's dependent. So Gwen is head of household. Now change one date. [n] Say he moved out on August 15. He was there in July, so it doesn't work. [n2] She's married, filing separately.

## Toby lives alone (toby)

```screen
# A parent can count without living there
table Whose home does Toby keep up? | Does it count?
- (hl@a1) @a His father's apartment, across town | @a1 Yes
- @b A friend who lives with him, and has no income | @b1 No
- @c His uncle, 60, who earns $45,000 and lives with him | @c1 No
text @d It takes ==@d+0.4 both==: a relative, and a dependent
```

The last one is Toby. He's never been married, and he lives alone. So he's single, right? [a] Well, his father has an apartment across town. He's 80, he's Toby's dependent, and Toby pays more than half of what that home costs. [a1] That's enough. A parent is the one person who doesn't have to live with you. So Toby is head of household. For anybody else, it's harder. [b] Say a friend lives with Toby all year, and Toby supports him. The friend could even be his dependent. [b1] But he isn't a relative, so it doesn't count. [c] And say his uncle lives with him, and earns $45,000. An uncle's a relative. [c1] But that's too much for him to be Toby's dependent, so that doesn't count, either. [d] It takes both. Your own child is easier, as you'll see in the next video.

## Three more (try)

```screen
# Which status for each of them?
[left 66]
list plain
- @a **Ada**'s husband moved out on September 1, and won't file jointly. Their son, 7, lives with her.
- @b **Ben**'s wife died in March. He has no children, and has not remarried.
- @c **Cora** has never married. She supports her boyfriend, who lives with her.
[right]
countdown
--- @done
# Separately, jointly, and single
table | Filing status | Why
- @w1 Ada | Married, separately | He was there in July and August
- @w2 Ben | Married, jointly | His wife died during the year
- @w3 Cora | Single | A boyfriend is not a relative
```

Now you try three, for 2026. [a] Ada's husband moved out on September 1. They aren't divorced, and he won't sign a joint return. Their son lives with her. [b] Ben's wife died in March. He doesn't have any children, and he hasn't remarried. [c] Cora's never been married. Her boyfriend lived with her all year, with no income, and she supports him. What's the best status that each of them can use? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] Ada is married, filing separately. Her husband was in the house in July and August. [w2] Ben can still file jointly. His wife died this year, so he counts as married, and you don't need a child for that. That only matters next year. [w3] And Cora is single. Her boyfriend may well be her dependent, but he isn't a relative.

## In this order (recap)

```screen
# December 31, and then these
recap
- @r1 Married, and filing together | @r1b Joint, even if one died this year
- @r2 Married, but six months apart | @r2b Head of household, with a child
- @r3 Married, and anything else | @r3b Separately
- @r4 Widowed in the last two years | @r4b Surviving spouse, with a child
- @r5 Not married, with a relative | @r5b Head of household
```

Here's the order. [r1] If they're married, and they file together, [r1b] it's a joint return, even if one of them died this year. [r2] If they're married, but they've been apart for the last six months, [r2b] it can be head of household, with a child at home. [r3] If not, [r3b] it's separately. [r4] If somebody lost a husband or wife in the last two years, and has a child at home, [r4b] it's a surviving spouse. [r5] If they aren't married, and they keep up a home for a relative who's a dependent, [r5b] it's head of household. And everybody else is single.

## Your turn (question)

Now you try one from the book. Pat isn't married, and she keeps up a home. The question gives you four people, and only one of them makes her head of household. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Her mother does not have to live there
[left 48]
table | Relative? | Dependent?
- @a Friend | No | Yes
- @b Brother | Yes | No
- @c Daughter | Yes | No
- (hl@ok) @d Mother | Yes | Yes
[right]
answers
- @ok Her dependent mother...
- @x1 A friend who lived with Pat... ;; Not a relative
- @x2 Her brother, 30... ;; Earns too much
- @x3 Her daughter, 22... ;; Files a joint return
```

Ask two things about each one. Is it a relative, and is it a dependent? [a] The friend's a dependent, [x1] but not a relative. [b] The brother's a relative, but he earned $40,000. [x2] That's too much for him to be her dependent. [c] The daughter files a joint return with her husband, [x3] so she can't be Pat's dependent, either. [d] Her mother is both. She lives in a nursing home, and that's fine, because Pat pays for it, [ok] and a parent doesn't have to live with her.

## Where to go next (outro)

So start with December 31, and go down the list. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with three more households to work out. [next] You've heard the word dependent all the way through this one. In the next video, we'll sit down to dinner with a big family, and find out who is one, and who isn't. [date] See you there.
