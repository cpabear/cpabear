---
number: 8.1
title: Who is who in a trust, // and who pays the tax
subtitle: One trust, and four ways to write it
bear: piggy
links: Trusts: the chapter, its practice questions, and a simulation
---

## Three people, one tax bill (hook)

```screen
[left 44]
image banker 1:1 w=430
[right]
# Who pays the tax on this $60,000?
doc Ruth's trust ;; Black Bear Bank, trustee
- @c Interest, for life | Clara
- @l The bonds, after that | Louis
- (hl@i+0.6) @i Interest in 2026 | $60,000
```

Ruth had $1.5 million of bonds, and last year she put them in a trust. A bank looks after them now. [c] Her sister Clara gets the interest, for as long as Clara lives. [l] After that, the bonds go to Ruth's grandson, Louis. [i] In 2026, the bonds pay $60,000. So who pays the tax on that? Ruth doesn't own the bonds anymore. Clara gets the checks, but she can't touch the bonds. And the trust isn't even a person. [title] It could be any one of the three. In this video, you'll learn how to tell, and it all comes down to a few lines in the trust agreement.

## Who is who (who)

```screen
# Everybody in a trust has a job
svg h=540
<building x="560" y="0" width="560" height="500" />
<g data-at="r"><icon name="user-round" x="140" y="180" size="80" /><text x="140" y="314" text-anchor="middle" font-weight="500">Ruth</text><text class="ax" x="140" y="362" text-anchor="middle">Grantor</text></g>
<road y="220" from="230" to="520" data-at="r+1" />
<g data-at="b"><text x="840" y="180" text-anchor="middle" font-weight="500">Black Bear Bank</text><text class="ax" x="840" y="228" text-anchor="middle">Trustee</text></g>
<g data-at="p"><icon name="scroll-text" x="840" y="286" size="68" class="green" /><text x="840" y="410" text-anchor="middle" font-weight="500">$1,500,000 of bonds</text><text class="ax" x="840" y="458" text-anchor="middle">Corpus</text></g>
<road y="70" from="1160" to="1440" data-at="c" />
<g data-at="c"><icon name="user-round" x="1530" y="30" size="80" /><text x="1530" y="164" text-anchor="middle" font-weight="500">Clara</text><text class="ax" x="1530" y="212" text-anchor="middle">Income beneficiary</text></g>
<road y="370" from="1160" to="1440" data-at="l" />
<g data-at="l"><icon name="baby" x="1530" y="330" size="80" /><text x="1530" y="464" text-anchor="middle" font-weight="500">Louis</text><text class="ax" x="1530" y="512" text-anchor="middle">Remainderman</text></g>
text @gap A gain on the bonds usually ==@gap+2 stays with the bonds==
```

Let's get the names straight first. [r] Ruth is the grantor. That's the person who sets up the trust, and puts something in it. [b] The bank is the trustee. It runs things, and it has to follow the agreement that Ruth signed. [p] The property inside is called the corpus, or the principal. [c] Clara gets the income, so she's the income beneficiary. [l] And Louis is waiting. He gets what's left when the trust ends, so he's the remainderman. Now, Clara would like more interest today, and Louis would like the bonds to grow. So if the bank sells a bond at a gain, whose money is that? [gap] Usually, it stays with the bonds, for Louis. Hold on to that, because the next video depends on it.

## What goes out, and what stays (conduit)

```screen
# A trust is taxed only on what it keeps
[left 66]
stack max=60 If it has to pay all the income to Clara
- @all green 60 $60,000 ;; Clara is taxed
stack max=60 If the bank may hold some back
- @some green 40 $40,000 ;; Clara is taxed
- @kept gray 20 $20,000 ;; The trust is taxed
text @kone Clara's share comes on ==Schedule K-1==
[right]
image will 1:1 w=370
```

Here's the basic rule. A trust works like a pipe. What flows out is taxed to the person who gets it, and what stays inside is taxed to the trust. To keep it simple, leave out the bank's fee. [all] So if the agreement makes the bank pay all of the income to Clara, she's taxed on the whole $60,000. Now change one line. Say that the bank can hold some of it back, [some] and it sends Clara $40,000. She's taxed on that, [kept] and the trust is taxed on the $20,000 that it kept. [kone] Clara finds out her share from a form called {Schedule K-1|Schedule K one}. And the trust takes a deduction for what it paid her, so the same money isn't taxed twice.

## What it costs to keep it (cost)

```screen
# A trust gets to the top rate very fast
[left 66]
eq $20,000 kept | @ex - $100 exemption | @t **= $19,900**
stack max=19.9 The rates on it in 2026
- @low gray 16 $16,000 ;; 10%, 24%, and 35%
- @top green 3.9 $3,900 ;; 37%
text @niit The 3.8% investment tax is on that same $3,900
text @days A payment by early March ==@days+3.4 can still count for 2026==
[right]
image estate 1:1 w=370
```

But a trust is an expensive place to keep money. It held back $20,000, [ex] and this trust's exemption is only $100. [t] So it's taxed on $19,900. [low] And it goes through the tax rates very fast. In 2026, [top] everything over $16,000 is taxed at 37%, and that's the top rate. That number moves with inflation, so don't memorize it. Just remember how low it is. [niit] The same slice is hit by the 3.8% tax on investment income, too. So a bank that has a choice will often send the money out. [days] It even gets extra time. It can elect to treat a payment in the first 65 days of the new year as if it went out in the old one.

## Simple or complex (types)

```screen
# A simple trust passes three tests
[left 64]
list numbers
- @t1 The agreement says to pay out all the income
- @t2 Nothing goes to charity
- @t3 No corpus is paid out this year
text @cx Miss one, and it is ==@cx+1.2 a complex trust==
[right]
image charitable-floor-lanes 1:1 w=380
--- @drill
# Go by the agreement, and check every year
table The agreement | What Clara gets | Type | Exemption
- @y1 Pay out all the income | The income | @a1! Simple | @e1! $300
- @y2 Pay out all the income | That, plus $9,000 of corpus | @a2! Complex | @e2! $300
- @y3 May hold some back | All the income anyway | @a3! Complex | @e3! $100
```

Those two agreements have names. The first one is a simple trust, and it has to pass three tests. [t1] The agreement makes the bank pay out all of the income every year. [t2] Nothing goes to charity. [t3] And no corpus is paid out this year. [cx] Miss any of those, and it's a complex trust. Let's try three cases. [drill] In the first one, [y1] the bank has to pay out all the income, and it does. [a1] That's simple. The next year, [y2] it also gives Clara $9,000 of corpus, to fix her roof. [a2] So for that year, it's complex. You run the test again every year. [y3] In the last one, the agreement's different. The bank may hold income back, but it pays out every dollar. Simple, or complex? [pause 1.5] [a3] Complex. What matters is what the agreement requires, not what the bank happens to do. [e1] The exemption goes by the agreement, too. If all of the income has to go out, it's $300, [e2] even in the year with the roof. [e3] If it doesn't, it's $100.

## One more line (grantor)

```screen
# If Ruth can choose who gets it, she pays the tax
svg h=360
<building x="580" y="0" width="520" height="330" />
<g><text x="840" y="190" text-anchor="middle" font-weight="500">The trust</text><text class="ax" x="840" y="240" text-anchor="middle">$60,000 of interest</text></g>
<g data-at="ru"><icon name="user-round" x="120" y="140" size="80" /><text x="120" y="274" text-anchor="middle" font-weight="500">Ruth</text></g>
<g data-at="cash"><icon name="user-round" x="1560" y="140" size="80" /><text x="1560" y="274" text-anchor="middle" font-weight="500">Clara</text></g>
<road y="180" from="1130" to="1490" around="1310" data-at="cash" />
<g data-at="cash"><icon name="banknote" x="1310" y="144" size="72" /><text class="ax" x="1310" y="274" text-anchor="middle">The money</text></g>
<road y="180" from="550" to="190" around="370" data-at="bill" class="green" />
<g data-at="bill"><icon name="receipt-text" x="370" y="144" size="72" class="green" /><text class="ax" x="370" y="274" text-anchor="middle">The tax bill</text></g>
[left 50]
note @all Ruth is taxed on all $60,000 ;; As if she still owned the bonds
[right]
note @none Clara reports nothing ;; As if Ruth had paid her
```

Now let's add one more line. [ru] Every year, Ruth can decide which of her relatives gets the income, and even the bonds. She can't take a dollar of it herself. This year she picks Clara, [cash] and the bank sends her the $60,000. [bill] But the tax bill goes to Ruth. [all] And it's for all of it, because she never really let go. This is a grantor trust, and for income tax, the law looks right through it, as if Ruth still owned the bonds. If the bank sold one at a gain, she'd be taxed on the gain, too. [none] And Clara doesn't report anything. It's as if Ruth had sent her the money.

## Five strings (strings)

```screen
# Which strings make it a grantor trust?
[left 68]
table What Ruth kept | It counts when
- @s1 Taking it all back | She can revoke the trust
- @s2 Choosing | She picks who gets the money
- @s3 Getting the property back | That chance is ==@s3+3 worth more than 5%==
- @s4 Income | It may go to her, or to her spouse
- @s5 Easy terms | She can borrow with no security
[right]
image check 1:1 w=360
```

So what counts as not letting go? Think of a string that's tied to the bonds, with Ruth holding the other end. [s1] She can take it all back. [s2] She can choose who gets the money, like we just saw. [s3] Or the property might come back to her someday. That one counts if her chance of getting it back is worth more than 5% of the trust. [s4] Then there's the income. If it can go to her, or to her spouse, that's a string. [s5] And the last one is a deal that no stranger would get, like borrowing from the trust with no security. Any one of these is enough.

## A living trust (living)

```screen
# With a living trust, nothing changes until she dies
timeline 0..10 pad=170 w=420
- @made 0 Ruth sets it up ;; She can take it back
- @life span gray 0..6 Ruth is taxed
- @dies 6 Ruth dies ;; Nobody can take it back
- @own span green 6..10 Taxed on its own
table The property | At her death
- @prob Goes through probate? | No
- @est Is in her gross estate? | ==@est+1.4 Yes==
- @bas Its basis | The value on that day
```

The first string is the most common one. You've probably heard of a living trust. [made] Ruth would put her property in, but she could change her mind at any time. [life] So as long as she's alive, she's taxed on all of it. [dies] When she dies, nobody can take it back anymore. [own] Now it's a taxpayer of its own, simple or complex. So why do people do it? [prob] The property doesn't have to go through probate, which is the court process for a will. [est] But it's still in her estate. A living trust doesn't take it out. [bas] And because it's in there, its basis becomes the value on the day that she died.

## The same interest, four ways (recap)

```screen
# The same $60,000, under four agreements
table Who is taxed on it? | Ruth | Clara | The trust
- @a1 It all goes to Clara | $0 | $60,000 | $0
- @a2 The bank may hold some back | 0 | 40,000 | 20,000
- @a3 Ruth picks who gets it | @b3 60,000 | 0 | 0
- @a4 Ruth can take it all back | 60,000 | 0 | 0
small @sm Before the bank's fee and the trust's exemption
```

So here's the same $60,000, under four agreements. [a1] If it all has to go to Clara, she's taxed. [a2] If the bank can hold some back, she's taxed on what she gets, [sm] and the trust is taxed on the rest. [a3] If Ruth picks who gets it, [b3] Ruth is taxed on everything. [a4] And if she can take it all back, it's the same. So ask two questions, in this order. Did the grantor keep a string? If so, you're done. If not, follow the money. Did it go out, or did it stay?

## One from the book (question)

Here's one from the chapter. Alex sets up a trust, and a bank runs it. There are four versions of the agreement, and in only one of them, Alex is taxed on the income. Look for a string, and look at who's holding it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one of these is a string
[left 64]
answers
- @ok Income may be accumulated and later paid to Alex's wife ;; Income that may go to a spouse counts
- @x1 Alex keeps a reversion worth 3% of the trust's value ;; It has to be worth more than 5%
- @x2 All income must be paid currently to Alex's adult son ;; He is not Alex, and not his spouse
- @x3 The bank may sell trust assets and reinvest the proceeds ;; That is a trustee's ordinary job
[right]
image paper-mill 1:1 w=380
```

It's the one about his wife. [ok] She hasn't been paid anything yet, and maybe she never will be. But the income may go to her, so that's a string, and Alex is taxed. Now the others. [x1] A reversion means that the property could come back to him. But this one's worth 3%, and it has to be more than 5%. [x2] The income that has to go to his son is really gone. A son isn't a spouse, so here, the son is taxed. [x3] And a bank that sells some stocks and buys others is just doing a trustee's job.

## Where to go next (outro)

So before you tax a trust, read the agreement, and look for strings. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that sorts out one family's five trusts. [next] In the next video, Ruth has let go, and the bank has its receipts for the year. We'll work out how much of Clara's check is taxable income. [date] See you there.
