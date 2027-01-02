---
number: 11.7
title: Related parties: // find the deal behind the deal
subtitle: Follow a strange sale back to a family name
bear: aud
voice: Reece
spoken: shine
links: Auditing Related Parties: the chapter, practice questions, and simulations
---

## When one family is on both sides (hook)

```screen
# Who is __@ti1 a related party__?
cards h=250
- @own ![shareholders] __@own+0.2 An owner__
- @ceo ![signs-report] __@ceo+0.2 The boss__
- @fam ![family] __@fam+0.6 Their family__
text @ctl And the companies __@ctl+0.8* that they control__ // Readers have to __@kn know about their deals__
--- @ad
# One family ran __@ti2 Adelphia__
logo adelphia
[left 38]
image cable-tv 1:1 w=500
[right]
list plain
- @ad1 It was one of America's // __@ad1+0.9 largest cable companies__
- @ad2 The founding family had // __@ad2+0.9 other companies, too__
- @ad3 Some of those borrowed money // __@ad3+0.9* together with Adelphia__
--- @debt
# If the family didn't pay, __@ti3=yellow Adelphia had to__
logo adelphia
svg h=390
<g data-at="debt"><icon name="building-2" x="30" y="30" size="56" /><text x="84" y="74">The family's companies</text><path d="M560 60H760V170H1010" fill="none" stroke="var(--quiet)" stroke-width="4" /></g>
<g data-at="debt"><icon name="building-2" x="30" y="260" size="56" /><text x="84" y="304" hl="ti3+0.4=yellow">Adelphia</text><path d="M290 290H760V190H1010" fill="none" stroke="var(--quiet)" stroke-width="4" /></g>
<picture name="bank" x="1140" y="270" width="230" height="200" /><text x="1140" y="330" text-anchor="middle" ring="bn2">$1.6 billion</text><text class="ax" data-at="bn" x="1140" y="382" text-anchor="middle">End of 2000</text>
list
- (x@rep) @rep The annual report __@rep+0.6=yellow* didn't say so__
- (v@aud) @aud Its auditor, Deloitte, __@aud+0.9* had the loan agreements__
small @bn SEC, order against Deloitte & Touche LLP, April 26, 2005
```

A [ti1] related party is somebody who can influence a company. [own] It could be an owner, [ceo] or the boss, [fam] or somebody in their family, [ctl] and it could be a company that they control. You can do business with them. But readers have to [kn] know about it. [ad] Take [ti2] Adelphia. [ad1] It was one of the largest cable companies in America, and one family ran it. [ad2] That family had other companies, too, [ad3] and some of them borrowed money together with Adelphia. [debt] If the family's companies didn't pay, [ti3] Adelphia had to. [bn] At the end of 2000, that was [bn2] $1.6 billion, [rep] and the annual report didn't say so. [aud] Its auditor, Deloitte, had the loan agreements. Later, we'll see what it did. [title] In this video, we'll follow [sale] one strange sale, [strange] ask if strangers would make it, [look] and look for a name that nobody gave us. We'll find [behind] the deal behind the deal, [who] see who counts as a related party, [hidden] and decide what to do when somebody hid one. Then we'll look at [boss] a boss that nobody questions, [note] what the note has to say, [report] and what happens to the opinion.

## Forty old projectors (sale)

```screen
# Who pays this much for __@ti1 old projectors__?
[left 38]
image forgotten-tool 1:1 w=480
[right]
big @cub Cub Entertainment runs movie theaters
text @cub2 It is __@cub2+0.3 not a public company__
table 40 old projectors |
- @what Sold for | $600,000
- @book On the books at | 150,000
- (total) @gain __@gain+0.2 Gain__ | ((@gain2 $450,000))
--- @did
# One sale turned __@ti2* a loss into a profit__
bridge h=430 $
- @b1 (start) Before the sale | -250,000
- @b2 The gain | +450,000
- @b3 (total) Reported profit | ((@b3+0.6 200,000))
--- @bank
# Its bank __@ti3 wants to see a profit__
[left 38]
image banker 1:1 w=500
[right]
list
- (x@pv) @pv That __@pv+0.4 doesn't prove anything__
- (v@pv2) @pv2 But we want to know // __@pv2+1.2* why it happened__
```

We audit [cub] Cub Entertainment, which runs movie theaters. [cub2] It isn't a public company. It had forty [ti1] old projectors that nobody had used in years. [what] In December, somebody bought them all for $600,000. [book] They were on the books at $150,000, [gain] so that's a gain of [gain2] $450,000. [did] Now look at what that sale did. [b1] Without it, Cub lost $250,000 this year. [b2] Add the gain, [b3] and it made $200,000. So one sale [ti2] turned a loss into a profit. [bank] And Cub has a loan, from a bank that [ti3] wants to see a profit. [pv] That doesn't prove anything. [pv2] But when one deal matters this much, we want to know why it happened.

## Would two strangers do this? (strange)

```screen
# Read each line, and ask __@ti1 what a stranger would do__
svg h=580
<rect x="0" y="0" width="820" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Sale agreement</text><path d="M40 104H780" stroke="var(--line)" stroke-width="3" />
<g data-at="c1"><text x="40" y="178">Date</text><text x="780" y="178" text-anchor="end">December 29</text></g>
<g data-at="c2"><text x="40" y="262">Price</text><text x="780" y="262" text-anchor="end">$600,000</text></g>
<g data-at="c3"><text x="40" y="346">Payment</text><text x="780" y="346" text-anchor="end">In 18 months, no interest</text></g>
<g data-at="c4"><text x="40" y="430">Buyer</text><text x="780" y="430" text-anchor="end">Juniper LLC</text></g>
<g data-at="c5"><text x="40" y="514">Signed</text><text x="780" y="514" text-anchor="end">Rosa Vega, CEO</text></g>
</g>
<text data-at="d1" x="900" y="178" hl="d1b">Two days before year-end</text>
<text data-at="d2" x="900" y="262" hl="d2b">A dealer would pay $200,000</text>
<text data-at="d3" x="900" y="346" hl="d3b">Nobody has paid anything yet</text>
<text data-at="d4" x="900" y="430" hl="d4b">It started in November</text>
<text data-at="d5" x="900" y="514" hl="d5b">Nobody else approved it</text>
--- @sut
# This is __@ti2 a significant unusual transaction__
[left 38]
image magnifier 1:1 w=480
[right]
list plain
- @sut1 Unusual, because of // its __@sut1+0.7 size, its timing, or its terms__
- @sut2 Our question: __@sut2+0.5* what is it for?__
text @sut3 No good reason? // Somebody related __@sut3+1.4=yellow* may be behind it__
```

So we read the agreement, and for each line, we ask [ti1] what a stranger would do. [c1] It's dated December 29. [d1] That's [d1b] two days before the year ends. [c2] The price is $600,000. [d2] We call a dealer, who would pay [d2b] about $200,000. [c3] The buyer has 18 months to pay, with no interest, [d3] so [d3b] nobody has paid anything yet. [c4] The buyer is a company called Juniper, [d4] and it [d4b] only started in November. [c5] And Rosa Vega, the CEO, signed it. [d5] We can't find [d5b] anybody else who approved it. [sut] The standards call this [ti2] a significant unusual transaction. [sut1] It's unusual because of its size, its timing, or its terms. [sut2] So we ask what it's for. [sut3] And if there's no good reason for it, there may be a related party behind it.

## Looking past the list (look)

```screen
# Juniper LLC __@ti1=yellow is not on the list__
[left 38]
image checklist 1:1 w=460
[right]
list
- (v@l1) @l1 We asked Cub Entertainment // for __@l1+0.8* its related parties__
- (x@l1b) @l1b Its list doesn't have __@l1b+0.6=yellow* Juniper LLC__
--- @l2
# So we ask Rosa __@ti4 who the buyer is__
[left 38]
image boss 1:1 w=480
[right]
text @l3 "Just a company // __@l3+0.7=line that wanted some projectors__"
text @l4 The names that matter most // are the ones that __@l4b=yellow* they leave out__
--- @where
# So where else __@ti2 can a name turn up__?
cards h=210
- @w1 ![board] __@w1+0.2 The minutes__
- @w2 ![contract] __@w2+0.2 Contracts__
- @w3 ![letter] __@w3+0.3 The bank's answer__
- @w4 ![filing-cabinet] __@w4+0.2* Last year's files__
--- @match
# Two papers, and __@ti3 the same address__
[left 50]
doc State record ;; Juniper LLC
- @s1 Started | November 6
- @s2 Address | __@same* 14 Alder Lane__
[right]
doc Rosa's form ;; __@fm From last year's file__
- @r1 Brother | Leo Vega
- @r2 Address | __@same* 14 Alder Lane__
```

[l1] We'd already asked Cub for a list of its related parties, [l1b] and [ti1] Juniper isn't on it. [l2] So we ask Rosa [ti4] who the buyer is. [l3] "Just a company that wanted some projectors," she says. You always start by asking. [l4] But you can't stop there, because the names that matter most are the ones that [l4b] they leave out. [where] So [ti2] where else can a name turn up? [w1] In the minutes of the board. [w2] In contracts, loans, and guarantees. [w3] In the bank's answer to our letter. [w4] And in last year's files. [match] The state has a record for Juniper. [s1] It started on November 6, [s2] and here's its address. In [fm] last year's file, there's a form that Rosa filled out about her family. [r1] She has a brother, Leo, [r2] and here's where he lives. [ti3] It's [same] the same address.

## The deal behind the deal (behind)

```screen
# Now look at __@ti1 the same sale again__
svg h=560
<g data-at="cub"><picture name="theater" x="260" y="500" width="230" height="200" /><text x="260" y="550" text-anchor="middle" font-weight="500">Cub Entertainment</text></g>
<g data-at="jun"><picture name="mailbox" x="1240" y="500" width="230" height="190" /><text x="1240" y="550" text-anchor="middle" font-weight="500">Juniper LLC</text></g>
<g data-at="sold"><path d="M400 420H1110" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><text class="ax" x="750" y="474" text-anchor="middle">40 projectors, $600,000</text></g>
<g data-at="rosa" data-hide="1" data-fx="fade"><icon name="user" x="260" y="66" size="72" /><text x="260" y="36" text-anchor="middle" font-weight="500">Rosa</text></g>
<g data-at="rosa2" data-hide="1" data-fx="fade"><path d="M260 154V296" stroke="var(--green)" stroke-width="6" /><text x="292" y="236">Runs it, and owns 60%</text></g>
<g data-at="leo" data-hide="1" data-fx="fade"><icon name="user" x="1240" y="66" size="72" /><text x="1240" y="36" text-anchor="middle" font-weight="500">Leo</text></g>
<g data-at="sib" data-hide="1" data-fx="fade"><path d="M324 102H1176" stroke="var(--green)" stroke-width="6" /><text x="750" y="76" text-anchor="middle" hl="sib+0.6">Sister and brother</text></g>
<g data-at="own" data-hide="1" data-fx="fade"><path d="M1240 154V296" stroke="var(--green)" stroke-width="6" /><text x="1208" y="236" text-anchor="end" hl="own+0.6*">Owns all of it</text></g>
--- @law
# Is that __@ti2 against the law__?
[left 38]
image sibling-deal 1:1 w=500 | @law1 Rosa | @law2 Leo
[right]
list
- (x@no) @no The sale is __@no+0.4 not illegal__
- (v@tell) @tell But readers // __@tell+0.4* have to be told__
text @why A family may not argue about the price // __@why+1.4* the way strangers would__
text @fair So __@fair+0.6* readers decide__ if it was fair
```

So let's look at [ti1] the same sale again. [cub] Here's Cub, [jun] here's Juniper, [sold] and here's the sale between them. That's what Cub showed us. Now add what we found. [rosa] Rosa [rosa2] runs Cub, and she owns 60% of it. [leo] Leo [sib] is her brother. [own] And Leo owns all of Juniper. So it was one family, on both sides. [law] Is that [ti2] against the law? [law1] Rosa sold something, [law2] and her brother bought it. [no] No, that's not illegal. [tell] But the people who read the financial statements have to be told. [why] A family may not argue about the price the way strangers would. [fair] So we let readers decide if it was fair.

## Who counts, and who doesn't (who)

```screen
# Which of these are __@ti1 related to Cub Entertainment__?
cards h=210
- @q1 ![bank] Its bank ;; @a1 __@a1+0.2=yellow* No__
- @q2 ![corn-sacks] Its popcorn supplier ;; @a2 __@a2+0.2=yellow* No__
- @q3 ![shares] An owner with 12% ;; @a3 __@a3+0.2* Yes__
- @q4 ![retired] The pension plan ;; @a4 __@a4+0.2* Yes__
--- @rule
# It takes influence, and __@ti2=yellow being important is not enough__
table Related | Why?
- @u1 Owners with __@u1+0.6 more than 10%__ of the votes | They can push
- @u2 Management | They decide
- @u3 __@u3+0.4 Their families__ | They care about each other
- @u4 A company that any of them control | __@u4b* Juniper LLC__
--- @sk
# It can be as simple as __@ti3 a relative with a job__
logo skechers
[left 38]
image sneakers 1:1 w=460
[right]
list plain
- @sk1 Relatives of executives // __@sk1+0.8 worked for the company__
- @sk2 In 2021, one earned __@sk2b* $486,790__
small @sk1 SEC, order against Skechers U.S.A., Inc., // March 7, 2024
--- @sk3
# What went wrong? __@ti5=yellow Nobody told the shareholders__
logo skechers
[left 38]
image shareholders 3:2 w=560
[right]
list
- (x@sk5) @sk5 The SEC didn't say that // the pay was __@sk5+1.0 too high__
- (v@sk6) @sk6 It said that shareholders // __@sk6+1.0* should have been told__
text @sk4 It paid __@sk4+0.4 $1.25 million__, without // __@sk4b admitting or denying it__
small @sk3 An SEC rule for __@px the proxy statement__, // not the rule for the notes
```

So who else is [ti1] related to Cub? Here are four. [q1] The bank that lends it money, on normal terms. [q2] The company that sells it nearly all of its popcorn. [q3] Somebody with 12% of the votes. [q4] And the pension plan for its workers, which Cub's management runs. [a1] The bank isn't. It's an ordinary loan. [a2] The popcorn company isn't, either, and that's the one that people miss. [a3] The owner is, [a4] and so is the pension plan. [rule] Cub really needs its popcorn, but [ti2] being important isn't enough. It takes influence. [u1] Owners with more than 10% of the votes count. [u2] So does management, [u3] and so do their families. [u4] And a company that any of them control counts, too. That's how we get to [u4b] Juniper. [sk] It doesn't have to be a secret company. It can be [ti3] a relative with a job. [sk1] At Skechers, relatives of executives worked for the company, [sk2] and in one year, one of them earned [sk2b] $486,790. [sk3] The SEC found that Skechers left some of them out of [px] its proxy statement, which shareholders get before they vote. [ti5] That was the problem. [sk5] It didn't say that the pay was too high. [sk6] It said that shareholders should've been told. [sk4] Skechers paid $1.25 million, without [sk4b] admitting or denying it.

## A party that nobody mentioned (hidden)

```screen
# This is serious, because __@ti1 nobody told us__
svg h=330
<trail y="150" stops="e1 170, e2 570, e3 970, e4 1370" />
<g data-at="e1"><icon name="users" x="170" y="62" size="50" /><text x="170" y="216" text-anchor="middle" hl="e1b">Tell our team</text><text x="170" y="264" text-anchor="middle" class="ax">Right away</text></g>
<g data-at="e2"><icon name="files" x="570" y="62" size="50" /><text x="570" y="216" text-anchor="middle" hl="e2b">Get every deal</text><text x="570" y="264" text-anchor="middle" class="ax">Not just this one</text></g>
<g data-at="e3"><icon name="search" x="970" y="62" size="50" /><text x="970" y="216" text-anchor="middle" hl="e3b">Ask what failed</text><text x="970" y="264" text-anchor="middle" class="ax">Why was it missed?</text></g>
<g data-at="e4"><icon name="clipboard-check" x="1370" y="62" size="50" /><text x="1370" y="216" text-anchor="middle" hl="e4b*">Test the deals</text><text x="1370" y="264" text-anchor="middle" class="ax">All of them</text></g>
--- @pay
# Can Juniper LLC __@ti2 pay $600,000__?
[left 38]
image empty-cash-box 1:1 w=480
[right]
table Juniper LLC |
- @p1 It owes Cub Entertainment | $600,000
- @p2 It has in the bank | ((@p2b $4,000))
text @p3 So __@p3+0.6=yellow* the receivable may be too high__, // whatever the note says
--- @lie
# Did Rosa leave it out __@ti3=yellow on purpose__?
[left 38]
image boss 1:1 w=480
[right]
list numbers
- @f1 We think about __@f1+0.4=yellow fraud__
- @f2 We go back over // __@f2+0.6* what else she told us__
- @f3 Even __@f3b the letter she signs__ at the end ;; It says that she told us __@f3c about every one__
```

So why is this serious? It isn't that Leo is her brother. It's that [ti1] nobody told us. [e1] First, we [e1b] tell the rest of our team, right away, because they may have seen that name somewhere else. [e2] We ask Cub for [e2b] every deal with Juniper, and not just this one. [e3] We ask [e3b] why its own controls missed it. [e4] And we [e4b] test those deals. [pay] For this one, that means asking if Juniper [ti2] can pay. [p1] It owes $600,000. [p2] And it has [p2b] $4,000 in the bank. [p3] So that receivable may be too high, and no note can fix that. [lie] The last question is the hardest. Did Rosa leave it out [ti3] on purpose? [f1] If it looks like she did, we have to think about fraud. [f2] And we have to go back over everything else that she told us. [f3] That includes [f3b] the letter she signs at the end, which says that she told us about [f3c] every related party.

## When nobody questions the boss (boss)

```screen
# Rosa has __@ti1 dominant influence__
[left 38]
image quiet-board 1:1 w=500
[right]
list plain
- @d1 She can __@d1+0.3 say no__ to anything
- @d2 Every big deal __@d2+0.4 goes to her__
- @d3 Nobody __@d3+0.3 argues__
- @d4 Nobody else checks // __@d4+0.5* her family's deals__
--- @mean
# Has she __@ti2 done something wrong__?
buckets h=200
- @m1 ![handcuffs] Not by itself
  - @m1b Many owners run // __@m1b+0.5 an honest company__
- @m2 ![open-gate] But there is less to stop her
  - @m2b We test more of // __@m2c* the deals that she started__
```

There's one more thing to notice about Rosa. [d1] She can say no to anything. [d2] Every big deal goes to her. [d3] When she wants something, nobody argues, [d4] and nobody else checks the deals with her family. The standards call that [ti1] dominant influence. [mean] Has she [ti2] done something wrong? [m1] Not by itself. [m1b] Many people own a company, run it, and are perfectly honest. [m2] But there's less to stop her if she isn't. So the risk of fraud is higher, [m2b] and we test more of [m2c] the deals that she started.

## What the note has to say (note)

```screen
# The note has to say __@ti1 four things__
[left 62]
doc Note 9: Related parties ;; Cub Entertainment
- @n1 Buyer | __@n1b The CEO's brother's company__
- @n2 Deal | __@n2b 40 used projectors__
- @n3 Amount | __@n3b $600,000__
- @n4 Still owed | __@n4b* $600,000__
[right]
image notes 1:1 w=400
--- @n5
# Can it say that __@ti3 the terms were normal__?
[left 52]
doc One more line ;; For note 9
- @n5b ~~@cut The same terms as anyone~~
[right]
big @arm That is __@arm+0.3* an arm's-length claim__
list plain
- @prove Only if Cub Entertainment // can __@prove+1.2* prove it__
- @cut A dealer would pay $200,000, // so __@cut2=yellow* it has to come out__
--- @need
# Which of these __@ti2 need a note__?
table What happened | A note?
- @x1 Rosa got her ordinary salary | @x1b __@x1b+0.2=yellow* No__
- @x2 A sale to a company that Cub Entertainment // owns and consolidates | @x2b __@x2b+0.2=yellow* No__
- @x3 Another company has __@x3+0.8 the same owner__, // and no deals this year | @x3b __@x3b+0.2* Yes__
text @x4 That owner could __@x4+0.8 move customers__ // from one to the other __@x4b* at any time__
```

So what does the note have to say? [ti1] Four things. [n1] First, how the buyer is related: [n1b] it's owned by the CEO's brother. [n2] Then what the deal was: [n2b] 40 used projectors. [n3] How much it was for: [n3b] $600,000. [n4] And how much is still owed, which is [n4b] all of it. [n5] Cub wants to add one more line. [n5b] It says that Juniper got [ti3] the same terms as anyone would. [arm] That's called an arm's-length claim, [prove] and Cub can only make it if it can prove it. [cut] A dealer would pay $200,000. So the line [cut2] has to come out. [need] The exam also likes to ask [ti2] what needs a note. [x1] Rosa's ordinary salary? [x1b] No. [x2] A sale to a company that Cub owns and consolidates? [x2b] No, because that sale is eliminated. [x3] And what about another company with the same owner, and no deals at all this year? [x3b] Yes. The note describes the relationship itself, [x4] because the owner could move customers from one company to the other [x4b] at any time.

## What happens to the opinion (report)

```screen
# There are __@ti1 three ways this can end__
table What we have | The opinion
- @o1 The number and the note are right | __@o1b* Unmodified__
- @o2 One is wrong, and they won't fix it | __@o2b=yellow* Qualified, or adverse__
- @o3 They won't show us the records | __@o3b=yellow* Qualified, or a disclaimer__
--- @de
# Deloitte __@ti2 asked for a better note__
logo adelphia | deloitte
svg h=330
<g data-at="dr"><rect x="0" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M26 66H134M26 100H134M26 134H134" stroke="var(--line)" stroke-width="8" /><path d="M26 178H134" stroke="var(--green)" stroke-width="12" /><rect x="190" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M216 66H324M216 100H324M216 134H324" stroke="var(--line)" stroke-width="8" /><path d="M216 178H324" stroke="var(--green)" stroke-width="12" /><rect x="380" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M406 66H514M406 100H514M406 134H514" stroke="var(--line)" stroke-width="8" /><path d="M406 178H514" stroke="var(--green)" stroke-width="12" /><rect x="570" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M596 66H704M596 100H704M596 134H704" stroke="var(--line)" stroke-width="8" /><path d="M596 178H704" stroke="var(--green)" stroke-width="12" /><rect x="760" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M786 66H894M786 100H894M786 134H894" stroke="var(--line)" stroke-width="8" /><path d="M786 178H894" stroke="var(--green)" stroke-width="12" /><rect x="950" y="20" width="160" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M976 66H1084M976 100H1084M976 134H1084" stroke="var(--line)" stroke-width="8" /><path d="M976 178H1084" stroke="var(--green)" stroke-width="12" /></g>
<g data-at="fin"><rect x="1240" y="20" width="170" height="220" rx="6" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><path d="M1268 66H1382M1268 100H1382M1268 134H1382" stroke="var(--line)" stroke-width="8" /><text x="1325" y="304" text-anchor="middle" hl="fin2=yellow*">The one that came out</text></g>
<text data-at="dr" x="0" y="304" hl="dr2">With the amount, "in at least six drafts"</text>
small @dr SEC, order against Deloitte & Touche LLP, April 26, 2005
--- @les
# Finding it __@ti3 is not enough__
[left 38]
image torn-report 1:1 w=480
[right]
list plain
- @le0 Deloitte's opinion that year // was __@le0+0.7=yellow unqualified__
- @le1 It paid __@le1+0.3 $50 million__, without // admitting or denying it
- @le2 If the note is wrong, and stays wrong, // __@le2+1.6* the opinion has to change__
--- @pub
# What if the company __@ti4 is public__?
[left 38]
image ticker 1:1 w=480
[right]
table Public? | The rules that we follow
- @pu1 No | __@pu1+0.6 AICPA standards (GAAS)__
- @pu2 Yes | __@pu2+0.6 PCAOB standards__
text @pu3 For a public company, we also look at // how it __@pu3b pays its executives__, // and __@pu3c* lends to them__
```

In the end, there are [ti1] three ways this can go. [o1] If the number and the note are right, the opinion is [o1b] unmodified, even for a very large deal. [o2] If one of them is wrong, and Cub won't fix it, it's [o2b] qualified, or adverse if the problem is pervasive. [o3] And if Cub won't show us the records, it's [o3b] qualified, or a disclaimer. [de] Now, back to Adelphia. The SEC found that Deloitte [ti2] asked for a better note. [dr] It put in the amount of the family's debt, quote, [dr2] "in at least six drafts" of the annual report. [fin] Management resisted, Deloitte stopped asking, [fin2] and the report came out without it. [les] So finding it [ti3] isn't enough. [le0] Deloitte's opinion that year was unqualified. [le1] It paid $50 million, without admitting or denying what the SEC found. [le2] If the note is wrong, and it stays wrong, the opinion has to change. [pub] One last thing. Cub [ti4] isn't public, [pu1] so we used AICPA auditing standards. [pu2] For a public company, it's PCAOB standards. [pu3] There, we also look at how the company [pu3b] pays its executives, and at [pu3c] any loans that it makes to them.

## The whole thing on one screen (recap)

```screen
# Ask, and then __@ti1* look for yourself__
recap
- @r1 :eye: A strange deal | Would __@z1* strangers__ do it?
- @r2 :list-checks: The list | Look for names that __@z2* aren't on it__
- @r3 :users: Who counts | It takes __@z3* influence__
- @r4 :message-circle-off: Nobody told us | Get __@z4* every deal__, and think about fraud
- @r5 :notebook-text: The note | Prove arm's length, or __@z5* take it out__
- @r6 :file-warning: It stays wrong | __@z6* The opinion__ changes
```

So ask, and then [ti1] look for yourself. [r1] When a deal is strange, ask if [z1] strangers would do it. [r2] Get the client's list, and look for the names that [z2] aren't on it. [r3] A party is related because of [z3] influence, and not because it's important. [r4] If nobody told you, get [z4] every deal, and think about fraud. [r5] A company that says "arm's length" has to prove it, or [z5] take it out. [r6] And if the note stays wrong, [z6] the opinion changes.

## Where to go next (outro)

[links] So when a deal doesn't make sense, find out who's on the other side. [next] In the next video, we'll do it again at another company, where one line in a bank's letter gives the name away.
