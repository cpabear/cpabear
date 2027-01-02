---
number: 13.8
title: The two worst reports
subtitle: An adverse opinion and a disclaimer, line by line
bear: biplane
voice: Gillian
spoken: shine
links: Sample Audit Reports: the chapter and its practice questions
---

## Two reports that nobody wants (hook)

```screen
# There are __@h0 two very bad reports__
[left 42]
image adverse-vs-disclaimer-twin 1:1 w=520
[right]
note @h1 __@h1b* An adverse opinion__ ;; "These statements __@h2=yellow are wrong__"
note @h3 __@h3b* A disclaimer of opinion__ ;; "We __@h4=yellow can't say__ if they are right"
--- @pe
# Both need a problem that is __@p0* pervasive__
svg h=440
<text x="330" y="50" text-anchor="middle" font-weight="500" data-at="p1">Not pervasive</text>
<g data-at="p1"><rect x="120" y="90" width="420" height="300" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" /><path d="M160 140H500M160 190H500M160 240H500M160 290H500M160 340H500" stroke="var(--line)" stroke-width="10" stroke-linecap="round" /></g>
<path d="M160 240H500" stroke="var(--green)" stroke-width="14" stroke-linecap="round" data-at="p1b" />
<text x="1110" y="50" text-anchor="middle" font-weight="500" data-at="p2">Pervasive</text>
<g data-at="p2"><rect x="900" y="90" width="420" height="300" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" /><path d="M940 140H1280M940 190H1280M940 240H1280M940 290H1280M940 340H1280" stroke="var(--line)" stroke-width="10" stroke-linecap="round" /></g>
<path d="M940 140H1280M940 190H1280M940 290H1280M940 340H1280" stroke="var(--green)" stroke-width="14" stroke-linecap="round" data-at="p2b" />
```

Most companies get a clean audit report. But there are [h0] two very bad ones. [h1] The first is [h1b] an adverse opinion. It says that these statements [h2] are wrong. [h3] The second is [h3b] a disclaimer of opinion. It says that we [h4] can't say if they're right, because we couldn't get enough evidence. [pe] Both need a problem that's [p0] pervasive. [p1] When a problem is only in [p1b] one line, the opinion is qualified, and the rest can still be trusted. [p2] A pervasive problem reaches [p2b] so much of the statements that there isn't much left to trust. [title] In this video, we'll read both reports, line by line. We'll meet [cub] a client whose statements are wrong, and write [adverse] its adverse opinion. Then we'll meet [canoe] a client that we can't check, and write [disclaimer] its disclaimer. We'll see [issuer] both reports at a public company, [out] and what's left out of both of them. And we'll finish with [choice] the two mistakes to avoid.

## A client whose statements are wrong (cub)

```screen
# Grizzly Timber Inc. __@a0 sells lumber__
[left 38]
image warehouse 1:1 w=480
[right]
big @a1 A private company, so __@a1b a nonissuer__
list plain
- @a2 We follow the rules of __@a2b the AICPA__
- @a3 It owns all of __@a3b Cub Loans Corp.__, // which lends its customers money
--- @hi
# What its balance sheet shows is __@b0=yellow one line__
[left 38]
image parent-child 1:1 w=440
[right]
table Grizzly Timber Inc.'s balance sheet | Amount
- @b1 Investment in // Cub Loans Corp. | ((@b1b=black $5,000,000))
table What is behind that line | Amount
- @b2 Loans to customers | ((@b2b=black $40,000,000))
- @b3 Money that it owes the bank | ((@b3b=black $34,000,000))
--- @ga
# GAAP says to __@c0* consolidate__ it
[left 40]
image two-halves-one-ticket 1:1 w=440
[right]
big @c1 One company controls the other, // so they report __@c1b as one company__
text @c2 Grizzly Timber Inc. __@c2b=yellow* says no__
--- @re
# So the mistake __@d0 is everywhere__
table Statement | What is wrong in it
- @d1 Balance sheet | __@d1b Loans and debt__ are missing
- @d2 Income statement | __@d2b Interest__, earned and paid, is missing
- @d3 Cash flows | __@d3b New loans and payments__ are missing
text @d4 Material and pervasive: __@d4b* an adverse opinion__
```

Our first client is Grizzly Timber Inc., which [a0] sells lumber. [a1] It's a private company, so it's [a1b] a nonissuer, [a2] and we follow the rules of [a2b] the American Institute of CPAs, the AICPA. [a3] Grizzly also owns all of [a3b] Cub Loans Corp., which lends money to people who buy its lumber. [hi] But on Grizzly's balance sheet, all that you'll see of Cub Loans is [b0] one line: [b1] an investment of [b1b] $5,000,000, which is what Grizzly paid for it. [b2] Behind that line, there are [b2b] $40,000,000 of loans to customers. [b3] And there are [b3b] $34,000,000 that Cub Loans owes the bank. A reader can't see any of that. [ga] The accounting rules, called GAAP, say that Grizzly has to [c0] consolidate it. [c1] When one company controls another, the two report [c1b] as if they were one company. [c2] We ask Grizzly to do that, and it [c2b] says no. [re] So now, the mistake [d0] is everywhere. [d1] On the balance sheet, [d1b] loans and debt are missing. [d2] On the income statement, it's [d2b] the interest. [d3] On the cash flow statement, it's [d3b] new loans and payments. [d4] That's material and pervasive, and we have the evidence to prove it. So we write [d4b] an adverse opinion.

## An adverse opinion, line by line (adverse)

```screen
# The first words are __@e0 the same as always__
[left 62]
doc Independent Auditor's Report
- @e1 __@e1b=line Adverse Opinion__
- @e2 __@e2b=line We have audited__ the financial
- @e2 statements of Grizzly Timber Inc...
[right]
note @e1 The heading ;; It says __@e1c "Adverse"__
note @e3 The first words ;; __@e3b* We did finish__ our audit
--- @no
# Then, one word __@f0 changes everything__
[left 62]
doc Adverse Opinion
- @f1 In our opinion, __@f1b=line because of the__
- @f1 __@f1b+0.5=line significance of the matter__ in the
- @f1 basis section, the accompanying
- @f2 financial statements __@f2b=line do not present__
- @f2 __@f2b+0.5=line fairly__...
[right]
note @f3 The word ;; __@f3b=yellow* "Not"__
--- @wo
# Two small things __@g0 change, too__
table What it says | Clean opinion | Adverse opinion
- @g1 "In all material respects" | It is there | __@g1b=yellow* It is gone__
- @g2 The three statements | position, results, // __@g2b and__ cash flows | position, results, // __@g2c* or__ cash flows
--- @ba
# The basis says __@i0 what is wrong__
[left 62]
doc Basis for Adverse Opinion
- @i1 The Company has __@i1b=line not consolidated__
- @i1 Cub Loans Corp...
- @i2 The effects on the financial statements
- @i2 __@i2b=line have not been determined__.
[right]
note @i3 If you know the amounts ;; __@i3b Give them__
note @i4 If nobody worked them out ;; Say so. It is __@i4b* still adverse__
--- @en
# And our evidence is __@j0 good enough__
[left 62]
doc Basis for Adverse Opinion
- @j1 We believe that the audit evidence
- @j1 we have obtained is __@j1b=line sufficient and__
- @j1 __@j1b+0.5=line appropriate__ to provide a basis for
- @j1 our __@j2=line adverse__ audit opinion.
[right]
note @j3 Good evidence? ;; Yes. It __@j3b* proves // the mistake__
--- @st
# The long sections __@k0 stay the same__
buckets h=210
- @k1 ![boss] Management's responsibilities
  - @k1b The same words
- @k2 ![audit] The auditor's responsibilities
  - @k2b The same words
  - @k3 We did a full audit, // so we __@k3b* describe a full audit__
```

Now let's write it. [e1] The heading says [e1b] [e1c] Adverse Opinion. [e2] And the first words are [e0] the same as always: [e2b] we have audited these statements. [e3] That's true, because [e3b] we did finish our audit. We just don't like what we found. [no] Then comes the opinion. [f1] It says that [f1b] because of the significance of the matter, and the basis will explain which one, [f2] the statements [f2b] do not present fairly. [f3] That one word, [f3b] "not," [f0] changes everything. [wo] And two small things [g0] change, too. [g1] A clean opinion says "in all material respects." Here, [g1b] those words are gone. [g2] And a clean opinion says that the financial position, the results, [g2b] and the cash flows are all fair. Here, it's the position, the results, [g2c] or the cash flows, because not one of them is. [ba] Next is the basis, which says [i0] what is wrong. [i1] Grizzly [i1b] hasn't consolidated Cub Loans. [i2] And what does that do to the statements? Nobody at Grizzly has worked it out, so the report says that the effects [i2b] have not been determined. [i3] If you know the amounts, [i3b] give them. [i4] If nobody does, say so. Missing amounts don't turn this into a disclaimer. It's [i4b] still adverse. [en] Then comes a sentence that may surprise you. [j1] It says that our evidence is [j1b] sufficient and appropriate, so it's [j0] good enough, [j2] for our adverse opinion. [j3] Good evidence doesn't have to support the company. Here, it [j3b] proves the mistake. [st] And the long sections at the end [k0] stay the same: [k1] the one on [k1b] management's job, [k2] and the one on [k2b] ours. [k3] We did a full audit, so we [k3b] describe a full audit. Keep that in mind, because the next report can't do that.

## A client that we can't check (canoe)

```screen
# Sun Bear Canoe Co. __@l0 never counted its canoes__
[left 38]
image canoe-rack 1:1 w=480
[right]
big @l1 Canoes at year-end: // ((@l1b=black $9,000,000))
list
- (x@l2) @l2 __@l2b Nobody counted them__
- (x@l3) @l3 The stock records __@l3b=yellow are full of holes__
--- @sa
# And it __@m0 lost the papers__ for its sales
[left 38]
image lost-records 1:1 w=460
[right]
big @m1 What customers owe: // ((@m1b=black $6,000,000))
list
- (x@m2) @m2 No orders, no invoices, __@m2b=yellow no shipping papers__
--- @sh
# We can't check __@n0=yellow three quarters__ of its assets
stack max=20 Sun Bear Canoe Co.'s total assets: $20,000,000
- @n1 green 9 __@n1b $9,000,000__ ;; Canoes
- @n2 green 6 __@n2b $6,000,000__ ;; What customers owe
- @n3 gray 5 __@n3b $5,000,000__ ;; The rest: checked
list plain
- @n4 Are they wrong? __@n4b Nobody knows__
- @n5 Material and pervasive: __@n5b* a disclaimer__
```

Now meet our second client, Sun Bear Canoe Co. It's a nonissuer, too. [l1] At the end of the year, its balance sheet shows [l1b] $9,000,000 of canoes. [l0] But the company never counted them. [l2] [l2b] Nobody did. [l3] And its stock records [l3b] are full of holes, so we can't work it out in another way. [sa] Then there's [m1] the money that customers owe, [m1b] $6,000,000. The company moved to a new building this year, and it [m0] lost the papers for its sales. [m2] There are no orders, no invoices, and [m2b] no shipping papers. [sh] So look at the whole picture. Sun Bear has $20,000,000 of assets. [n1] We can't check [n1b] the $9,000,000 of canoes, [n2] or [n2b] the $6,000,000 from customers. That's [n0] three quarters of everything it has, and its sales, too. [n3] Only [n3b] $5,000,000 is checked. [n4] Are the other numbers wrong? [n4b] Nobody knows. [n5] The effects could be material and pervasive, so this is [n5b] a disclaimer.

## A disclaimer, line by line (disclaimer)

```screen
# This time, the first words are __@o0 different__
[left 62]
doc Independent Auditor's Report
- @o1 __@o1b=line Disclaimer of Opinion__
- @o2 We __@o2b=line were engaged to audit__ the financial
- @o2 statements of Sun Bear Canoe Co...
[right]
note @o3 "Engaged" is hired ;; We can't say // "We have audited": // __@o3b* we could not finish__
--- @dn
# Then it says __@q0=yellow "We do not"__
[left 62]
doc Disclaimer of Opinion
- @q1 __@q1b=line We do not express an opinion__ on the
- @q1 accompanying financial statements...
- @q2 We __@q2b=line have not been able to obtain__
- @q2 __@q2b+0.5=line sufficient appropriate audit evidence__...
[right]
note @q3 Not good, not bad ;; __@q3b* No opinion at all__
--- @db
# The basis has the reasons, __@u0=yellow and two holes__
[left 42]
image diary-with-gaps 1:1 w=460
[right]
list
- (v@u1) @u1 No count: $9,000,000
- (v@u2) @u2 No sales papers: $6,000,000
- (x@u3) @u3 "We conducted our audit // in accordance with __@u3b=yellow GAAS__"
- (x@u4) @u4 "Our evidence is __@u4b=yellow* sufficient__"
--- @sm
# The section on our job __@v0 shrinks__
svg h=520
<g data-at="v1"><rect x="0" y="4" width="620" height="500" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" /></g>
<text x="40" y="66" font-weight="500" data-at="v1">An adverse opinion</text>
<path d="M40 116H560M40 152H540M40 188H560M40 224H380" stroke="var(--line)" stroke-width="10" stroke-linecap="round" data-at="v1" />
<path d="M76 272H540M76 308H560M76 344H500M76 380H540M76 416H460M40 462H520" stroke="var(--line)" stroke-width="10" stroke-linecap="round" data-at="v1" />
<path d="M46 272H48M46 308H48M46 344H48M46 380H48M46 416H48" stroke="var(--quiet)" stroke-width="12" stroke-linecap="round" data-at="v1" />
<g data-at="v2"><rect x="780" y="4" width="620" height="500" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" /></g>
<text x="820" y="66" font-weight="500" data-at="v2">A disclaimer</text>
<text x="820" y="146" data-at="v3">1. Our job was to audit,</text><text x="820" y="196" data-at="v3b" hl="v3b">but we could not</text>
<text x="820" y="286" data-at="v4" hl="v4b">2. We must be independent</text>
<text x="820" y="376" class="ax" data-at="v5">Gone: "reasonable assurance,"</text><text x="820" y="424" class="ax" data-at="v5b">and what an audit does</text>
--- @mg
# Management's section __@w0* does not change__
[left 38]
image boss 1:1 w=440
[right]
big @w1 These are still __@w1b management's statements__
text @w2 It still has to get them right, // __@w2b whatever we say__
```

So let's write this one. [o1] The heading is [o1b] Disclaimer of Opinion. [o2] And this time, the first words are [o0] different: we [o2b] were engaged to audit these statements. [o3] "Engaged" means hired. We can't write "we have audited," because [o3b] we couldn't finish. [dn] And then it says, [q0] we do not. [q1] We [q1b] do not express an opinion. [q2] It says that we [q2b] haven't been able to obtain sufficient appropriate audit evidence. [q3] So it isn't a good opinion, and it isn't a bad one. It's [q3b] no opinion at all. [db] The basis gives the reasons: [u1] nobody counted the $9,000,000 of canoes, [u2] and there are no papers for the $6,000,000 of sales. But the basis has [u0] two holes in it. [u3] It doesn't say that we conducted our audit in accordance with [u3b] generally accepted auditing standards, or GAAS. [u4] And it doesn't say that our evidence is [u4b] sufficient. It can't. We've just said that it isn't. [sm] Next, look at the section on our own job. [v1] In the adverse report, it was long. It told the reader everything that an audit does. [v2] Here, it [v0] shrinks to two short paragraphs. [v3] One says that our job was to audit these statements, [v3b] but we couldn't. [v4] The other says that we have to be [v4b] independent. That was in the basis, until we took it out. [v5] So "reasonable assurance" is gone, [v5b] and so is the list of what an audit does. [mg] One section [w0] doesn't change: management's. [w1] These are still [w1b] management's statements, [w2] and it still has to get them right, [w2b] whatever we say about them.

## Both reports at a public company (issuer)

```screen
# An issuer's report follows __@x0 the PCAOB__
[left 40]
image pcaob-board 1:1 w=460
[right]
big @x1 The Public Company // Accounting Oversight Board
text @x2 The opinions mean __@x2b the same__
text @x3 The layout is __@x3b* different__
--- @hg
# Only the disclaimer gets __@y0 its own heading__
table An issuer's report | The first heading
- @y1 Adverse | __@y1b Opinion on the Financial Statements__
- @y2 Disclaimer | __@y2b* Disclaimer of__ Opinion on the Financial Statements
--- @rt
# The reasons come __@z0 right after the opinion__
[left 50]
svg h=500
<rect x="4" y="4" width="660" height="480" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="74" data-at="z1">The opinion, or the disclaimer</text>
<rect x="40" y="102" width="570" height="8" rx="4" fill="var(--line)" /><rect x="40" y="122" width="440" height="8" rx="4" fill="var(--line)" />
<text x="40" y="214" data-at="z2" hl="z2b">The reasons</text>
<rect x="40" y="242" width="570" height="8" rx="4" fill="var(--line)" /><rect x="40" y="262" width="440" height="8" rx="4" fill="var(--line)" />
<text x="40" y="354" data-at="z3">The basis</text>
<rect x="40" y="382" width="570" height="8" rx="4" fill="var(--line)" /><rect x="40" y="402" width="440" height="8" rx="4" fill="var(--line)" />
[right]
note @z4 The basis of an adverse opinion ;; __@z4b The usual words__
note @z5 The basis of a disclaimer ;; Management's job, and that // __@z5b we are independent__
text @z6 But __@z6b* not a word__ about // __@z7=yellow what we did in the audit__
--- @sec
# The SEC staff generally __@aa0=yellow won't accept__ either one
[left 40]
image government 1:1 w=440
[right]
big @aa1 The Securities and // Exchange Commission
text @aa3 At a public company, both are __@aa3b rare__
text @aa2 So an issuer usually __@aa2b* fixes the problem__ first
```

What if these were public companies? [x0] Then we'd follow the PCAOB, [x1] the Public Company Accounting Oversight Board. [x2] An adverse opinion and a disclaimer mean [x2b] the same there. [x3] But the layout is [x3b] different. [hg] Start with the first heading. [y1] An adverse report keeps the usual one, [y1b] Opinion on the Financial Statements. [y0] Only the disclaimer gets its own: [y2] it's [y2b] Disclaimer of Opinion on the Financial Statements. [rt] Now look for the reasons. [z1] First, there's the opinion, or the disclaimer. [z2] And [z0] right after it, in the same section, come [z2b] the reasons. [z3] The basis is after that. [z4] For an adverse opinion, the basis has [z4b] the usual words. [z5] For a disclaimer, it says what management's job is, and that [z5b] we're independent. [z6] But it has [z6b] not a word about what we did in the audit. [z7] That could make a reader think that we know more than we do. [sec] [aa3] At a public company, both of these reports are [aa3b] rare in real life. That's because the staff of the SEC, [aa1] the Securities and Exchange Commission, generally [aa0] won't accept either one. [aa2] So the company usually [aa2b] fixes the problem first.

## What is left out of both (out)

```screen
# Many reports describe __@ba0 what mattered most__
buckets h=210
- @ba1 ![signs-report] For a nonissuer
  - @ba1b __@ba1c* Key audit matters__ (KAMs)
- @ba2 ![stock-exchange-bell] For an issuer
  - @ba2b __@ba2c* Critical audit matters__ (CAMs)
--- @bt
# Two reports __@bb0 leave them out__
table Opinion | KAMs or CAMs
- @bb1 Clean | __@bb1b They can be there__
- @bb2 Qualified | __@bb2b They can be there__
- @bb3 Adverse | __@bb3b=yellow* Left out__
- @bb4 Disclaimer | __@bb4b=yellow* Left out__
--- @wy
# A list of our work could __@cc0 mislead__
[left 38]
image analysis-review-list 1:1 w=460
[right]
big @cc1 "They looked at all of this, // so __@cc1b=yellow* it must be fine__"
text @cc2 For a nonissuer, the only exception: // __@cc2b a law requires them__
```

There's one more thing that's missing from both reports. Many reports describe [ba0] what mattered most in the audit. [ba1] For a nonissuer, those are [ba1b] [ba1c] key audit matters. [ba2] For an issuer, they're [ba2b] [ba2c] critical audit matters. [bt] [bb1] A clean report [bb1b] can have them, [bb2] and [bb2b] so can a qualified one. [bb3] But with [bb3b] an adverse opinion, [bb4] or [bb4b] a disclaimer, we [bb0] leave them out. [wy] Why? Think of Sun Bear. If our report had a long list of what we looked at, a reader could be [cc0] misled. [cc1] They might think, they looked at all of this, [cc1b] so it must be fine. [cc2] For a nonissuer, there's one exception: [cc2b] when a law requires them.

## Two mistakes to avoid (choice)

```screen
# Don't disclaim __@dd0=yellow what you know is wrong__
[left 38]
image shrug 1:1 w=440
[right]
big @dd1 "We can't sign this, // so let's give __@dd1b=yellow no opinion__"
text @dd2 We know about Cub Loans Corp., // so __@dd2b* we have to say it__
--- @ex
# And don't use "except for" __@ee0=yellow when it is everywhere__
[left 38]
image review-talk 1:1 w=460
[right]
big @ee1 "Can't you say that we're fine, // __@ee1b=yellow except for Cub Loans Corp.?__"
text @ee2 That works only if the rest // of the statements __@ee2b* can be trusted__
--- @tw
# When it is pervasive, __@ff0 ask two questions__
fork
- @ff1 Did we get __@ff1b enough evidence__? | @ff2 No > __@ff2b* A disclaimer__
- @ff3 Are the statements __@ff3b wrong__? | No > A clean opinion
- @ff4 (end) __@ff4b* An adverse opinion__
```

Let's finish with two mistakes. Go back to Grizzly. [dd1] You may think, we can't sign this, so let's give [dd1b] no opinion. But you can't disclaim [dd0] what you know is wrong. [dd2] We know that Cub Loans is missing, so [dd2b] we have to say it. [ex] The second mistake comes from the client. [ee1] Grizzly may ask, can't you say that we're fine, [ee1b] except for Cub Loans? No, not [ee0] when it's everywhere. [ee2] "Except for" works only if the rest of the statements [ee2b] can be trusted. [tw] So when the problem is pervasive, [ff0] ask two questions. [ff1] Did we get [ff1b] enough evidence? [ff2] If not, it's [ff2b] a disclaimer. [ff3] If we did, are the statements [ff3b] wrong? [ff4] Yes? Then it's [ff4b] an adverse opinion.

## Both reports on one screen (recap)

```screen
# The __@ti1 two worst reports__
recap
- @r1 :circle-x: Adverse | @r1b We __@r1c* know__ that it is wrong
- @r2 :file-text: The adverse opinion | @r2b They __@r2c* do not present fairly__
- @r3 :lock: Disclaimer | @r3b We __@r3c* could not get__ enough evidence
- @r4 :pen-line: Its first words | @r4b "We were __@r4c* engaged__ to audit"
- @r5 :search: Enough evidence? | @r5b Adverse: __@r5c* yes__. Disclaimer: __@r5d=yellow* no__
- @r6 :list-x: KAMs and CAMs | @r6b __@r6c* In neither one__
```

So these are [ti1] the two worst reports. [r1] An adverse opinion means that [r1b] we [r1c] know it's wrong. [r2] It says that the statements [r2b] [r2c] do not present fairly. [r3] A disclaimer means that [r3b] we [r3c] couldn't get enough evidence. [r4] It starts with, [r4b] we were [r4c] engaged to audit. [r5] Do we have enough evidence? [r5b] An adverse report says [r5c] yes. A disclaimer [r5d] can't say that. [r6] And key or critical audit matters [r6b] are in [r6c] neither one.

## Where to go next (outro)

[links] If you can hear the difference between "this is wrong" and "we can't say," you can tell these two apart. [next] In the next video, the opinion is clean, but a public company's report still has something to add. [date] Happy studying.
