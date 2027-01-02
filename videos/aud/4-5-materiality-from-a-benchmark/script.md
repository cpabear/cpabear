---
number: 4.5
title: Materiality 1: // from a benchmark to a number
subtitle: How big a mistake has to be before it matters
bear: birthday-cake
voice: Tegan
spoken: shine
links: Materiality: the chapter, practice questions, and a simulation
---

## How big is too big? (hook)

```screen
# How big a mistake __@how+0.6 would matter__?
[left 38]
image measure 1:1 w=500
[right]
big Materiality
list plain
- @how How big a mistake has to be // before it __@chg* changes a decision__
- @num __@num+0.3 One number__, set before the testing
- @wk It decides __@wk+0.8 how much gets tested__
--- @same
# __@ti1 The same fake sale__, at two companies
[left 50]
image coffeetruck 1:1 w=280
cap A coffee truck
stack max=100000 Income for the year: __@h1 $100,000__
- @half green 50000 $50,000 ;; __@half+0.3 Half of it__
- @h1 gray 50000
[right]
image bakery 1:1 w=280
cap A bakery company
stack max=4000000 Income for the year: __@h2 $4,000,000__
- @pct green 50000 $50,000 ;; __@pct+0.4 A little over 1%__
- @h2 gray 3950000
--- @t1
# __@ti2 Tesco's auditor__ prints the number
logo tesco
[left 34]
image supermarket 1:1 w=440
[right]
table Tesco PLC | Fiscal 2026
- @t2 Materiality | ((@t2b £125 million))
- @t3 Adjusted profit before tax | ((@t3b=black £2.6 billion))
- @t4 The percentage | ((@t4b About 4.7%))
small Rounded, from Tesco PLC, annual report 2026, auditor's report, page 115
--- @br
# Most readers __@ti3=yellow never see it__
cards h=300
- @br ![report] A listed British company ;; __@brb British rules__ ;; __@t5 The report prints it__
- @t5b ![locked-files] Most American companies ;; AICPA or PCAOB rules ;; __@t5b+0.6=yellow* The report doesn't__
text @every But every auditor __@big* has to set one__
```

Materiality is [how] how big a mistake has to be before it would [chg] change somebody's decision. [num] It's one number, and the auditor sets it before the testing starts, because [wk] it decides how much gets tested. [same] Here's why it can't be the same number for everybody. [ti1] Somebody records a fake sale of $50,000. At a coffee truck that earns [h1] $100,000 a year, that's [half] half of its income. At a bakery company that earns [h2] $4 million, it's [pct] a little over 1%. [t1] And at a giant? At [ti2] Tesco, the British supermarket chain, the auditor's number for 2026 was [t2] [t2b] 125 million pounds. [t3] Its profit, with some adjustments, was [t3b] 2.6 billion, [t4] so that's [t4b] close to 5%. [br] That audit follows [brb] British rules, not the AICPA's or the PCAOB's, and [t5] the auditor's report on a listed British company prints this number. [t5b] Most American reports don't, so [ti3] their readers never see it. [every] But every auditor [big] has to set one. [title] In this video, we'll see [mean] what the word means. Then we'll take that bakery, [pick check] and build its number, [line fire] fix it when the year goes wrong, [item] and set a lower one for the boss's own deals. And we'll look at [small] small mistakes that matter anyway, [three] and three more clients.

## What "material" means (mean)

```screen
# A mistake that could __@ti1 change a judgment__
[left 56]
doc The AICPA ;; For a company that is not public
- @mt Misstatements, __@om=line including omissions__...
- @sl a __@slb=line substantial likelihood__ that,
- @agg __@aggb=line individually or in the aggregate__,
- @inf they would __@infb=line influence the judgment__
- @inf made by __@rub=line a reasonable user__...
[right]
doc The PCAOB ;; For a public company
- @pc ...viewed by
- @pc __@pcb=line the reasonable investor__
- @pc2 as having
- @pc2 __@pc2b=line significantly altered__
- @pc2 the "__@mix=line total mix__"
- @pc2 of information...
--- @who
# Who is this __@ti2 reasonable user__?
[left 40]
image shareholders 1:1 w=500
[right]
list
- (v@k1) @k1 Knows __@k1b something about business__
- (v@k2) @k2 Reads the statements __@k2b with care__
- (v@k3) @k3 Is __@k3b* the readers, as a group__
- (x@odd) @odd Is not one lender with __@oddb=yellow an unusual worry__
--- @two
# The auditor looks at __@ti3 two things__
cards h=250
- @sz ![scale] __@sz+0.2* Size__ ;; How big is it?
- @nt ![magnifier] __@nt+0.2* Nature__ ;; What does it do?
text @jud It is __@judb a judgment__. No formula decides it.
```

So what counts as material? [mt] The standards call a mistake in the statements a misstatement, and for the AICPA, that includes [om] something left out. There has to be [sl] a [slb] substantial likelihood, so a strong chance, that [agg] by itself, or [aggb] added to others, it [inf] would [infb] influence the judgment of [rub] a reasonable user. [pc] The PCAOB, for public companies, talks about [pcb] a reasonable investor, [pc2] and a fact that [pc2b] significantly changes [mix] the total mix of information. It's [ti1] the same idea in both. [who] Now, who's [ti2] this reasonable user? [k1] Somebody who knows [k1b] a bit about business, [k2] and really [k2b] reads the statements. [k3] And you think of them [k3b] as a group. [odd] If one lender worries about something [oddb] that nobody else cares about, that doesn't set the number. [two] And for every mistake, the auditor looks at [ti3] two things: [sz] the size of a mistake, [nt] and its nature, what it does. So this is [jud] [judb] a judgment. We'll start with the size.

## Pick a line, then a percentage (pick)

```screen
# Grizzly Inc. __@ti1 needs a number__
[left 38]
image bakery 1:1 w=480
[right]
big Grizzly Inc.
list plain
- @bk It sells bread to __@gro grocery stores__
- @npc It is __@npc+0.3 not a public company__
- @oct It is October. We are its auditors, // and __@plan we are planning__ the audit
--- @ln
# First, __@ti2 a line its readers care about__
[left 60]
statement Grizzly Inc. ;; Income statement, January to September | Year 1
- Revenue | $30,000,000
- Cost of sales | (18,000,000)
- Other expenses | (9,000,000)
- (total) @ibt __@ibt+0.2* Income before taxes__ | @m3 __@m3b $3,000,000__
text @bench The line you pick is __@benchb* the benchmark__
[right]
image banker 1:1 w=440
--- @nine
# But that is only __@ti3=yellow nine months__
blocks 12 ;; January | December
- @m9 gray 9
- @m12 green 3
eq $3,000,000 | @div ÷ 9 | @mul × 12 | @an = ((@anb **$4,000,000**))
text @an This is __@annb* annualizing__: a part of a year, made into a full one
--- @pc
# Then __@ti4 a percentage__
eq $4,000,000 | @five × 5% | @res = ((@resb $200,000))
stack max=4000000 Income for the full year: $4,000,000
- @res green 200000 __@resc* $200,000__ ;; Materiality
- @five gray 3800000
note @rg The firm picks the 5% ;; For income before taxes, __@rgb 5% to 10%__ is common. The standards __@std=yellow give no percentages__.
```

Meet the bakery. [ti1] Grizzly Inc. [bk] sells bread to [gro] grocery stores, [npc] and it isn't public. [oct] It's October, and [plan] we're planning this year's audit. [ln] Start with [ti2] a line that its readers care about. The owners and the bank look at [ibt] income before taxes. It's steady, too, so that's our line. [bench] The word for it is [benchb] a benchmark. [m3] So far this year, it's [m3b] $3 million. [nine] But be careful. That's only [m9] [ti3] nine months, and the readers will see [m12] twelve. [div] So divide by nine, [mul] and multiply by twelve. [an] That's [anb] $4 million for the full year, and it's called [annb] annualizing. [pc] Next, you need [ti4] a percentage. [five] Our firm uses 5% here, [res] so materiality is [resb] $200,000. [resc] That's the size where a mistake starts to matter. [rg] Where does the 5% come from? For this line, firms often use [rgb] 5 to 10%. But that's the firm's own policy. [std] The standards don't give any percentage.

## Does the number make sense? (check)

```screen
# __@ti1 Look back__ before you trust it
columns h=400 $ lines=1
- (legend) green Grizzly Inc.'s income before taxes
- @y1 gray Two years ago | ((@y1b=black 3900000))
- @y2 gray Last year | ((@y2b=black 4100000))
- @y3 green This year, annualized | ((@y3b 4000000))
--- @toy
# Annualizing fails __@ti2=yellow when a season is coming__
[left 32]
image toys 1:1 w=400
cap A toy store
[right]
columns h=360 $ lines=1
- (legend) green Income by quarter
- @q1 gray January to March | 50000
- @q1+0.3 gray April to June | 50000
- @q1+0.6 gray July to September | 50000
- @dec green October to December | ((@decb 650000))
text @bud Nine months × 12/9 gives __@low=yellow $200,000__, but the year // brings in __@real $800,000__. Use __@budb* the budget__.
--- @adj
# Fix last year's numbers __@ti3 if something changed__
cards h=250
- @a1 ![handshake] __@a1+0.3 It bought // a company__
- @a2 ![trend] __@a2+0.3 The economy // changed__
- @a3 ![factory] __@a3+0.3 Its industry // changed__
--- @why
# Then __@ti4 write down why__
doc Workpaper: materiality ;; Grizzly Inc., planning, October
- @w1 The line | __@w1b Income before taxes__
- @w2 The amount | $4,000,000, annualized
- @w3 The percentage | __@w3b 5%__, from firm policy
- @w4 The reasons | __@w4b* Owners and bank follow it, and it is steady__
- (hl@w5) @w5 Overall materiality | $200,000
```

Before you trust that $4 million, [ti1] look back. [y1] Grizzly made [y1b] 3.9 million two years ago, [y2] and [y2b] 4.1 million last year. [y3] So [y3b] 4 million fits. [toy] It wouldn't fit everywhere. [q1] A toy store earns a little in each quarter, [dec] and then [decb] most of its money before Christmas. [ti2] Take nine months of that, and multiply, [bud] and you get [low] $200,000. The real year is [real] four times that. So for a business with a season, use [budb] the budget. [adj] And you often start from [ti3] last year's numbers, or a budget, so adjust them if something big has changed. [a1] Maybe the company bought another one. [a2] Maybe the economy changed, [a3] or its whole industry did. [why] When you're done, [ti4] write it down, so that somebody else can see how you got there. [w1] The line is [w1b] income before taxes. [w2] The amount is $4 million, for a full year. [w3] The percentage is [w3b] 5%, from our firm's policy. [w4] Then come the reasons. [w4b] The owners and the bank follow that line, and it's steady. [w5] And all of that gives us $200,000.

## When income is the wrong line (line)

```screen
# __@ti1 Other companies__ need another line
cards h=230
- @r1 ![bank] A bank or a fund ;; __@r1b* Total assets__ ;; @r1c 0.5% to 1%
- @r2 ![donated-food] A charity or a city ;; __@r2b* Total expenses__ ;; @r2c 0.5% to 1%
- @r3 ![stake] Readers watch net assets ;; __@r3b* Total equity__ ;; @r3c 1% to 2%
- @r4 ![coaster] Income is tiny, or jumps ;; __@r4b* Total revenue__ ;; @r4c 0.5% to 1%
small These are common ranges in firms' own guidelines
--- @bad
# __@ti2 Grizzly Inc.'s bad year__
table Its line | Amount | Percentage | Materiality
- @i1 Income before taxes | ((@i1b=black $30,000)) | 5% | @i2 ((@i2b=black $1,500))
- @v1 Total revenue | $40,000,000 | @v2 0.5% | @v3 ((@v3b $200,000))
list plain
- @rec With $1,500, we would be __@recb=yellow checking every receipt__
- @same It is the same bakery, so __@sameb* the number should be close__
```

Income isn't always the right line. It depends on [ti1] what the readers watch. [r1] For a bank or an investment fund, it's [r1b] total assets, [r1c] at half a percent to 1%. [r2] A charity or a city doesn't try to make a profit, so use [r2b] total expenses, [r2c] half a percent to 1%. [r3] If the readers watch net assets, it's [r3b] equity, [r3c] at 1 to 2%. [r4] And if income is close to zero, or it jumps around, use [r4b] revenue, [r4c] at half a percent to 1%. [bad] Say that [ti2] Grizzly has a bad year. [i1] It only earns [i1b] $30,000. [i2] 5% of that is [i2b] $1,500, [rec] and we'd be [recb] checking every receipt in the building. [v1] But revenue is still $40 million. [v2] Take half of 1%, [v3] and we're back at [v3b] $200,000. [same] It's still the same bakery, so [sameb] the number should be close, too.

## A year with a fire in it (fire)

```screen
# One strange year __@ti1=yellow bends the number__
[left 38]
image burned-bakery 1:1 w=480
[right]
table Grizzly Inc. | This year
- A normal year's income | $4,000,000
- @f1 __@f1b A fire__ in one bakery | (3,500,000)
- (total) @f2 Income before taxes | ((@f2b=black $500,000))
text @f3 5% of that is only __@f3b=yellow $25,000__
--- @ask
# But the bakery __@ti2 didn't shrink__
stack max=200000 A normal year
- @n1 green 200000 __@n1b $200,000__
stack max=200000 With the fire
- @n2 gray 25000 $25,000 ;; __@n2b=yellow Only an eighth of it__
text @know The readers know __@knowb a fire is rare__, so __@add leave it out__. // This is __@norm* normalizing__.
--- @gain
# It works __@ti3 the other way__, too
columns h=370 $ lines=2
- (legend) green Materiality, at 5% of income before taxes
- @g0 gray The fire // Income: $500,000 | ((@g0b=black 25000))
- @g4 green A normal year // Income: $4,000,000 | ((@g4b 200000))
- @g1 gray __@g1b A building sold__ // Income: __@g2 $6,000,000__ | ((@g3b=black 300000))
text @avg If every year is different, use __@avgb* an average__ of recent years
```

Now a harder one. Go back to the good year, but there's [f1] been [f1b] a fire. It cost $3.5 million, [f2] so income falls to [f2b] $500,000. [f3] 5% of that is only [f3b] $25,000. So [ti1] one strange year bends the number. [ask] Is that what we want? [n1] A normal year gives us [n1b] $200,000, [n2] and this is only [n2b] an eighth of that. But [ti2] it's the same bakery, with the same readers, [know] and they know that [knowb] a fire doesn't happen every year. [add] So we leave it out, and use a normal year. That's called [norm] normalizing. [gain] [ti3] It works the other way, too. [g0] The fire made the number [g0b] too small. [g1] Now say there's no fire, but Grizzly [g1b] sells a building, at a gain of $2 million. Income goes up to [g2] $6 million, and the number goes to [g3b] $300,000. That's too high, because of one sale. [g4] So take the gain out, and it's [g4b] $200,000 again. [avg] And if every year is a strange one, you can use [avgb] an average.

## A lower number for one item (item)

```screen
# __@ti1 The CEO's own truck company__
[left 38]
image ceo-truck 1:1 w=500
[right]
big @ceo It belongs to Grizzly Inc.'s CEO
list plain
- @c1 Grizzly Inc. paid it __@c1b $50,000__
- @c2 The notes __@c2b=yellow don't mention it__
- @c3 It is a quarter of __@c4 $200,000__
--- @care
# Readers __@ti2 want to know__ about this one
svg h=400
<g data-at="o1" data-fx="sweep"><bar x="0" y="190" width="325" class="green" /></g>
<g data-at="o1"><text x="0" y="316" hl="o1b">$50,000</text><text class="ax" x="0" y="362" hl="rpt">A related party transaction</text></g>
<g data-at="o2" data-fx="fade"><path d="M130 100V272" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="o2"><text x="130" y="28" hl="o2+0.3">$20,000</text><text class="ax" x="130" y="74">For related party transactions</text></g>
<g data-at="o3" data-fx="fade"><path d="M1300 100V272" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="o3"><text x="1300" y="28" text-anchor="middle">$200,000</text><text class="ax" x="1300" y="74" text-anchor="middle">For everything else</text></g>
text @o4 __@o4b* Material__ to this disclosure, at a quarter of the overall number
--- @which
# What gets __@ti3 a lower number__ of its own?
buckets h=190
- @x1 ![boss] __@less A smaller mistake matters__
  - @x1 __@x1b* Related party transactions__
  - @x2 __@x2b* What executives are paid__
  - @x3 __@x3b* A key disclosure__ // in a regulated industry
- @z1 ![scale] Not a reason
  - @z1 The balance __@z1b=yellow is small__
  - @z2 It had __@z2b=yellow errors last year__
```

$200,000 is for the statements as a whole. But one item can have [ti1] a lower number of its own. [ceo] Grizzly's CEO also owns a truck company. [c1] Grizzly paid it [c1b] $50,000 this year, [c2] and [c2b] the notes don't mention it. [c3] That's only a quarter of [c4] $200,000, so it looks small. [care] But [ti2] readers want to know when the boss is on both sides of a deal. [o1] That's [rpt] a related party transaction. So when we planned the audit, [o2] we set a separate number for those: $20,000. [o3] The rest of the statements keep $200,000. And this [o1b] $50,000 is over its own line, [o4] so it's [o4b] material. [which] What else gets [ti3] a lower number? [x1] [x1b] Related parties, [x2] [x2b] what executives are paid, [x3] and [x3b] a key disclosure in a regulated industry. The reason is always the same: [less] even a smaller mistake would matter to the readers. [z1] [z1b] A small balance isn't a reason, [z2] and neither is an account that [z2b] had errors last year.

## Small mistakes that matter (small)

```screen
# __@fk=yellow $50,000__, back in __@ti1 the bad year__
table Grizzly Inc. | As reported | Without the fake sale
- Revenue | $40,000,000 | @s2 $39,950,000
- Expenses | (39,970,000) | (39,970,000)
- (total) @s1 Income before taxes | ((@s1b=black $30,000)) | @s3 ((@s3b ($20,000)))
list plain
- @nb It is far below __@nb+0.4 $200,000__
- @s4 It is still __@s4b* material__: the profit __@s4c=yellow was really a loss__
--- @sig
# __@ti2 What does the mistake do?__
cards h=165
- @d1 ![tilted-scale] __@d1b* Turns a loss // into a profit__
- @d2 ![loan] __@d2b* Hides a broken // loan agreement__
- @d3 ![cash-chest] __@d3b* Raises // a bonus__
- @d4 ![covered-eyes] __@d4b* Is part of fraud, // or an illegal act__
- @d5 ![trend] __@d5b* Hides a change // in a trend__
--- @ro
# A real one, over __@ti3 one penny__
logo rollins
[left 38]
image termites 1:1 w=480
[right]
table First quarter of 2016 | Per share
- @p1 Where it was heading | ((@p1b=black $0.14))
- @p2 What analysts expected | ((@p2b=black $0.15))
- @p3 What it reported | ((@p3b $0.15))
text @cut It cut __@tm $1.3 million__ of its termite reserve, // and __@ter two other reserves__, __@cutb=yellow* without enough support__
--- @res
# On size alone, it was __@ti4=yellow small__
logo rollins
text @q1 "__@q1b=line We came in at 14.59 cents__"
stack max=2.56 5% of the quarter's income before taxes: about $2.6 million
- @q2 green 1.3 __@q2b $1.3 million__, for termite claims ;; @q3 __@q3b* About 2.5%__ (we worked it out)
- @q1 gray 1.26
text @q4 Rollins paid __@q4b $8 million__, without admitting or denying it
small SEC, order against Rollins, Inc., April 18, 2022
```

And sometimes, the size isn't the point. [ti1] Go back to the bad year, when Grizzly [s1] reported [s1b] $30,000. We find a fake sale of [fk] $50,000. [nb] The number is $200,000, so it looks like nothing. [s2] But take it out, [s3] and the company [s3b] lost $20,000. [s4] So it's [s4b] material, because [s4c] the profit was really a loss. [sig] That's what nature means: [ti2] what does the mistake do? [d1] It can [d1b] turn a loss into a profit. [d2] It can [d2b] hide that a loan agreement was broken, [d3] [d3b] raise somebody's bonus, [d4] [d4b] be part of a fraud, or an illegal act, [d5] or [d5b] hide a change in a trend. [ro] Here's a real one. Rollins owns Orkin, the pest control company. [p1] In early 2016, it was heading for [p1b] 14 cents a share, [p2] and analysts expected [p2b] 15. That's [ti3] one penny short. The SEC says that it [cut] cut the money set aside for termite claims by [tm] $1.3 million, and [ter] two other reserves, too, [cutb] without enough support. [p3] And it reported [p3b] 15. [res] [q1] The SEC's order quotes this line: [q1b] "We came in at 14.59 cents." That rounds up. [q2] Now look at the size. [q2b] $1.3 million was [q3] [q3b] about 2.5% of the quarter's income before taxes. That's our own math, for that one reserve, [ti4] and it's only half of the usual 5%. But the SEC says that without the cuts, Rollins would have missed by a penny. [q4] The company paid [q4b] $8 million to settle, without admitting or denying the findings.

## Three more clients (three)

```screen
# __@ti1 Which line__ would you use?
cards h=260
- @e1 ![shop] A clothing shop ;; Steady income, $900,000 in six months ;; @e2 __@e2b* Income before taxes__
- @e3 ![food-volunteers] A food bank ;; Spends $6,000,000 a year ;; @e4 __@e4b* Total expenses__
- @e5 ![bank] A small bank ;; Assets of $800,000,000 ;; @e6 __@e6b* Total assets__
--- @math
# The line, __@ti2 times a percentage__
table | The line | Percentage | Materiality
- @a1 The clothing shop | @a1 __@a1b $1,800,000__, // annualized | @a2 5% | @a3 ((@a3b $90,000))
- @a4 The food bank | $6,000,000 | @a4 1% | @a5 ((@a5b $60,000))
- @a6 The bank | $800,000,000 | @a6 0.5% | @a7 ((@a7b $4,000,000))
--- @pub
# A public company: __@ti3 one number, two opinions__
buckets h=230
- @u1 ![report] The financial statements
  - @u1 __@u1b Materiality__
- @u2 ![safe] Internal control // over financial reporting
  - @u2 __@u2b* The same materiality__
small This is the PCAOB's rule for an integrated audit, one that covers both
```

Let's do three more. [ti1] For each one, ask what the readers watch. [e1] A clothing shop has a steady profit, so it's [e2] [e2b] income. [e3] A food bank gives food away, so it's [e4] [e4b] expenses. [e5] And a small bank is all about its loans and deposits, so it's [e6] [e6b] assets. [math] Now [ti2] the percentages. [a1] The shop earns about the same every month. It made $900,000 in six, so double it, to [a1b] 1.8 million. [a2] At 5%, [a3] that's [a3b] $90,000. [a4] For the food bank, 1% of $6 million [a5] is [a5b] $60,000. [a6] And for the bank, half of 1% of $800 million [a7] is [a7b] $4 million. [pub] And some public companies get what's called an integrated audit. That's one audit with [ti3] two opinions. [u1] One is on the financial statements, and it needs [u1b] a materiality. [u2] The other is on internal control over financial reporting. So do we set a second number for that? No. Both use [u2b] the same one.

## The whole thing on one screen (recap)

```screen
# From a benchmark to a number
recap
- @r1 :users: The readers | A mistake that would change __@z1* a reasonable user's__ judgment
- @r2 :list-checks: The line | What __@z2* those readers watch__ most
- @r3 :calendar-range: The year | Annualize it, and __@z3* leave out one-time events__
- @r4 :percent: The percentage | __@z4* From the firm__, not from the standards
- @r5 :handshake: Special items | __@z5* A lower number__, where a smaller mistake matters
- @r6 :scale: Every mistake | Its size, and __@z6* what it does__
```

So, here's how you get to a number. [r1] A mistake is material if it would change [z1] a reasonable user's judgment. [r2] Pick the line that [z2] those readers watch. [r3] Make it a full year, and [z3] leave out anything that won't happen again. [r4] Take a percentage, [z4] from your firm's policy, because the standards don't have one. [r5] Set [z5] a lower number for items where a smaller mistake would matter. [r6] And when you find a mistake, look at its size, and at [z6] what it does.

## Where to go next (outro)

[links] Grizzly's number is $200,000. [next] In the next video, three mistakes of $80,000 get past us, and we'll see why nobody tests with the full $200,000. [date] Get a glass of water first.
