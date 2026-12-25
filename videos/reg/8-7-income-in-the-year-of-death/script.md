---
number: 8.7
title: The final return: // income in the year of death
subtitle: One year, cut in two
bear: sitting-cross-legged
---

## The last paycheck (hook)

```screen
[left 46]
image ferry-captain 4:3 ;; An older bear in a captain's hat, at the wheel of a small ferry, with the shore behind
[right]
# Whose income is his last paycheck?
table
- @s He starts the year | January 1
- @d He dies | August 20
- @p His last paycheck comes | August 31
- @a The amount | $2,400
```

Otis was the captain of a ferry. [s] He worked through the winter, the spring, and most of the summer. [d] Then, on August 20, he died. He was 61. [p] Eleven days later, his last paycheck came. [a] It was $2,400, for the days that he'd worked that week. He earned it, but he never got it. So whose income is it? His? His wife's? Does anybody owe tax on it at all? [title] Those questions come up in a lot of families, and on this exam. In this video, we'll go through what came in that year, and send each amount to the right return.

## Cut the year at August 20 (cut)

```screen
# His last return stops on the day he died
timeline 0..12 pad=90
- @s 0 January 1
- @d 7.65 August 20
- @e 12 December 31
- @his span green 0..7.65 Otis's final return
- @est span gray 7.65..12 His estate, or his family
table Did Otis have it by August 20? | Then it goes on
- @y Yes | @y1 His final return
- @n No | @n1 The return of whoever gets it
```

Even after somebody dies, there's one last Form 1040 to file. [s] It starts on January 1, like any other. [d] And it stops on the day that they died. [his] So this one covers January 1 to August 20. [est] Whatever comes in after that, [e] through the end of the year, belongs to somebody else. It might be his estate, which is a taxpayer of its own. It might be his wife, or his daughter. So for each amount, there's one question. Did Otis have it by August 20? [y] If he did, [y1] it's on his final return. [n] If he didn't, [n1] it's taxed to whoever gets it. Notice that we're not asking when he earned it. Like most people, he was on the cash method.

## What he had (before)

```screen
# His final return shows $61,200
[left 58]
doc Final Form 1040 ;; Otis, to August 20, 2026
- @a Salary paid to him | 58,000
- @b Dividends, July 1 | 1,200
- @c Safety bonus, not picked up | 2,000
- (total) (hl@t+0.8) @t Income | 61,200
[right]
note @w Why is the bonus in? ;; The check was ready on August 14. He could have had it.
```

So let's start with his own return. [a] By August 20, the ferry company had paid him $58,000. [b] He got $1,200 of dividends in July. [c] Then there's a bonus of $2,000. The check was waiting for him at the office on August 14, and he never went to get it. Did he have it? [w] For tax, yes. You saw this in the last video. If the money's there, and he can take it, then it's his. [t] So his final return shows $61,200.

## What came later (after)

```screen
# The rest is taxed to whoever receives it
table What came after August 20 | Amount | Taxed to
- @a Last paycheck | $2,400 | @a1 His estate
- @b Interest he had earned by August 20 | $300 | @b1 His estate
- @c Withdrawn from his IRA in December | $10,000 | @c1 His daughter
- @d Life insurance | $200,000 | @d1 Nobody
note @n Income in respect of a decedent ;; He earned it, and somebody else ==@n+2 receives it==
```

Now for what came after. [a] The last paycheck goes to his estate, [a1] so his estate pays the tax. [b] His bank adds $300 of interest at the end of September. He'd earned it all by August 20, but he never got it, [b1] so that's the estate's, too. [c] He left his IRA to his daughter, Joan. In December, she takes $10,000 out, [c1] and it's income to her. If she'd left it there, there'd be no tax yet. [d] And there's $200,000 of life insurance, for his wife. [d1] You know this one. It isn't income to anybody. [n] The first three have a long name. It's income in respect of a decedent. All that means is that he earned it, and somebody else receives it.

## It doesn't get a new basis (basis)

```screen
# Stock starts fresh, but his pay does not
table | His stock | His IRA
- @a What had been taxed already | @a1 $5,000 | @a2 $0
- @b Worth on August 20 | @b1 $12,000 | @b2 $80,000
- @c Basis for his family | @c1 $12,000 | @c2 $0
- (total) @d Taxed later | @d1 Above $12,000 | @d2 All $80,000
text @k The IRA is taxed to Joan just as it would have been to ==@k+3 Otis==
```

Here's where people mix up two rules. Otis also left some stock. [a] [a1] He'd paid $5,000 for it, [b] and [b1] it was worth $12,000 when he died. You may remember that inherited property gets a new basis. [c] [c1] So for his family, it's $12,000. All the growth while he was alive is never taxed. [d] [d1] So does his IRA work that way? It was worth [b2] $80,000. [a2] But that money had never been taxed at all. If it got a new basis, nobody would ever pay. [c2] So it doesn't. [d2] All $80,000 is taxed, as it comes out. The same goes for the paycheck, and for the interest. [k] And it's the same kind of income that it would've been for Otis. His pay is still ordinary income, no matter who gets it.

## One return for both of them (joint)

```screen
# Rita can still file with him for 2026
stack @all max=106200 Their joint return: $106,200
- @o green 61200 $61,200 ;; Otis, to August 20
- @r gray 45000 $45,000 ;; Rita, all year
table What the couple gets for 2026 | <
- @f1 Tax brackets | <For a joint return
- @f2 Standard deduction | <The whole amount
--- @two
# But first, ask two questions
flow
- @q1 Did she marry again by December 31? | @n1 Yes > No joint return with Otis | No
- @q2 Is there an executor by the due date? | @n2 No > She can file it by herself
- (end) @q3 The executor decides if Otis joins
```

Otis was married. So does his wife, Rita, have to file as a single person now? Not for 2026. If your husband or wife dies during the year, you're treated as married for that year. [all] So they can still file one joint return, [o] with his income up to August 20, [r] and hers for the whole year. She's a teacher, and she made $45,000. [f1] They get the brackets for a joint return, [f2] and the whole standard deduction. Nothing gets cut down because he died in August. [two] But there are two things to check. [q1] Did she marry somebody else before the end of the year? [n1] If she did, she files with the new husband, and Otis's return is married, filing separately. [q2] If she didn't, is there an executor? [q3] If so, the executor decides if Otis joins in. [n2] And if nobody's been appointed by the due date, she can go ahead and file it herself.

## Work out Cal's (try)

```screen
# What goes on Cal's final return?
[left 66]
table tight
- @a Pay he received by October 5 | $70,000
- @b Rent check he got October 2, and never cashed | $1,500
- @c Interest added to his account September 30 | $400
- @d Last paycheck, on October 15 | $3,000
- @e Life insurance, to his sister | $50,000
[right]
countdown
--- @done
# Cal's final return shows $71,900
table | Final return | Estate
- @w1 Pay by October 5 | $70,000 | 0
- @w2 Rent check | 1,500 | 0
- @w3 Interest | 400 | 0
- @w4 Last paycheck | 0 | $3,000
- (total) @w5 Income | $71,900 | $3,000
```

Your turn. Cal was a chef, and he was single. He died on October 5, 2026. [a] He'd been paid $70,000 by then. [b] There was a check on his desk for some rent. [c] His bank had added some interest on September 30. [d] His last paycheck came on October 15. [e] And his sister got his life insurance. How much income goes on his final return? [stop] Stop the video here, and work it out. [pause 8] [done] For each one, ask if he had it by October 5. [w1] His pay is in. [w2] The rent check is in. He had it, even if he hadn't cashed it. [w3] The interest is in, because it was already in his account. [w4] The last paycheck came too late, so that's the estate's. And the life insurance isn't income to anyone. [w5] So his final return shows $71,900.

## The questions to ask (recap)

```screen
# Did they have it by that day?
recap
- @r1 Received, or there for the taking | @r1b On the final return
- @r2 Earned, but it came later | @r2b Taxed to whoever receives it
- @r3 Its basis | @r3b No new basis, unlike stock
- @r4 Life insurance | @r4b Not income
- @r5 A joint return for that year | @r5b His part of the year, and all of hers
```

So here's how to sort the year out. [r1] If they had it, or could've had it, [r1b] it's on the final return. [r2] If it came later, [r2b] it's taxed to whoever receives it. [r3] That kind of income [r3b] doesn't get a new basis, the way that stock does. [r4] Life insurance [r4b] isn't income. [r5] And if they were married, there can be one more joint return, [r5b] with part of the year for one of them, and all of it for the other.

## Your turn (question)

Now you try one from the book. Abe died on June 30, and Nell wants to know what she can file. There are four statements about her return, and only one is true. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The joint return has $80,000 on it
[left 46]
table The joint return | Wages
- @a Abe, to June 30 | $30,000
- @b Nell, all year | 50,000
- (total) @c Total | $80,000
text @d No executor? She files it herself.
[right]
answers
- @ok A joint return reports Abe's $30,000...
- @x1 Nell must file as a qualifying... ;; That starts the year after
- @x2 Nell may file jointly only if... ;; Not if nobody was appointed
- @x3 A joint return reports both spouses'... ;; Only his stops on June 30
```

Nell hasn't remarried, so for 2026, she can file jointly. [a] The return has Abe's income up to June 30, which is $30,000. [b] And it has hers for the whole year, which is $50,000. [c] That makes $80,000, [ok] so that's the true one. [x1] A qualifying surviving spouse is a real status, but it doesn't start until the year after. [x2] She doesn't need an executor. [d] Nobody was appointed by the due date, so she can file it herself. [x3] And only Abe's income stops on June 30. Nell kept on working.

## Where to go next (outro)

So cut the year on that day, and ask what they already had. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort out a couple's last year together. [next] What about the year after that? And what if there's a divorce, or a mother in a nursing home? In the next video, we'll find the right filing status for four families. [date] See you there.
