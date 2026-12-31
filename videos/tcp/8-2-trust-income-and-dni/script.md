---
number: 8.2
title: From accounting income // to DNI
subtitle: Five lines, and three columns
bear: calculator
links: Trusts: the chapter, its practice questions, and a simulation
---

## A check for $55,000 (hook)

```screen
[left 42]
image check 1:1 w=430
[right]
# How much of Clara's $55,000 check is taxable?
doc The trust's year ;; Black Bear Bank, trustee
- @int Taxable interest | $30,000
- @div Dividends | 18,000
- @ex Tax-exempt interest | 12,000
- @gain Gain on bonds sold | 20,000
- @fee Trustee's fee | (10,000)
```

Ruth's trust has had a busy year. The bank sold some of the bonds, and spread the money around. Here's what came in. [int] Interest, [div] dividends, [ex] and interest on city bonds, which is tax-exempt. [gain] There was a gain on the bonds that it sold. [fee] And the bank took its fee. Then it sent Ruth's sister, Clara, a check for $55,000. How much of that is she taxed on? It isn't all of it. [title] The number that decides is called distributable net income, or DNI. In this video, we'll run those five lines through three columns, and you'll see what Clara reports, and what's left for the trust.

## Whose money is it? (income)

```screen
# The first column asks whose money it is
svg h=566
<path d="M0 402H1680" stroke="var(--text)" stroke-width="3" />
<column x="0" y="250" width="230" height="150" class="green" data-at="i1" />
<text data-at="i1+0.4" x="262" y="338">$30,000 taxable interest</text>
<column x="0" y="154" width="230" height="90" class="green" data-at="i2" />
<text data-at="i2+0.4" x="262" y="212">$18,000 dividends</text>
<column x="0" y="88" width="230" height="60" class="green" data-at="i3" />
<text data-at="i3+0.4" x="262" y="131">$12,000 tax-exempt interest</text>
<column x="900" y="300" width="230" height="100" class="gray" data-at="i4" />
<text data-at="i4+0.4" x="1162" y="363">$20,000 gain on bonds</text>
<g data-at="c"><text x="0" y="454" font-weight="500">Clara's side, now</text><text class="ax" x="0" y="502">Accounting income</text></g>
<g data-at="l"><text x="900" y="454" font-weight="500">Louis's side, later</text><text class="ax" x="900" y="502">Corpus</text></g>
<text data-at="tot" x="0" y="552">$55,000 after half the fee</text>
<text data-at="tot2" x="900" y="552">$15,000 after half the fee</text>
```

The first column isn't about tax at all. It asks whose money this is. [c] Some of it is Clara's, for this year, and that's called accounting income. [l] The rest stays in the trust for Louis, who gets the property later. That's the corpus. The trust agreement decides, and where it doesn't say, state law does. [i1] The interest is Clara's, [i2] and so are the dividends. [i3] So is the tax-exempt interest. It isn't taxable, but it's still money that came in. [i4] The gain goes to Louis's side, because it came from selling what's in the trust. If the trust got a stock dividend, that would, too. And in this trust, each side pays half of the bank's fee. [tot2] So Louis's side ends up with $15,000, [tot] and Clara's with $55,000. The agreement says that all of hers has to go out every year, and that's her check.

## A limit (dni)

```screen
# DNI is a limit on what Clara reports
table | Accounting income | DNI
- @d1 Taxable interest | $30,000 | $30,000
- Dividends | 18,000 | 18,000
- Tax-exempt interest | 12,000 | 12,000
- @d4 Gain on bonds sold | 0 | 0
- @d5 Trustee's fee | (5,000) | ==@d6 (10,000)==
- (total) @dt Total | $55,000 | $50,000
```

The second column is DNI. Think of it as a limit. It's the most that Clara can be taxed on, and it's the most that the trust can deduct for paying her. You build it from the same five lines. [d1] The first three don't change. [d4] The gain stays out again, because Clara never gets it. [d5] And then there's the fee. Before, we only took off Clara's half. [d6] For DNI, the whole $10,000 comes off, no matter which side paid it. [dt] So DNI is $50,000, and that's $5,000 less than her check.

## The long way around (route)

```screen
# The third column: taxable income
[left 68]
table Before any deduction for paying Clara | Amount
- @t1 Taxable interest and dividends | $48,000
- @t4 Gain on bonds sold | 20,000
- @t5 Fee, without the tax-exempt part | ==@t5b (8,000)==
- @t6 Exemption | (300)
- (total) @tt Taxable income so far | $59,700
[right]
image banker 1:1 w=360
--- @walk
# Three steps from there to DNI
[left 68]
bridge h=440 $
- @walk (start) Taxable income // so far | 59700
- @w1 Exemption | +300
- @w2 Tax-exempt // interest | +10000
- @w3 Gain | -20000
- @w4 (total) DNI | 50000
small @net Tax-exempt interest of $12,000, less its $2,000 of the fee
[right]
image will 1:1 w=370
```

On the exam, you'll often have to take a longer road. It starts with the trust's taxable income, before it deducts anything for Clara. So that's our third column. [t1] The interest and dividends come to $48,000. The tax-exempt interest is left out. [t4] The gain is in, since somebody has to be taxed on it. [t5] Now the fee. Of the $60,000 on Clara's side, a fifth was tax-exempt. So a fifth of the fee goes with it, and that part isn't deductible. [t5b] That leaves $8,000. The exam will give you that split, or the numbers to work it out. [t6] The exemption is $300, since all of the income has to go out. [tt] So taxable income is $59,700, so far. [walk] To turn that into DNI, take three steps. [w1] Put the exemption back. [w2] Add the tax-exempt interest, [net] less the $2,000 of the fee that goes with it. So that's $10,000. [w3] And take the gain out. [w4] It's $50,000 again, the same as before.

## What the trust deducts (deduct)

```screen
# Two limits on the trust's deduction
[left 56]
table Paying Clara | Amount
- @p What it has to pay her | $55,000
- @q The part over DNI | (5,000)
- @r The tax-exempt interest | (10,000)
- (total) @s Its deduction | $40,000
[right]
cap @tr What is left in the trust
text $59,700 - $40,000
text @tr2 ==$19,700== of taxable income
small @why The $20,000 gain, less the $300 exemption
image estate 1:1 w=280
```

Now we can tax everybody. The trust gets a deduction for what it pays out. [p] It had to pay Clara $55,000. [q] But the deduction can't be more than DNI, so $5,000 of that doesn't count. [r] Then there's the step that people forget. Of the $50,000 that's left, $10,000 is tax-exempt interest. The trust was never taxed on it, so it doesn't get to deduct it. [s] The deduction is $40,000. [tr] Take that off of the $59,700, [tr2] and the trust is taxed on $19,700. [why] Now look at what that is. It's the $20,000 gain, less the $300 exemption. That's a good way to check your work. When all of the income goes out, the gain is what's left behind.

## Clara's check (clara)

```screen
# Clara's check has three parts
stack max=55 Paid to Clara: $55,000
- @a green 40 $40,000 ;; Taxable
- @b gray 10 $10,000 ;; Tax-exempt
- @c gray 5 $5,000 ;; Over DNI
table @who What each one reports | Taxable income
- @o1 Clara | $40,000
- @o2 The trust | 19,700
```

And here's the answer for Clara. [a] $40,000 of her check is taxable. It's the same $40,000 that the trust just deducted. [b] $10,000 is tax-exempt, and it stays tax-exempt in her hands. [c] And the last $5,000 isn't taxed at all, because it's more than DNI. It's the half of the fee that Louis's side paid. That half brought DNI down, but it didn't make her check any smaller. [who] So on their two returns, [o1] it's $40,000 for her, [o2] and $19,700 for the trust.

## When the gain goes out (gains)

```screen
# Leave the gain in DNI if it goes to a beneficiary
[left 64]
list numbers
- @h1 The agreement says that gains are income
- @h2 The trustee may pay out the gain, and does
- @h3 The trust ends, and everything goes out
text @g1 Then the beneficiary is taxed on it, and ==@g1+3 it is still a capital gain==
[right]
image paper-mill 1:1 w=380
```

There's one thing left to watch for. We kept the gain out of DNI because Clara never got it. But what if she did? Then the gain belongs in DNI. That can happen in three ways. [h1] The agreement could say that gains are income. [h2] Or they're corpus, but the agreement lets the trustee pay them out, and the trustee really does. [h3] Or the trust ends, and everything in it goes out. [g1] Then the person who gets the gain is taxed on it, and it's still a capital gain on their return. So don't subtract the gain out of habit. Read what the agreement says first.

## Three columns (recap)

```screen
# One year, three columns
table | Accounting income | DNI | Taxable income
- @a1 Taxable interest and dividends | $48,000 | $48,000 | $48,000
- @a3 Tax-exempt interest | 12,000 | 12,000 | 0
- @a4 Gain on bonds sold | 0 | 0 | 20,000
- @a5 Trustee's fee | (5,000) | (10,000) | (8,000)
- @a6 Exemption | 0 | 0 | (300)
- @a7 Deduction for paying Clara | 0 | 0 | (40,000)
- (total) @a8 Total | $55,000 | $50,000 | $19,700
```

So here are all three, side by side. [a1] Taxable interest and dividends are in every one. [a3] Tax-exempt interest is in the first two. [a4] The gain is only in the last one, as long as it stays in the trust. [a5] The fee is different every time. Clara's half, then all of it, then the part that's deductible. [a6] The exemption [a7] and the deduction are just for taxable income. [a8] Three questions, and three answers. What does Clara get? What's the most she can be taxed on? And what's the trust taxed on?

## One from the book (question)

Here's one from the chapter. It's another trust, and it has to pay all of its income to Pat. You want DNI. Before you start, read what the agreement says about capital gains, and about the fees. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Here, the gain stays in
[left 52]
table The Sloth Income Trust | DNI
- @q1 Taxable interest | $40,000
- @q2 Qualified dividends | 10,000
- @q3 Capital gain | 25,000
- @q4 Trustee's fees | (5,000)
- (total) @q5 DNI | $70,000
[right]
answers
- @ok $70,000
- @x1 $45,000 ;; Takes out the gain
- @x2 $69,700 ;; Exemption not added back
- @x3 $75,000 ;; Leaves out the fees
```

Start with what came in. [q1] $40,000 of interest, [q2] and $10,000 of dividends. [q3] Now the gain. This agreement says that gains are income, so Pat gets it, and it stays in. [q4] Take off the fees, [q5] and DNI is $70,000. [ok] There's no tax-exempt interest, so there's nothing else to do. Now the wrong ones. [x1] $45,000 takes the gain out, and that's the habit I warned you about. [x2] $69,700 is taxable income before the deduction for Pat. The $300 exemption still has to go back in. [x3] And $75,000 forgets about the fees, and those bring DNI down.

## Where to go next (outro)

So when you see a trust's receipts, ask which column you're in. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a trust that owns a rental. [next] In the next video, we'll work a whole simulation. There are two people to pay, and more money goes out than there is DNI. So who gets taxed? [date] See you there.
