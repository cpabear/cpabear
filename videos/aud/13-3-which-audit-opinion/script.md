---
number: 13.3
title: Which opinion? // Material, pervasive, or neither
subtitle: Two questions lead to every opinion
bear: scale
voice: Rob
spoken: shine
links: Audit Reports: the chapter, sample reports, and simulations
---

## When the opinion can't be clean (hook)

```screen
# Not every report __@ti1 is clean__
[left 38]
image torn-report 1:1 w=460
[right]
big @mod __@mod+0.6* A modified opinion__
list plain
- @qu __@qu+0.1 Qualified__
- @ad __@ad+0.1 Adverse__
- @di A __@di+0.3 disclaimer__ of opinion
--- @pen
# An audit __@non+0.8 with no opinion__
[left 38]
image government 1:1 w=480
[right]
big The Defense Department
list plain
- @yr Fiscal 2025: __@non=yellow* no opinion__
- @eig __@eig+0.3* The eighth year__ in a row
- @nam Its reports now say "Department of War"
small Department of War, Office of Inspector General, report DOWIG2-2026-081, May 2026
--- @quo
# We __@ti3 could not find out__
text @quo "...could not provide __@qu2=line sufficient reliable evidence__ // to demonstrate that the statements were fairly presented..."
list plain
- @not It does not say that // the statements __@not+0.8=yellow* are wrong__
- @dis That is a __@dis+0.4* disclaimer__
small @quo Inspector general, report DOWIG2-2026-081, May 2026
```

When auditors can't give a clean opinion, [ti1] they give [mod] a modified one. There are three kinds. [qu] Qualified, [ad] adverse, [di] and a disclaimer of opinion. [pen] Here's a real one. The Defense Department gets one audit of everything that it has. [yr] For fiscal 2025, its inspector general [non] gave no opinion, and that was [eig] the eighth year in a row. [nam] Its reports now call it the Department of War. [quo] The report says that the department couldn't provide [qu2] "sufficient reliable evidence." So the auditors [ti3] couldn't find out if the statements are right. [not] That isn't the same as saying that they're wrong. [dis] It's a disclaimer. [title] In this video, we'll [grid] ask two questions that lead to every opinion. Then we'll take one company. First, it gets [one] one number wrong, and then [many] nearly all of them. We'll see [pervasive] what pervasive means. Then we'll lose some of [flood] the evidence, and then [refuse] most of it. And we'll finish with [words] the words in the report, and [sort] three quick cases.

## Two questions (grid)

```screen
# A clean opinion __@ti1 needs two things__
buckets h=200
- @fair ![report] Fair statements
  - @fair They __@fair+0.8* follow the rules__
- @evi ![magnifier] Enough evidence
  - @evi So that we can __@evi+1.0* say that they do__
text @kod Our client is Kodiak Corp. It sells furniture, and it is __@non2 a nonissuer__.
--- @gr
# __@q1 What is the problem__, and __@q2 how far does it go__?
svg h=700
<text data-at="h1" x="400" y="50" font-weight="500" hl="h1+0.2">Material, not pervasive</text><text data-at="h2" x="1005" y="50" font-weight="500" hl="h2+0.2">Material and pervasive</text>
<path d="M0 84H1580" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 384H1580M370 84V684M975 84V684" />
<g data-at="r1"><text x="0" y="222" font-weight="500" hl="r1+0.2">It is misstated</text><text x="0" y="276" class="ax">We know</text></g>
<g data-at="r2"><text x="0" y="496" font-weight="500" hl="r2+0.2">Not enough</text><text x="0" y="548" font-weight="500" hl="r2+0.2">evidence</text><text x="0" y="602" class="ax">We can't tell</text></g>
<circle data-at="cells+0.0" data-fx="fade" cx="672" cy="234" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.3" data-fx="fade" cx="1277" cy="234" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.6" data-fx="fade" cx="672" cy="534" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.9" data-fx="fade" cx="1277" cy="534" r="14" fill="var(--ahead)" />
--- @im
# And if it is __@ti3 not material__?
[left 38]
image scale 1:1 w=460
[right]
big The problem is too small to matter
list plain
- @im Then it is __@im+0.3=yellow* not on the grid__
- @cl The opinion __@cl+0.3* stays clean__
```

[kod] Our client is Kodiak Corp. It sells furniture, and it's [non2] not a public company. For a clean opinion, [ti1] we need two things. [fair] The statements have to be fair, so they follow the accounting rules. [evi] And we need enough evidence to say so. [gr] When one of those is missing, [q1] the first question is, which one? [r1] Maybe the statements are misstated, and we know it. [r2] Or maybe we can't get the evidence, so we can't tell. [q2] The second question is, how far does it go? [h1] It can be material, but limited to one part. [h2] Or it can be material and pervasive, and that means it reaches a large part of the statements. [cells] So there are four boxes, and we'll fill them one at a time. [im] And what if a problem [ti3] isn't material at all? Then it isn't on the grid, [cl] and the opinion stays clean.

## One number is wrong (one)

```screen
# Kodiak Corp. has __@ti1 some old sofas__
[left 38]
image old-sofas 1:1 w=500
[right]
list plain
- @les They will sell for __@les2* $900,000 less__ // than they cost, which is __@matl material__
- @gap The rules: __@gap+0.3 write them down__
- @ref Kodiak Corp. __@ref+0.3=yellow* won't do it__
--- @lin
# What does that __@ti2 get wrong__?
[left 52]
svg h=644
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="800" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="66" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 94H756" />
<text x="44" y="156" class="ax">Balance sheet</text>
<text x="44" y="222" hl="k1*">Cash</text>
<text x="44" y="284" hl="k3*">Receivables</text>
<text x="44" y="346" hl="t1=yellow*">Inventory</text>
<text x="44" y="408">Buildings</text>
<text x="44" y="470">Payables</text>
<text x="44" y="532" hl="k3+1.0*">Debt</text>
<text x="44" y="594" hl="t3+1.6=yellow*">Equity</text>
<text x="424" y="156" class="ax">Income statement</text>
<text x="424" y="222" hl="k2*">Sales</text>
<text x="424" y="284" hl="t2=yellow*">Cost of sales</text>
<text x="424" y="346">Wages</text>
<text x="424" y="408" hl="t3=yellow*">Income tax</text>
<text x="424" y="470" hl="t3+0.8=yellow*">Net income</text>
</g>
[right]
note @t1 Inventory is too high ;; And what comes from it
note @ok The rest is right ;; A reader can still use it
--- @g1
# Misstated, __@ti3 in one place__
svg h=700
<text x="400" y="50" font-weight="500" hl="gc1">Material, not pervasive</text><text x="1005" y="50" font-weight="500">Material and pervasive</text>
<path d="M0 84H1580" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 384H1580M370 84V684M975 84V684" />
<g><text x="0" y="222" font-weight="500" hl="gr1">It is misstated</text><text x="0" y="276" class="ax">We know</text></g>
<g><text x="0" y="496" font-weight="500">Not enough</text><text x="0" y="548" font-weight="500">evidence</text><text x="0" y="602" class="ax">We can't tell</text></g>
<g data-at="a1!"><picture name="old-sofas" x="510" y="346" width="220" height="220" /><text x="642" y="222" font-weight="500" hl="a1+0.3*">Qualified</text><text x="642" y="276" class="ax">Old sofas</text></g>
<circle cx="1277" cy="234" r="14" fill="var(--ahead)" />
<circle cx="672" cy="534" r="14" fill="var(--ahead)" />
<circle cx="1277" cy="534" r="14" fill="var(--ahead)" />
--- @ex
# A qualified opinion __@ti4 has an "except for"__
[left 38]
image signs-report 1:1 w=480
[right]
list plain
- @ex The statements are fair, // __@ex2* except for this__
- @fix If Kodiak Corp. fixes it, // the opinion __@fix2* is clean__
```

Kodiak has [ti1] some old sofas. [les] They'll sell for [les2] $900,000 less than they cost, and for Kodiak, that's [matl] material. [gap] The accounting rules say to write them down to what they'll sell for, [ref] and Kodiak won't do it. [lin] So what does that [ti2] get wrong? [t1] Inventory is too high. [t2] Cost of sales is too low. [t3] And that changes the tax, net income, and equity. [ok] But look at the rest. [k1] Cash is right. [k2] Sales are right. [k3] So are the receivables and the debt. You can still use most of this. [g1] So it's [gr1] misstated, and [ti3] it's [gc1] in one place. [a1] That's a qualified opinion. [ex] It says that [ti4] the statements are fair, [ex2] except for this one thing. [fix] And if Kodiak changes its mind and writes them down, [fix2] the opinion is clean.

## Nearly everything is wrong (many)

```screen
# Now Kodiak Corp. gets __@ti1 a lot more wrong__
cards h=230
- @co ![covered-store] __@co+0.4 A company__ ;; It owns one, and // leaves it out
- @de ![loan] __@de+0.3 Debt__ ;; It leaves out // some of its own
- @sa ![calendar] __@sa+0.3 Sales__ ;; Every store // records them early
--- @lin2
# The same statements, __@ti2 line by line__
[left 52]
svg h=644
<g style="font-family:'Source Serif 4',serif;font-size:36px">
<rect x="0" y="0" width="800" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="66" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 94H756" />
<text x="44" y="156" class="ax">Balance sheet</text>
<text x="44" y="222" hl="w3=yellow*">Cash</text>
<text x="44" y="284" hl="w1+0.6=yellow*">Receivables</text>
<text x="44" y="346" hl="w3+0.3=yellow*">Inventory</text>
<text x="44" y="408" hl="w3+0.6=yellow*">Buildings</text>
<text x="44" y="470" hl="w3+0.9=yellow*">Payables</text>
<text x="44" y="532" hl="w2=yellow*">Debt</text>
<text x="44" y="594" hl="w3+1.2=yellow*">Equity</text>
<text x="424" y="156" class="ax">Income statement</text>
<text x="424" y="222" hl="w1=yellow*">Sales</text>
<text x="424" y="284" hl="w3+1.5=yellow*">Cost of sales</text>
<text x="424" y="346" hl="w3+1.8=yellow*">Wages</text>
<text x="424" y="408" hl="w3+2.1=yellow*">Income tax</text>
<text x="424" y="470" hl="w3+2.4=yellow*">Net income</text>
</g>
[right]
note @no "Except for" does not work ;; There is not much left to use
--- @g2
# Misstated, __@ti3 and pervasive__
svg h=700
<text x="400" y="50" font-weight="500">Material, not pervasive</text><text x="1005" y="50" font-weight="500" hl="gc2">Material and pervasive</text>
<path d="M0 84H1580" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 384H1580M370 84V684M975 84V684" />
<g><text x="0" y="222" font-weight="500" hl="gr2">It is misstated</text><text x="0" y="276" class="ax">We know</text></g>
<g><text x="0" y="496" font-weight="500">Not enough</text><text x="0" y="548" font-weight="500">evidence</text><text x="0" y="602" class="ax">We can't tell</text></g>
<g><picture name="old-sofas" x="510" y="346" width="220" height="220" /><text x="642" y="222" font-weight="500">Qualified</text><text x="642" y="276" class="ax">Old sofas</text></g>
<g data-at="a2!"><picture name="torn-report" x="1115" y="346" width="220" height="220" /><text x="1247" y="222" font-weight="500" hl="a2+0.3*">Adverse</text><text x="1247" y="276" class="ax">Wrong all over</text></g>
<circle cx="672" cy="534" r="14" fill="var(--ahead)" />
<circle cx="1277" cy="534" r="14" fill="var(--ahead)" />
--- @ac
# A real one, __@ti4 from a city__
[left 38]
image beach-hotel 1:1 w=480
[right]
big Atlantic City, 2024
text @acq "...__@acq+0.1=line do not present fairly__, // in accordance with accounting principles // generally accepted in the // United States of America..."
small @ac City of Atlantic City, report of audit, 2024
--- @two
# The same report has __@ti5 a second opinion__
buckets h=190
- @us ![torn-report] Under U.S. GAAP
  - @us They __@us+0.3=yellow* do not present fairly__
- @nj ![statehouse] Under New Jersey's rules
  - @njo They __@njo+0.4* are fair__
text @why It comes from __@why+0.7* the state's rules__, not from trouble at the city, // and many towns in New Jersey __@man* get the same one__
small @us City of Atlantic City, report of audit, 2024
```

Now let's change the facts, so that [ti1] a lot more is wrong. [co] Kodiak owns another furniture company, and it leaves that company out of its statements. [de] It leaves out some of its own debt. [sa] And all of its stores record sales too early. [lin2] So go through [ti2] the same lines again. [w1] Sales and receivables are wrong. [w2] Debt is wrong. [w3] And the company that's missing changes almost everything else. [no] You can't say "except for" now. There isn't much left. [g2] So it's still [gr2] misstated, but [ti3] now it's [gc2] pervasive. [a2] That's an adverse opinion. It says that the statements do not present fairly. [ac] Here's [ti4] a real one. Atlantic City's auditor wrote that its 2024 statements [acq] "do not present fairly" under U.S. accounting rules. [two] But the same report has [ti5] a second opinion. [us] Under U.S. GAAP, it's adverse. [nj] But New Jersey has accounting rules of its own for its cities, [njo] and under those, the statements are fair. [why] So the adverse opinion comes from the state's rules, and not from trouble at the city. Many towns in New Jersey [man] get the same one.

## What makes it pervasive (pervasive)

```screen
# There are __@ti1 three ways__ to be pervasive
svg h=560
<rect x="0" y="0" width="340" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="36" y="34" width="210" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+0.30" data-fx="sweep" x="36" y="29" width="210" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="66" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+0.42" data-fx="sweep" x="36" y="61" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="98" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+0.54" data-fx="sweep" x="36" y="93" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="130" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="36" y="162" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+0.78" data-fx="sweep" x="36" y="157" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="194" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+0.90" data-fx="sweep" x="36" y="189" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="226" width="210" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+1.02" data-fx="sweep" x="36" y="221" width="210" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="258" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+1.14" data-fx="sweep" x="36" y="253" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="290" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="36" y="322" width="210" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+1.38" data-fx="sweep" x="36" y="317" width="210" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="36" y="354" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p1+1.50" data-fx="sweep" x="36" y="349" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<g data-at="p1"><text x="0" y="478" font-weight="500">1. Spread out</text><text x="0" y="532" class="ax">Many accounts</text></g>
<rect x="590" y="0" width="340" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="626" y="34" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="626" y="66" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="626" y="98" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+0.54" data-fx="sweep" x="626" y="93" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="130" width="210" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+0.66" data-fx="sweep" x="626" y="125" width="210" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="162" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+0.78" data-fx="sweep" x="626" y="157" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="194" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+0.90" data-fx="sweep" x="626" y="189" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="226" width="210" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+1.02" data-fx="sweep" x="626" y="221" width="210" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="258" width="268" height="10" rx="5" fill="var(--line)" />
<rect data-at="p2+1.14" data-fx="sweep" x="626" y="253" width="268" height="20" rx="4" class="ink yellow" style="stroke:none" />
<rect x="626" y="290" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="626" y="322" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="626" y="354" width="268" height="10" rx="5" fill="var(--line)" />
<g data-at="p2"><text x="590" y="478" font-weight="500">2. One large part</text><text x="590" y="532" class="ax">Only one place</text></g>
<rect x="1180" y="0" width="340" height="400" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1216" y="34" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="66" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="98" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="130" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="162" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="194" width="268" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="226" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="322" width="210" height="10" rx="5" fill="var(--line)" />
<rect x="1216" y="354" width="268" height="10" rx="5" fill="var(--line)" />
<text x="1216" y="294" style="font-family:'Source Serif 4',serif;font-size:36px" hl="p3+0.3=yellow*">Note 1</text>
<g data-at="p3"><text x="1180" y="478" font-weight="500">3. A disclosure</text><text x="1180" y="532" class="ax">Readers need it</text></g>
--- @land
# One asset, and __@ti2 still pervasive__
big Kodiak Corp.'s assets: __@tot $20 million__, with land at __@ln $13 million__
stack max=20
- @pl green 4 $4 million ;; The land's cost
- @pl2 (hatch) 9 __@pl2+0.2=yellow* $9 million__ ;; Too much
- @re gray 7 $7 million ;; The rest
text @big It is wrong by __@big2* 45%__ of all the assets, so the opinion is __@adv* adverse__
```

So [ti1] what makes something pervasive? There are three ways. [p1] It's spread out, over a lot of accounts. That was the last case. [p2] Or it's in one place, but that's a large part of the statements. [p3] Or it's a disclosure, and readers can't understand the statements without it. [land] The second one is easy to miss, so let's put numbers on it. [tot] Say that Kodiak reports $20 million of assets. One piece of land is in there for [ln] $13 million. [pl] But it cost $4 million, [pl2] so it's $9 million too high. [re] The other $7 million is fine. [ti2] So only one asset is wrong. [big] But it's wrong by [big2] 45% of all the assets that the company reports. That's pervasive, and the opinion is [adv] adverse.

## Some of the evidence is gone (flood)

```screen
# A flood in __@ti1 one warehouse__
[left 38]
image flooded-sofas 1:1 w=500
[right]
list plain
- @ct The count sheets for // $900,000 of sofas __@ct2=yellow* are ruined__
- @ot We tried __@ot+0.4 every other way__ to check
- @kn Is the number wrong? // __@kn+0.7=yellow* We can't tell__
--- @g3
# Not enough evidence, __@ti2 in one place__
svg h=700
<text x="400" y="50" font-weight="500" hl="gc3">Material, not pervasive</text><text x="1005" y="50" font-weight="500">Material and pervasive</text>
<path d="M0 84H1580" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 384H1580M370 84V684M975 84V684" />
<g><text x="0" y="222" font-weight="500">It is misstated</text><text x="0" y="276" class="ax">We know</text></g>
<g><text x="0" y="496" font-weight="500" hl="gr3">Not enough</text><text x="0" y="548" font-weight="500" hl="gr3">evidence</text><text x="0" y="602" class="ax">We can't tell</text></g>
<g><picture name="old-sofas" x="510" y="346" width="220" height="220" /><text x="642" y="222" font-weight="500">Qualified</text><text x="642" y="276" class="ax">Old sofas</text></g>
<g><picture name="torn-report" x="1115" y="346" width="220" height="220" /><text x="1247" y="222" font-weight="500">Adverse</text><text x="1247" y="276" class="ax">Wrong all over</text></g>
<g data-at="a3!"><picture name="flooded-sofas" x="510" y="646" width="220" height="220" /><text x="642" y="522" font-weight="500" hl="a3+0.3*">Qualified</text><text x="642" y="576" class="ax">A flood</text></g>
<circle cx="1277" cy="534" r="14" fill="var(--ahead)" />
--- @wd
# Qualified, with __@ti3 one more word__
buckets h=190
- @e1 ![old-sofas] We know it is wrong
  - @e1b "...except for the // __@e1c effects__ of the matter..."
- @e2 ![flooded-sofas] We can't tell
  - @e2b "...except for the __@pos* possible__ // effects of the matter..."
```

Now go back to the start, and say that nothing is wrong, as far as we know. But there's been [ti1] a flood in one of Kodiak's warehouses. [ct] The count sheets for $900,000 of sofas [ct2] are ruined. [ot] We tried every other way to check that number, and nothing worked. [kn] So is it wrong? We can't tell. It might be perfect. [g3] This time, the problem is [gr3] the evidence, [ti2] and it's [gc3] in one place. [a3] So that's a qualified opinion, too. [wd] But read the words closely. [ti3] There's one more. [e1] When we know that it's wrong, [e1b] we write "except for [e1c] the effects of the matter." [e2] When we can't tell, [e2b] we write "except for the [pos] possible effects." There may not be any effects at all.

## Most of the evidence is gone (refuse)

```screen
# The managers __@ti1 just say no__
cards h=230
- @n1 ![envelope] __@n1+0.4 Customers__ ;; We can't // write to them
- @n2 ![watched-count] __@n2+0.4 The count__ ;; We can't // watch it
- @n3 ![locked-files] __@n3+0.4 Records__ ;; We can't // see them
--- @st
# When managers say no, __@ti2 we go step by step__
svg h=440
<trail y="170" stops="t1 190, t2 625, t3 1060, t4 1495" />
<g data-at="t1"><icon name="message-circle" x="190" y="76" size="60" /><text x="190" y="246" text-anchor="middle" font-weight="500" hl="t1+0.4">Ask</text><text x="190" y="304" text-anchor="middle" class="ax">The managers,<tspan x="190" dy="50">to change it</tspan></text></g>
<g data-at="t2"><icon name="users" x="625" y="76" size="60" /><text x="625" y="246" text-anchor="middle" font-weight="500" hl="t2+0.7">Tell</text><text x="625" y="304" text-anchor="middle" class="ax">Those charged<tspan x="625" dy="50">with governance</tspan></text></g>
<g data-at="t3"><icon name="search" x="1060" y="76" size="60" /><text x="1060" y="246" text-anchor="middle" font-weight="500" hl="t3+0.4">Try</text><text x="1060" y="304" text-anchor="middle" class="ax">Other ways<tspan x="1060" dy="50">to check it</tspan></text></g>
<g data-at="t4"><icon name="file-x" x="1495" y="76" size="60" /><text x="1495" y="246" text-anchor="middle" font-weight="500" hl="t4+1.4">Disclaim</text><text x="1495" y="304" text-anchor="middle" class="ax">Or leave<tspan x="1495" dy="50">the audit</tspan></text></g>
--- @g4
# Not enough evidence, __@ti3 and pervasive__
svg h=700
<text x="400" y="50" font-weight="500">Material, not pervasive</text><text x="1005" y="50" font-weight="500" hl="gc4">Material and pervasive</text>
<path d="M0 84H1580" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 384H1580M370 84V684M975 84V684" />
<g><text x="0" y="222" font-weight="500">It is misstated</text><text x="0" y="276" class="ax">We know</text></g>
<g><text x="0" y="496" font-weight="500" hl="gr4">Not enough</text><text x="0" y="548" font-weight="500" hl="gr4">evidence</text><text x="0" y="602" class="ax">We can't tell</text></g>
<g><picture name="old-sofas" x="510" y="346" width="220" height="220" /><text x="642" y="222" font-weight="500">Qualified</text><text x="642" y="276" class="ax">Old sofas</text></g>
<g><picture name="torn-report" x="1115" y="346" width="220" height="220" /><text x="1247" y="222" font-weight="500">Adverse</text><text x="1247" y="276" class="ax">Wrong all over</text></g>
<g><picture name="flooded-sofas" x="510" y="646" width="220" height="220" /><text x="642" y="522" font-weight="500">Qualified</text><text x="642" y="576" class="ax">A flood</text></g>
<g data-at="a4!"><picture name="cabinet-guard" x="1115" y="646" width="220" height="220" /><text x="1247" y="522" font-weight="500" hl="a4+0.3*">Disclaimer</text><text x="1247" y="576" hl="flt*">They said no</text></g>
--- @pe
# How much of the department __@ti4 got no opinion__?
big The Defense Department's assets, by the opinion on each part
stack max=100
- @pe2 green 42 __@pe2b 42%__ ;; Clean
- @pe3 (hatch) 47 __@pe3b=yellow* 47%__ ;; Disclaimers
- @pe4 gray 11 11% ;; Other
text @pe5 "Except for" can't cover __@pe5+1.0* almost half__
small Inspector general, report DOWIG2-2026-081, May 2026
--- @be
# What if they __@ti5 say no before we start__?
[left 38]
image signing-no 1:1 w=480
[right]
list plain
- @b1 A new client won't show us // __@b1b=yellow* most of its records__
- @b2 We know that it would // __@b2b end in a disclaimer__
- @b3 We __@b3+0.3* don't take the audit__, // unless a law requires one
```

For the last box, there's no flood. Kodiak's managers [ti1] just say no. [n1] We can't write to its customers. [n2] We can't watch the count. [n3] And we can't see the records of the largest company that it owns. [st] When managers do that, [ti2] we go step by step. [t1] First, we ask them to change their minds. [t2] If they won't, we tell those charged with governance. [t3] Then we try to check it some other way. [t4] And if too much is still missing, we disclaim, or we leave the audit, if we can. [g4] So we [gr4] don't have enough evidence, and [ti3] it's [gc4] pervasive. [a4] That's a disclaimer. We don't express an opinion at all. And it doesn't matter [flt] whose fault it is. A flood that ruined all of the records would lead to the same one. [pe] Now go back to the Defense Department. Its parts get [ti4] opinions of their own. [pe2] For fiscal 2025, the parts with a clean opinion had [pe2b] 42% of its assets. [pe3] The parts with a disclaimer had [pe3b] 47%. [pe4] Everything else had 11%. [pe5] You can't write "except for" about almost half. [be] And what if the managers [ti5] say no before we start? [b1] Say that a new client won't show us [b1b] most of its records. [b2] We already know that it would [b2b] end in a disclaimer. [b3] So we don't take the audit, unless a law requires one.

## The words in the report (words)

```screen
# Each one has __@ti1 its own words__
table The heading (AICPA) | What it says
- @h1 Qualified Opinion | @h1b "except for __@h1c the effects__ of..."
- @h2 Qualified Opinion | @h2b "except for the __@h2c* possible__ effects of..."
- @h3 Adverse Opinion | @h3b "__@h3c do not present fairly__"
- @h4 Disclaimer of Opinion | @h4b "we __@h4c do not express an opinion__"
--- @ba
# Where do we __@ti2 say why__?
buckets h=190
- @no1 ![office] A nonissuer (AICPA)
  - @no1 In the next section, // __@no1b* Basis for Qualified Opinion__
- @is1 ![shares] An issuer (PCAOB)
  - @is1 In its own paragraph, // __@is1b* right after the opinion__
text @sec The SEC usually __@sec2=yellow* won't accept__ statements with a modified opinion
--- @ds
# A disclaimer __@ti3 changes more__
[left 60]
doc Disclaimer of Opinion
- @d1 __@d1b=line We were engaged to audit__
- @d1 the financial statements...
- @d4 We __@d4b=line do not express an opinion__
- @d4 on the accompanying financial statements...
[right]
list plain
- @d1 Not "we __@d1c=yellow* have audited__"
- @d2 No line about // __@d2b=yellow* enough evidence__
- @d3 No __@d3b=yellow* key audit matters__
```

On the exam, you may have to know [ti1] the words, so here they are together, for a company that isn't public. [h1] A qualified opinion for a misstatement [h1b] says "except for [h1c] the effects." [h2] For missing evidence, [h2b] it's [h2c] "the possible effects." [h3] An adverse opinion [h3b] says [h3c] "do not present fairly." [h4] And a disclaimer [h4b] says that we [h4c] "do not express an opinion." [ba] Then we have to [ti2] say why. [no1] For a nonissuer like Kodiak, that goes in the next section, and its name changes, too, [no1b] to "Basis for Qualified Opinion." [is1] For a public company, it goes in its own paragraph, [is1b] right after the opinion. [sec] You won't see many of those, because the SEC usually [sec2] won't accept statements with a modified opinion. [ds] And a disclaimer [ti3] changes more than that. [d1] It says that we [d1b] "were engaged to audit" the statements. It doesn't say that [d1c] we audited them. [d4] Then we say that we [d4b] don't express an opinion. [d2] There's no line that says that we have [d2b] enough evidence. [d3] And there are no [d3b] key audit matters.

## Three quick cases (sort)

```screen
# Three more, __@ti1 and all of them are material__
cards h=230
- @s1 ![sublease] __@s1+0.3 Leases__ ;; Not on the // __@s1b=yellow balance sheet__
- @s2 ![globe] __@s2+0.6 A company abroad__ ;; It won't show us // __@s2b=yellow its records__
- @s3 ![courthouse] __@s3+0.4 A lawsuit__ ;; Recorded, and // __@s3b in the notes__
--- @back
# Ask __@ti2 the two questions__
table | The problem | How far? | Opinion
- @x1 Leases | @x1b Misstated | @x1c A few accounts | @x1d __@x1d* Qualified__
- @x2 A company abroad | @x2b Not enough evidence | @x2c One, and not large | @x2d __@x2d* Qualified__
- @x3 A lawsuit | @x3b __@x3b=yellow* None__ | | @x3d __@x3d* Clean__
```

Let's try three more at Kodiak, [ti1] and all of them are material. [s1] It charges its leases to rent, and puts nothing on [s1b] the balance sheet. [s2] It owns part of a company abroad, and that company won't show us [s2b] its records. [s3] And there's a lawsuit that could cost it millions. It's recorded the way that the rules say, and [s3b] the notes explain it. [back] So ask [ti2] the two questions. [x1] The leases are [x1b] misstated, [x1c] in a few accounts that you can name. [x1d] Qualified. [x2] With the company abroad, [x2b] we don't have enough evidence, [x2c] but it's just one investment, and not a large part of the statements. [x2d] That's qualified, too, for the possible effects. [x3] And the lawsuit? [x3b] There's no problem. Nobody knows how it'll end, but that isn't a misstatement. [x3d] So that one's clean.

## Ask two questions (recap)

```screen
# How to find the opinion
recap
- @r1 :circle-help: What is the problem? | __@z1* Misstated__, or not enough evidence
- @r2 :move-horizontal: How far does it go? | Limited, or __@z2* pervasive__
- @r3 :circle-minus: Qualified | __@z3* "Except for"__ one thing
- @r4 :circle-x: Adverse | __@z4* Misstated__, and pervasive
- @r5 :eye-off: Disclaimer | __@z5* Not enough evidence__, and pervasive
- @r6 :circle-check: Not material | __@z6* Still clean__
```

So here's how to find the opinion. [r1] First, ask what the problem is. [z1] It's misstated, or there isn't enough evidence. [r2] Then ask how far it goes. It's limited to one part, or [z2] it's pervasive. [r3] If it's limited, the opinion is qualified, [z3] "except for" that one thing. [r4] An adverse opinion means that it's [z4] misstated, and it's pervasive. [r5] A disclaimer means that there's [z5] not enough evidence, and it's pervasive. [r6] And if it isn't material, [z6] the opinion is still clean.

## Where to go next (outro)

So the next time that a report isn't clean, look for what went wrong first, and then for how far it goes. [links] The full chapter is free on cpabear.com, along with a sample of each report and simulations. [next] In the next video, we'll write a qualified report ourselves, from the first line to the last. [date] See you there.
