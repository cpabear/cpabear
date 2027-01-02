---
number: 12.1
title: One number's trip through a 10-K: // S-X, S-K, and XBRL
subtitle: Two sets of rules, and a tag
bear: biplane
voice: Reece
spoken: shine
---

## One number, three readers (hook)

```screen
# A 10-K follows __@ti2 two sets of rules__
cards h=220
- @a ![report-anatomy] Regulation S-X ;; __@a2* The financial statements__
- @b ![owner-writes-the-story] Regulation S-K ;; __@b2* The story around them__
- @c ![robot] XBRL ;; __@c2* Tags for computers__
--- @nu
# Polar Inc. sold __@n1 $400 million__ of ski equipment
[left 38]
image ski-shop 1:1 w=480
[right]
table Who reads it | What they ask
- @r1 An auditor | __@r1b Is it right?__
- @r2 An investor | __@r2b Why did it change?__
- @r3 A computer | __@r3b What is it?__
```

A public company files an annual report called a 10-K, and [ti2] two sets of rules decide what goes in it. [a] Regulation S-X is about [a2] the financial statements. [b] Regulation S-K is about [b2] the story around them. [c] And behind the numbers, there are [c2] tags that a computer can read. That's called XBRL. [nu] To see how they fit together, let's follow one number. Polar Inc. sells ski equipment, and this year, it sold [n1] $400 million of it. Three readers will look at that number. [r1] An auditor asks, [r1b] is it right? [r2] An investor asks, [r2b] why did it change from last year? [r3] And a computer asks, [r3b] what is it? Is it sales, or is it debt? [title] In this video, we'll see [sx] what S-X wants in the statements, and [tenq] what changes in a quarterly report. We'll go to the place [mda] where the company explains the number, and see [sk] what else S-K covers. Then we'll open [tag] the tag, [period] look at its dates, and find out [rules] who keeps the dictionary.

## The statements: Regulation S-X (sx)

```screen
# Regulation S-X is about __@s0* the statements__
[left 38]
image report-anatomy 1:1 w=480
[right]
list plain
- @s1 What the statements __@s1b look like__
- @s2 __@s2b Which years__ they show
- @s3 __@s3b The notes__, too
- @s4 And __@s4b* the extra schedules__ ;; Such as the allowance for credit losses
--- @ye
# Which years does __@ye1 Polar Inc. show__?
timeline 0..3 pad=0
- @y1 year gray 0..1 Year 1
- @y1 year gray 1..2 Year 2
- @y1 year green 2..3 Year 3
- @i1 span green 0..3 Income, cash flows, and equity: __@i2* three years__
- @b2 3 w=340 December 31, Year 3 ;; Balance sheet
- @b3 2 w=340 December 31, Year 2 ;; Balance sheet
--- @w0
# The exam likes to __@w1=yellow switch these two__
buckets h=230
- @w2 ![film-crew] Like a movie
  - @w3 Income, cash flows, // and changes in equity
  - @w4 ((@w4+0.3 Three years))
- @w5 ![photo-camera] Like a photo
  - @w6 The balance sheet
  - @w7 ((@w7+0.3=black Two dates))
--- @sm
# A __@sm1* smaller reporting company__ shows less
[left 38]
image small-skis 1:1 w=440
[right]
table In a 10-K | Most companies | Smaller ones
- @sm2 Income and cash flows | 3 years | @sm2+0.8 ((@sm2+1.2 2 years))
- @sm3 Balance sheet | 2 dates | @sm3+0.6 2 dates
--- @al
# S-X has rules that you __@al0=yellow might not expect__
cards h=230
- @al1 ![audit] __@al1b* The auditor's independence__ ;; S-X says who may not audit
- @al2 ![ski-factory] __@al2b* Pro forma numbers__ ;; After buying a big business
```

The number's first stop is the income statement, so we start with [s0] Regulation S-X. [s1] It says what the statements [s1b] look like, line by line. [s2] It says [s2b] which years they show. [s3] It covers [s3b] the notes, too, [s4] and [s4b] extra schedules, like the one for the allowance for credit losses. [ye] So [ye1] which years does Polar show? [y1] Say Year 3 just ended. [i1] For income, cash flows, and changes in equity, it's [i2] three years. For the balance sheet, it's only two dates: [b2] the end of this year, [b3] and the end of last year. [w0] The exam likes to [w1] switch those two, so here's a way to remember them. [w2] An income statement is like a movie. It shows what happened, all year long. [w3] So do cash flows, and changes in equity. [w4] You show three years of those. [w5] A balance sheet is like a photo. [w6] It shows what was there on one day, [w7] and you show two of them. [sm] There's a break for [sm1] a smaller reporting company. [sm2] It can show two years of income and cash flows, not three. [sm3] The balance sheet stays at two dates. [al] S-X also has a few rules that you [al0] might not expect. [al1] One is about [al1b] the auditor. S-X says when an auditor isn't independent of the company. [al2] And say Polar buys a big ski factory. Then S-X asks for [al2b] pro forma numbers. Those show how the two would've looked if they'd already been one company.

## The quarterly report (tenq)

```screen
# The quarterly report, or 10-Q, is __@q0 lighter__
[left 38]
image notes-check 1:1 w=480
[right]
list plain
- @q1 The statements can be __@q1b* condensed__ ;; Only the main lines
- @q2 The notes can be __@q2b shorter__ ;; Readers have the last 10-K
- @q3 They are __@q3b* reviewed__, __@q3c=yellow* not audited__
--- @pe
# The balance sheet goes beside __@bs3* last year-end__
timeline 0..18 pad=0
- @p1 year gray 0..12 Year 3
- @p1 year green 12..18 Year 4
- @bs2 18 w=300 June 30 ;; This quarter
- @bs3 12 w=340 December 31 ;; The last year-end
- @bs4 6 w=300 June 30 ;; __@bs5=yellow Not this one__
small @pe The quarter ends on June 30, Year 4.
--- @se
# One exception: a business __@se1* with seasons__
[left 38]
image ski-shop 1:1 w=480
[right]
list plain
- @se2 Polar Inc. sells skis __@se2b in the winter__
- @se3 So June looks __@se3b nothing like December__
- @se4 It adds last June's balance sheet // if readers __@se4b need it__
--- @inc
# Cash flows have __@in4* no column for the quarter__
svg h=480
<text x="0" y="108" hl="in0">Income statement</text>
<bar data-at="in1" x="440" y="26" width="1120" height="52" class="gray" /><text data-at="in1" x="440" y="128" class="sm">The year so far: 6 months</text>
<bar data-at="in2" x="1000" y="170" width="560" height="52" class="green" /><text data-at="in2" x="1000" y="272" class="sm">The quarter: 3 months</text>
<text x="0" y="356" hl="cf0">Cash flows</text>
<bar data-at="cf1" x="440" y="318" width="1120" height="52" class="gray" /><text data-at="cf1" x="440" y="420" class="sm">The year so far: 6 months</text>
<text x="440" y="474" class="sm ax">January 1</text><text x="1560" y="474" class="sm ax" text-anchor="end">June 30, Year 4</text>
text @in3 The __@in3b same periods of Year 3__ go beside them
```

S-X covers the quarterly report, too. It's called a 10-Q, and it's [q0] lighter than a 10-K. [q1] The statements can be [q1b] condensed, so they have only the main lines. [q2] The notes can be [q2b] shorter, because readers already have the last 10-K. [q3] And an outside accountant [q3b] reviews the numbers, but [q3c] doesn't audit them. A review is much less work than an audit. [pe] Now, which periods go in it? [p1] Say that Polar files a 10-Q for the quarter that ends on June 30, Year 4. Start with the balance sheet. [bs2] You need June 30, of course. [bs3] Beside it goes last December 31, because that's the last year-end. [bs4] It isn't last June 30. [bs5] That's the usual mistake. [se] There's one exception, for [se1] a business with seasons. [se2] Polar sells most of its skis [se2b] in the winter. [se3] So in June, its stores and its cash look [se3b] nothing like they did in December. [se4] If readers [se4b] need last June to understand that, Polar adds it. [inc] Next, [in0] the income statement. It has two periods. [in1] There's the year so far, January to June, [in2] and there's the quarter on its own, April to June. [in3] Put [in3b] the same two periods of last year beside them. [cf0] Then, cash flows. [cf1] They have only the year so far, this year and last year. So [in4] cash flows have no column for the quarter.

## The company explains the number (mda)

```screen
# The statements say __@m0 how much__
[left 52]
columns h=400 max=420 bare
- @s Year 2 | ((@s+0.4=black 320))
- @e green Year 3 | ((@e+0.4 400))
[right]
image ski-shop 1:1 w=440
[full]
small Polar Inc.'s sales, in millions of dollars
--- @m1
# __@m3 Management's discussion and analysis__ says __@m2* why__
bridge h=400
- @br (start) Year 2 | 320
- @p Higher prices | ((@p1 +50))
- @n New stores | ((@n1 +30))
- @br2 (total) Year 3 | 400
small Polar Inc.'s sales, in millions of dollars
text @inv An investor asks: __@inv2=yellow can it do that again__?
--- @jo
# MD&A has __@jo1 three jobs__
buckets h=200
- @l ![cash] Cash
  - @l1 Where it comes from
  - @l2 What it has to pay for
  - @l3 Even __@l4* a guarantee__ // of somebody's loan
- @r ![bar-chart] Results
  - @r1 What changed
  - @r2 And __@r2* why__
- @c ![telescope] Critical estimates
  - @c1 __@c1* Very uncertain__
  - @c2 Large enough to matter
--- @kn
# MD&A also __@kn1* looks ahead__
[left 38]
image landlord-keeps-building 1:1 w=480
[right]
list plain
- @kn2 The lease on the biggest store // __@kn2b runs out next year__
- @kn3 Polar Inc. __@kn3b* knows about it__
- @kn4 It is __@kn4b* reasonably likely__ to hurt sales
- @kn5 So it goes in MD&A __@kn5b now__
```

At the second stop, Polar explains the number. The income statement says [m0] how much. [s] Sales were $320 million last year, [e] and they're $400 million this year. But it doesn't say why. [m1] That's the job of [m3] management's discussion and analysis, or MD&A, and it's part of Regulation S-K. [m2] It says why. [br] Start with last year's $320 million. [p] Higher prices [p1] brought in $50 million more, [n] and new stores [n1] brought in $30 million. [br2] That's how Polar got to $400 million. [inv] And an investor cares which one it was, because [inv2] you can't raise your prices every year. [jo] MD&A has [jo1] three jobs. [l] One is cash: [l1] where it comes from, and [l2] what Polar has to pay for. [l3] That includes promises that aren't on the balance sheet, such as [l4] a guarantee of somebody else's loan. [r] The next is results: [r1] what changed, [r2] and why, like we just did. [c] And the last is critical accounting estimates. Those are guesses that are [c1] very uncertain, [c2] and large enough to change the results. [kn] MD&A also [kn1] looks ahead. [kn2] Say the lease on Polar's biggest store [kn2b] runs out next year, and the landlord wants the space back. Nothing has happened yet. [kn3] But Polar [kn3b] knows about it, [kn4] and it's [kn4b] reasonably likely to hurt sales. [kn5] So it goes in MD&A [kn5b] now, and not after the store closes.

## The rest of Regulation S-K (sk)

```screen
# MD&A is only __@k0 one part of S-K__
buckets h=200
- @k1 ![skis] The business
  - @k1a What it sells
  - @k1b Its rivals
  - @k1c Its workers
- @k2 ![hired-burglar] The risks
  - @k2a Lawsuits
  - @k2b Risk factors
  - @k2c Hackers
- @k3 ![board] The leaders
  - @k3a What they are paid
  - @k3b Who is on the board
  - @k3c Their own deals with // the company
--- @cy
# Polar Inc. finds out that it was __@cy0 hacked__
timeline 0..10 pad=0
- @cy1 1 w=330 Monday, June 3 ;; The attack is found
- @cy2 5 w=400 Friday, June 7 ;; Polar Inc. decides that it is __@cy2b* material__
- @cy3 span green 5..9 __@cy3b* Four business days__
- @cy4 9 w=330 Thursday, June 13 ;; __@cy4b Form 8-K__ is due
text @cy5 Each year, the 10-K says how the company __@cy5b manages this risk__
--- @tr
# Is S-X the numbers, and S-K the words? __@tr1=yellow Not always__
[left 38]
image overpaid-director 1:1 w=460
[right]
big @tr2 A pay table is __@tr2b all numbers__
list plain
- @tr3 And it is under __@tr3b* S-K__
- @tr4 So ask: is it __@tr4b* part of the // financial statements__?
--- @so
# Part of the statements? __@so0 Then it's S-X__
table What you find | Part of the statements? | The rules
- @so1 The note on leases | Yes | @so1b ((@so1b+0.2 S-X))
- @so2 What the CEO is paid | No | @so2b ((@so2b+0.2=black S-K))
- @so3 The allowance schedule | Yes | @so3b ((@so3b+0.2 S-X))
- @so4 Risk factors | No | @so4b ((@so4b+0.2=black S-K))
```

MD&A is only [k0] one part of S-K. [k1] There's the business: [k1a] what Polar sells, [k1b] who its rivals are, [k1c] and who works there. [k2] There are the risks: [k2a] lawsuits, [k2b] risk factors, [k2c] and how it protects itself from hackers. [k3] And there are the leaders: [k3a] what they're paid, [k3b] who sits on the board, [k3c] and any deals that they have with the company. [cy] The part about hackers is the newest, so let's look closer. Say that [cy0] somebody breaks into Polar's computers. [cy1] On Monday, June 3, Polar finds the attack. [cy2] On Friday, it decides that the attack is [cy2b] material, which means that investors would care about it. [cy3] Now it has [cy3b] four business days, [cy4] and then it has to file a [cy4b] Form 8-K. The days start when Polar decides, and not when it finds the attack. [cy5] And each year, the 10-K says how Polar [cy5b] manages this risk, attack or not. [tr] Now, people say that S-X is the numbers, and S-K is the words. [tr1] That isn't always true. [tr2] A table of what the directors are paid is [tr2b] all numbers, [tr3] and it's under [tr3b] S-K. [tr4] So ask a better question. Is it [tr4b] part of the financial statements, with their notes and schedules? [so] If it is, [so0] it's S-X. [so1] The note on leases is part of the statements, [so1b] so it's S-X. [so2] What the CEO is paid isn't, [so2b] so it's S-K. [so3] The schedule for the allowance goes with the statements. [so3b] That's S-X. [so4] And risk factors don't, [so4b] so they're S-K.

## The tag behind the number: XBRL (tag)

```screen
# Behind the number, there is __@tg a tag__
svg h=480
<text data-at="n" x="0" y="262" font-weight="500" style="font-size:76px;letter-spacing:-2px">$400,000,000</text>
<g data-at="tg"><icon name="tag" x="610" y="236" size="72" /></g>
<g data-at="t1"><text x="780" y="70" class="ax">What</text><text x="960" y="70" hl="t1b">Revenues</text></g>
<path class="gr" d="M780 112H1560" />
<g data-at="t2"><text x="780" y="186" class="ax">Who</text><text x="960" y="186" hl="t2b">Polar Inc.</text></g>
<path class="gr" d="M780 228H1560" />
<g data-at="t3"><text x="780" y="302" class="ax">When</text><text x="960" y="302" hl="t3b">January 1 to December 31</text></g>
<path class="gr" d="M780 344H1560" />
<g data-at="t4"><text x="780" y="418" class="ax">Unit</text><text x="960" y="418" hl="t4b">U.S. dollars</text></g>
<text data-at="xb" x="0" y="396" class="sm">XBRL: eXtensible Business</text><text data-at="xb" x="0" y="440" class="sm">Reporting Language</text>
--- @nm
# Each part of the tag __@nm1 has a name__
table The tag says | Its name | In our tag
- @v1 What it is | __@v1b* Element__ | Revenues
- @v2 Who, and when | __@v2b* Context__ | Polar Inc., this year
- @v3 What it is counted in | __@v3b* Unit__ | U.S. dollars
--- @wy
# Now a computer can __@wy1 compare companies__
[left 38]
image robot 1:1 w=440
[right]
list plain
- @wy2 Take the sales of __@wy2b every ski company__
- @wy3 Line them up in seconds
- @wy4 __@wy4b Nobody types__ a single number
--- @il
# __@il1* Inline XBRL__: one file for both readers
[left 38]
image laptop 1:1 w=460
[right]
big @il2 The tags are __@il2b inside the report__ itself
list plain
- @il3 People read the page
- @il4 Computers read __@il4b the tags behind it__
```

The last stop is inside the number itself. [n] On the page, it just says $400,000,000. [tg] But there's a tag behind it, and that's what a computer reads. [xb] The tags are written in XBRL, which is a language for business reports. So what does our tag say? [t1] It says what the number is: [t1b] Revenues. [t2] It says who it belongs to: [t2b] Polar Inc. [t3] It says when: [t3b] January 1 to December 31. [t4] And it says what it's counted in: [t4b] U.S. dollars. [nm] The exam uses [nm1] names for those parts. [v1] What the number is, that's [v1b] the element. You pick it from a dictionary, and we'll get to that. [v2] Who and when, together, are [v2b] the context. [v3] And what it's counted in is [v3b] the unit. [wy] Why bother? Because now a computer can [wy1] compare companies. [wy2] It can take the sales of [wy2b] every ski company in the country, [wy3] and line them up in seconds, [wy4] and [wy4b] nobody has to type a thing. [il] The SEC asks for a kind called [il1] Inline XBRL. [il2] The tags are [il2b] inside the report itself. [il3] So you open one file, and read the page, [il4] and a computer opens the same file, and reads [il4b] the tags behind it.

## One date, or two? (period)

```screen
# Some numbers have __@p0 two dates__, and some have one
buckets h=230
- @d ![film-crew] Sales are a movie
  - @d1 From January 1 // to December 31
  - @d2 So it is __@d2b* a duration__
- @i ![photo-camera] Cash is a photo
  - @i1 On December 31
  - @i2 So it is __@i3* an instant__
--- @c0
# Three lines with cash: __@c00 instant or duration__?
table The line | It measures | So it is
- @c1 Cash on the balance sheet | One day | @c1b ((@c1b+0.2=black An instant))
- @c2 Cash from operations | The whole year | @c2b ((@c2b+0.2 A duration))
- @c3 Cash at the foot of the // statement of cash flows | @c3a __@c3c=yellow One day__ | @c3b ((@c3b+0.2=black An instant))
text @ru Go by __@ru1* what it measures__, not by the statement it is on
```

Let's go back to the when, because the exam asks about it. Remember the movie, and the photo. [d] Sales are a movie. They add up over the whole year, [d1] so their tag has [p0] two dates, a start and an end. [d2] That's called [d2b] a duration. [i] Cash is a photo. [i1] It's what you have on December 31, so its tag has one date. [i2] That's called [i3] an instant. [c0] Now take three lines with cash in them. [c00] Is each one an instant, or a duration? [c1] Cash on the balance sheet is there on one day, [c1b] so it's an instant. [c2] Cash from operations adds up over the whole year, [c2b] so it's a duration. [c3] And what about the cash at the foot of the statement of cash flows? Everything above it covers the year. [c3a] But this line is what you have [c3c] on one day, [c3b] so it's an instant. [ru] Go by [ru1] what the number measures, and not by the statement that it's on.

## Whose dictionary is it? (rules)

```screen
# The dictionary is called __@g1* the U.S. GAAP taxonomy__
[left 38]
image dictionary-of-fields 1:1 w=480
[right]
list plain
- @g2 __@g2b* The FASB__ keeps it up to date
- @g3 __@g3b The SEC__ makes companies use it
- @g4 It has a word for __@g4b almost everything__
--- @ex
# What if __@ex1 no word fits__?
fork
- @f1 Is there a standard element that fits? | @f1+0.5 Yes > Use it | No
- @f2 (end) Make __@f2b* an extension element__
text @f3 Too many of those, and you __@f3b=yellow can't compare companies__
--- @au
# The auditor's opinion __@au1=yellow* does not cover the tags__
cards h=250
- @au2 ![audit] The auditor ;; Gives an opinion on __@au2b the statements__
- @au3 ![boss] The company ;; Has to get __@au3b the tags__ right
```

So whose dictionary is it? [g1] It's called the U.S. GAAP taxonomy. A taxonomy is just a list, sorted into groups. [g2] [g2b] The FASB keeps it up to date, [g3] and [g3b] the SEC makes companies use it. [g4] It has a word for [g4b] almost everything in a set of statements. [ex] But what if [ex1] no word fits? [f1] First, you look for a standard element. If one fits, you use it. [f2] Only if nothing fits, you make up your own, and that's called [f2b] an extension element. [f3] Don't do that often. If everybody had their own words, you [f3b] couldn't compare one company with another. [au] And here's a fact that the exam likes. The auditor's opinion [au1] doesn't cover the tags. [au2] It covers [au2b] the statements that you can see on the page. [au3] Getting [au3b] the tags right is the company's job.

## The whole trip (recap)

```screen
# The whole trip, __@k0 from page to tag__
recap
- @k1 :table-2: Regulation S-X | @k1b Statements, __@k1c* notes, and schedules__
- @k2 :calendar-days: In a 10-K | @k2b __@k2c* Three years__, but two balance sheets
- @k3 :calendar-clock: In a 10-Q | @k3b The balance sheet beside __@k3c* last year-end__
- @k4 :message-square-text: Regulation S-K | @k4b MD&A, risks, __@k4c* and pay__
- @k5 :tag: XBRL | @k5b Element, __@k5c* context__, and unit
- @k6 :shield-off: The auditor's opinion | @k6b __@k6c* Not on the tags__
```

Here's the whole trip, [k0] from the page to the tag. [k1] Regulation S-X covers the statements, [k1b] [k1c] with their notes and schedules. [k2] A 10-K shows [k2b] [k2c] three years of what happened, and two balance sheets. [k3] A 10-Q puts [k3b] the balance sheet beside [k3c] last year-end. [k4] Regulation S-K covers what's around the statements: [k4b] MD&A, the risks, [k4c] and what the directors are paid. [k5] An XBRL tag has [k5b] an element, [k5c] a context, and a unit. [k6] And the auditor's opinion [k6b] is [k6c] not on the tags.

## Where to go next (outro)

[links] So the next time you open a 10-K, find the sales. Then find them again in MD&A, and see if the company tells you why they changed. [next] In the next video, we'll take one company apart, business by business, and decide which ones it has to show you.
