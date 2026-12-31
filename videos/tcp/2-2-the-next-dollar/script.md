---
number: 2.2
title: What the next dollar // really costs
subtitle: The bracket is only the first slice
bear: pie
---

## One dollar from an IRA (hook)

```screen
# How much of this dollar goes to tax?
svg h=640
<circle cx="290" cy="320" r="252" fill="var(--track)" /><circle cx="290" cy="320" r="222" fill="none" stroke="var(--road)" stroke-width="4" /><text x="185" y="372" text-anchor="middle" style="font-size:120px" font-weight="500">$1</text>
<g data-at="own!"><path d="M290 320L290 66A254 254 0 0 1 463.9 134.9Z" fill="#fff" /><path d="M301 292.1L301 46.1A246 246 0 0 1 469.4 112.8Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="370" y="140" text-anchor="middle" font-weight="500">12¢</text></g>
<g data-at="ben!"><path d="M290 320L463.9 134.9A254 254 0 0 1 540.1 275.6Z" fill="#fff" /><path d="M316.4 305.7L484.8 126.4A246 246 0 0 1 558.6 262.7Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="474" y="240" text-anchor="middle" font-weight="500">10¢</text></g>
<g data-at="own!"><text x="720" y="140" font-weight="500">12¢, from her bracket</text><text class="ax" x="720" y="192">Tax on the dollar itself</text></g>
<g data-at="ben!"><text x="720" y="310" font-weight="500">10¢ more</text><text class="ax" x="720" y="362">From where?</text></g>
<g data-at="keep!"><text x="720" y="520" style="font-size:72px" font-weight="500">She keeps 78¢</text></g>
```

Joan is 64, and she's retired. She takes one more dollar out of her IRA. She's in the 12% bracket. So how much of that dollar goes to tax? [own] You'd say 12 cents, and that's what the bracket says. [pause 1] But if you sit down and do her return, [ben] another 10 cents goes, too. [keep] She keeps 78. [title] So where did that second slice come from? In this video, we'll find it, and then we'll find the real cost of an extra dollar for some other people, too. For one couple, it's almost half.

## Do the return twice (twice)

```screen
# Do her return twice, and compare
table Joan in 2026, single | Now | $1,000 more
- @p Pension, and money from her IRA | $32,000 | @p2 $33,000
- @b Social Security that is taxed | 15,550 | @b2 16,400
- @s Standard deduction | (16,100) | (16,100)
- (total) @ti Taxable income | $31,450 | @ti2 $33,300
- @tx Tax | $3,526 | @tx2 $3,748
eq @d $222 more tax | @o ÷ $1,000 more income | @r **= 22.2%**
```

Here's how you find it, and it works for anybody. You do the return twice. The first time, you do it the way things are now. [p] Joan has a $32,000 pension. [b] She also gets $30,000 of Social Security, and REG showed you how much of that is taxed. For her, it's $15,550. [s] Take off the standard deduction, [ti] and there's her taxable income. [tx] Her tax is $3,526. Now do it again, [p2] with $1,000 more from the IRA. [b2] And look at this line. Her benefits didn't change. But more of them are taxed now. [ti2] So $1,000 of new income turned into $1,850 of taxable income. [tx2] And her tax goes up [d] by $222. [o] Divide that by the $1,000, [r] and it's 22.2%. That's called her effective marginal rate. It's just the extra tax, divided by the extra income.

## Where the slice comes from (benefits)

```screen
# Her income pulls her benefits in with it
[left 68]
eq $32,000 pension | @half + $15,000 half of her benefits | @prov **= $47,000**
table Provisional income, single | The next dollar also taxes
- @z0 Below $25,000 | None of her benefits
- @z1 From $25,000 to $34,000 | 50¢ of her benefits
- (hl@z3) @z2 Above $34,000 | 85¢ of her benefits
note @z3 It stops when 85% of the benefits are taxed
[right]
image schedule-1a-deductions 1:1 w=360
```

So why did that line move? It's because of something called provisional income. You take her other income, [half] and add half of her benefits. [prov] For Joan, that's $47,000. And if she had any tax-exempt interest, you'd add that, too. Then there are two lines, and for a single person, [z0] the first one is $25,000. Below that, nothing happens. [z1] Between the two lines, each new dollar makes 50 cents of her benefits taxable. [z2] And above $34,000, it's 85 cents. That's where Joan is. So she takes out one dollar, but she's taxed on $1.85. At 12%, that's 22 cents. [z3] And it doesn't go on forever. Once 85% of her benefits are taxed, there's nothing left to pull in.

## The hump (hump)

```screen
# What her next dollar costs, in cents
chart h=540 x=0..70 y=0..50:10 xt="0 $0, 20 $20K, 32 $32K, 44 $44K, 70 Other income"
- @l line gray 0,0 14.07,0 14.07,15 19,15 19,18.5 21.7,18.5 21.7,22.2 42.24,22.2 42.24,40.7 43.7,40.7 43.7,22 70,22
- @j dot green 32,22.2 at=28,26 ;; Joan: 22¢
- @pk dot dark 43,40.7 at=45,44.5 ;; 41¢, for a little while
- @f dot dark 60,22 at=55,26 ;; Then 22¢
text @same At $32,000 or $60,000, ==@same+0.8 the next dollar costs about the same==
```

Let's draw that. This is what the next dollar costs Joan, for any amount of other income. [l] It starts at nothing, it goes up in steps, [j] and here she is, at 22 cents. Now watch what happens if she takes a lot more. [pk] She gets to the 22% bracket while her benefits are still coming in, so for a little while, each dollar costs her 41 cents. [f] And then it falls. All the benefits that can be taxed are taxed, so now it's just 22 cents, from the bracket. That's strange, isn't it? [same] Somebody with almost twice her income is in a higher bracket, and pays about the same on the next dollar as Joan does.

## Three places to get it (places)

```screen
# Which $1,000 should she spend?
[left 70]
table What $1,000 costs Joan | Adds to taxable income | Tax
- @ira From her IRA | $1,850 | $222
- @mu Interest from a tax-exempt bond | @mu2 $850 | @mu3 $102
- @ro From her Roth IRA | $0 | @ro2 ==@ro2+0.3 $0==
text @w She could take ==@w+1.2 Roth money while she's in this zone==
[right]
image roth-trad-buckets 1:1 w=340
```

So what can Joan do about it? Say she needs some money for a new roof. [ira] If it comes out of the IRA, you already know that each $1,000 costs her $222. [mu] What if she has a bond that pays tax-exempt interest? You'd think that costs nothing. But it counts in provisional income, [mu2] so $1,000 of it pulls in $850 of her benefits. [mu3] She'd pay $102, on tax-free interest. [ro] And money from her Roth IRA doesn't count at all. It isn't income, and it isn't in provisional income. [ro2] So that one really is free. [w] If she has both kinds of account, this is a good year for the Roth.

## A bigger coin (couple)

```screen
# A dollar of interest, for a couple at $530,000
svg h=640
<g data-at="one" data-fx="fade"><circle cx="290" cy="320" r="252" fill="var(--track)" /><circle cx="290" cy="320" r="222" fill="none" stroke="var(--road)" stroke-width="4" /></g><text x="165" y="362" text-anchor="middle" style="font-size:120px" font-weight="500">$1</text>
<g data-at="br!"><path d="M290 320L290 66A254 254 0 0 1 519.8 428.1Z" fill="#fff" /><path d="M315.3 303.9L315.3 57.9A246 246 0 0 1 537.9 408.7Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="450" y="240" text-anchor="middle" font-weight="500">32¢</text></g>
<g data-at="sa!"><path d="M290 320L519.8 428.1A254 254 0 0 1 417.9 539.4Z" fill="#fff" /><path d="M312.1 340.3L534.7 445A246 246 0 0 1 436 552.8Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="443" y="474" text-anchor="middle" font-weight="500">9.6¢</text></g>
<g data-at="ni!"><path d="M290 320L417.9 539.4A254 254 0 0 1 362.4 563.5Z" fill="#fff" /><path d="M301.9 347.5L425.8 560.1A246 246 0 0 1 372 583.3Z" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /></g>
<g data-at="fa"><text class="ax" x="720" y="40">They pay $45,000 of state and local taxes</text></g>
<g data-at="br!"><text x="720" y="130" font-weight="500">32¢, from their bracket</text></g>
<g data-at="sa!"><text x="720" y="220" font-weight="500">9.6¢, from a lost deduction</text></g><g data-at="sa2!"><text class="ax" x="720" y="272">The SALT cap drops 30¢</text></g><g data-at="sa3!"><text class="ax" x="1128" y="272">, and 32% of that is 9.6¢</text></g>
<g data-at="ni!"><text x="720" y="382" font-weight="500">3.8¢, from the tax on investment income</text></g>
<g data-at="kp!"><text x="720" y="540" style="font-size:72px" font-weight="500">They keep 54.6¢</text></g>
```

Now let's try it with Ines and her husband. They file jointly, and their modified AGI is $530,000, mostly from their jobs. They itemize, [fa] and they pay $45,000 of state and local taxes. [one] They earn one more dollar of interest. [br] They're in the 32% bracket, so there goes 32 cents. What else? [sa] They're over $505,000, and above that, [sa2] the cap on their state and local tax deduction comes down by 30 cents for every dollar. So they lose 30 cents of deduction, [sa3] and at 32%, that costs them another 9.6 cents. [ni] And it's interest, so there's the tax on investment income, too, at 3.8%. [kp] They keep less than 55 cents. If that dollar had come from an IRA, there'd be no 3.8%, but they'd still lose the other two slices.

## Pushed from below (push)

```screen
# New income goes in at the bottom
svg h=660
<path d="M0 560H1130" stroke="var(--text)" stroke-width="3" />
<column x="40" y="204.9" width="200" height="355.1" class="gray" data-at="o1" /><column x="40" y="115" width="200" height="86" class="dark" data-at="g1" />
<g data-at="o1"><text x="264" y="380">$39,450</text><text class="ax" x="264" y="426">Other income</text></g>
<g data-at="g1"><text x="264" y="172">$10,000 gain</text></g>
<g data-at="ln"><path d="M0 111H1130" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="ax" x="264" y="86">0% stops at $49,450</text></g>
<g data-at="n1!" data-fx="fade"><column x="680" y="515" width="200" height="45" class="green" /><column x="680" y="159.9" width="200" height="351" class="gray" /></g><column x="680" y="115" width="200" height="41" class="dark" data-at="up!" /><column x="680" y="66" width="200" height="45" class="green" data-at="up!" />
<g data-at="n1!"><text x="904" y="548">$5,000 new</text></g>
<g data-at="up!"><text x="904" y="86">$5,000 over</text></g>
<text class="ax" x="140" y="612" text-anchor="middle">Before</text><text class="ax" x="780" y="612" text-anchor="middle">After</text>
<g data-at="c1"><text x="1240" y="210">$5,000 at 12%</text><text x="1680" y="210" text-anchor="end">$600</text></g>
<g data-at="c2"><text x="1240" y="280">$5,000 at 15%</text><text x="1680" y="280" text-anchor="end">750</text></g>
<g data-at="c3"><path d="M1240 310H1680" stroke="var(--text)" stroke-width="3" /><text x="1240" y="366" font-weight="500">More tax</text><text x="1680" y="366" text-anchor="end" font-weight="500">$1,350</text></g>
<g data-at="c4!"><text x="1240" y="470" font-weight="500" style="font-size:56px">27% of $5,000</text></g>
```

Here's one that people miss all the time. Greta is single. [o1] She has $39,450 of taxable income from her job, [g1] and then a $10,000 long-term gain, which sits on top. [ln] A gain is taxed at 0%, as long as it fits under this line. And hers just fits, so she pays nothing on it. Then her savings account pays her $5,000 of interest. [n1] But interest doesn't go on top. It goes in at the bottom, and it lifts everything up. [up] So now, $5,000 of her gain is over the line. What does that interest cost her? [c1] The interest itself is taxed at 12%. That's $600. [c2] And $5,000 of the gain just went from 0% to 15%. That's another $750. [c3] So she pays $1,350, [c4] and that's 27%, for somebody in the 12% bracket.

## A deduction or a credit (lost)

```screen
# What an extra $1,000 can take away
table On a joint return | Starts at | You lose | Cost
- @r Rental loss | $100,000 | $500 of the loss | @r2 $60, at 12%
- @t Tips or overtime | $300,000 | $100 of deduction | @t2 $24, at 24%
- @c Child tax credit | $400,000 | $50 of credit | @c2 $50
text A lost credit costs ==@c2+0.8 the whole amount==
```

There are more of these, and here are three to know. They start at different incomes. [r] If you help run a rental, you can use up to $25,000 of its loss. Over $100,000, you lose $500 of that for every $1,000. [r2] At 12%, that's $60. That loss isn't gone, though. It waits for a later year. [t] Over $300,000, a couple loses $100 of the deduction for tips. [t2] And a deduction only costs you the tax on it, so here that's $24. [c] But over $400,000, you start to lose the child tax credit, $50 at a time. [c2] And a credit is tax. So if you lose $50 of credit, it costs you the whole $50.

## Three steps (recap)

```screen
# Find the real cost of a dollar
[left 64]
list numbers
- @a Do the return twice ;; Once as it is, and once with the extra income
- @b Look for what moved ;; Benefits, a deduction, a credit, or a gain
- @c Divide ;; Extra tax, over extra income
[right]
image foreign-tax-baskets 1:1 w=380
```

So when a client asks what one more dollar will cost, don't just look up the bracket. [a] Do the return twice, once with the extra income, and once without it. [b] Look for the lines that moved. It might be their benefits, a deduction, a credit, or a gain that got pushed up. [c] Then divide the extra tax by the extra income. That's the rate you plan with.

## One from the book (question)

This one's about somebody a lot like Joan. The base amounts are in the question, and so is some bond interest, so be careful with that. How much does the money from the IRA add to the tax? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The money, and the benefits it pulls in
[left 56]
text @a $42,000 is already past $34,000
table Terry, with $5,000 from an IRA | Amount
- @b The $5,000 itself | $5,000
- @c 85% of $5,000, in benefits | 4,250
- (total) @d Added to taxable income | $9,250
- @e Tax, at 12% | $1,110
[right]
answers
- @x5 $510 ;; Only the benefits
- @x6 $600 ;; Only the bracket
- @x9 $900 ;; Uses 50¢, not 85¢
- @ok $1,110
```

[a] First, see where Terry is. $28,000 of pension, plus $2,000 of bond interest, plus half of the benefits, is $42,000. That's already past $34,000. So it's 85 cents on the dollar. [b] The $5,000 is taxable, [c] and it pulls in another $4,250 of benefits. [d] That's $9,250, [e] and at 12%, it's [ok] $1,110. [x6] If you got $600, you used the bracket, and stopped there. [x5] $510 is the tax on the benefits, without the money that pulled them in. [x9] And $900 uses 50 cents. That's for somebody between the two lines, and Terry's past them both.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions. [next] Now you can find what a dollar costs this year. But what would it cost next year? In the next video, we'll draw a line at New Year's Day, and pick a side for each dollar. [date] See you there.
