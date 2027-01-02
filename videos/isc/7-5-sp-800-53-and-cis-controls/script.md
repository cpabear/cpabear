---
number: 7.5
title: From a goal to a control: // SP 800-53 and the CIS Controls
subtitle: One catalog with blanks in it, and one short list
bear: watering-can
spoken: shine
---

## The blank in the middle (hook)

```screen
# __@z0 Two lists__ of security controls
buckets h=230
- @z1 ![catalog] __@z1b* NIST SP 800-53__
  - @z2 __@z2b A big catalog__ for any organization
- @z3 ![checklist] __@z3b* CIS Controls__
  - @z4 __@z4b A short list__ that says what to do first
small NIST is the National Institute of Standards and Technology.
--- @img
# __@img2 Three wrong passwords__, and you're locked out
[left 42]
image padlock 1:1 w=440
[right]
list plain
- @im1 Or is it __@im2 five__?
- @im3 At Bear Co., __@im4* somebody has to decide__
--- @bk
# Somebody __@bk2=yellow left out the number__
doc Control AC-7 ;; NIST SP 800-53
- @h0 (hl@h0) Limit the wrong passwords // in a row to | ______
- @h2 (hl@h2) Within | ______
- @h3 (hl@h3) Then | ______
text @h4 Did they __@h4b forget__?
```

[z0] These are two lists of security controls. [z1] [z1b] NIST {SP 800-53|S P eight hundred, fifty-three} is [z2] [z2b] a big catalog, for any organization that wants it. [z3] And [z3b] the CIS Controls are [z4] [z4b] a short list that says what to do first. [pause 0.8] [img] [img2] Three wrong passwords, and you're locked out. [im1] Or is it [im2] five? [im3] At Bear Co., [im4] somebody has to decide. [bk] So Bear opens NIST's big catalog of controls, and finds the right one. [h0] Limit how many times in a row somebody can get the password wrong. Limit it to what? [bk2] It's blank. [h2] And so is the next line, [h3] and the one after that. [h4] Did they [h4b] forget? [title] In this video, we'll [fill] fill in the blanks, and find out [test] what an auditor does with the answer. Then we'll look at [cis] a much shorter list, for a company that only wants to know what to do first.

## Two ways to fill it in (fill)

```screen
# No single number is __@n0 right for both__
buckets h=230
- @n1 ![water-company] __@n1b A small town__
  - @n1c Its water department
- @n2 ![bank] __@n2b A bank__
  - @n2c With everybody's money
--- @b0
# Each one fills in __@b0b its own numbers__
[left 50]
doc @b0 Bear Co.
- @b1 (hl@b1) Wrong passwords | 5
- @b2 (hl@b2) Within | 15 minutes
- @b3 (hl@b3) Then | Lock it, tell IT
- @b4 (hl@b4) Until | IT unlocks it
[right]
doc @p0 Panda Industries
- @p1 (hl@p1) Wrong passwords | 3
- @p2 (hl@p2) Within | 10 minutes
- @p3 (hl@p3) Then | Lock it
- @p4 (hl@p4) For | 30 minutes
--- @q0
# Which of them __@q0b has the control__?
[left 42]
image padlock 1:1 w=440
[right]
big @q1 __@q1b* Both__
list plain
- @q2 The same control, with __@q2b different numbers__
- @q3 The blanks: __@q3b* organization-defined parameters__
--- @s0
# There are __@s0b two kinds__ of blanks
buckets h=230
- @s1 ![letter-desk] __@s1b* Assignment__
  - @s1c __@s1d Write in__ your own value
  - @s1e Such as __@s1f 5__ wrong passwords
- @s2 ![form] __@s2b* Selection__
  - @s2c __@s2d Pick__ from the control's list
  - @s2e __@s2f Lock the account__, or tell IT
```

[n0] Nobody forgot. [n1] [n1b] A small town's [n1c] water department could use this catalog, [n2] and [n2b] so could [n2c] a bank. No single number is right for both. [b0] So here's what [b0b] Bear puts in. [b1] Five wrong passwords, [b2] within 15 minutes. [b3] Then the account locks, and the system tells the administrator. [b4] It stays locked until somebody in IT unlocks it. [p0] And here's Panda. [p1] Three wrong ones, [p2] within 10 minutes, [p3] and it's locked for [p4] half an hour. [q0] Which of them [q0b] has the control? [pause 1.5] [q1] [q1b] Both. [q2] It's the same control, with [q2b] different numbers in it. [q3] The blanks are called [q3b] organization-defined parameters. [s0] [s1] If you [s0b] write in [s1c] [s1d] your own value, [s1e] like [s1f] the five, that's [s1b] an assignment. [s2] If you [s2c] [s2d] pick from a list that's in the control, [s2e] like [s2f] locking the account or telling the administrator, that's [s2b] a selection.

## Seven wrong passwords (test)

```screen
# Now __@a0 an auditor__ comes to Bear Co.
[left 46]
image it-auditor-at-rack 1:1 w=520
[right]
big Which number does she test?
list
- (x@a1) __@a1b=yellow Three__, or whatever she likes
- (v@a2) __@a2b* Bear Co.'s own five__
text @a3 The five is now __@a3b part of the control__
--- @t0
# She types __@t0b the wrong password__
svg h=280
<path d="M30 190H1550" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /><text x="30" y="262" text-anchor="start" class="ax">0</text><text x="536" y="262" text-anchor="middle" class="ax">5</text><text x="1043" y="262" text-anchor="middle" class="ax">10</text><text x="1550" y="262" text-anchor="end" class="ax">15 minutes</text><g data-at="t1" data-fx="fade" data-hide="1"><circle cx="131" cy="190" r="26" fill="var(--quiet)" /><path d="M121 180L141 200M141 180L121 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t1+0.5" data-fx="fade" data-hide="1"><circle cx="232" cy="190" r="26" fill="var(--quiet)" /><path d="M222 180L242 200M242 180L222 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t1+1.0" data-fx="fade" data-hide="1"><circle cx="374" cy="190" r="26" fill="var(--quiet)" /><path d="M364 180L384 200M384 180L364 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t1+1.5" data-fx="fade" data-hide="1"><circle cx="536" cy="190" r="26" fill="var(--quiet)" /><path d="M526 180L546 200M546 180L526 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t1+2.0" data-fx="fade" data-hide="1"><circle cx="698" cy="190" r="26" fill="var(--quiet)" /><path d="M688 180L708 200M708 180L688 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t3" data-fx="fade" data-hide="1"><circle cx="942" cy="190" r="26" fill="var(--quiet)" /><path d="M932 180L952 200M952 180L932 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t4" data-fx="fade" data-hide="1"><circle cx="1246" cy="190" r="26" fill="var(--quiet)" /><path d="M1236 180L1256 200M1256 180L1236 200" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g><g data-at="t2" data-fx="fade"><path d="M107 128V108H725V128" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g><text data-at="t2" x="416" y="78" text-anchor="middle" font-weight="500" hl="t2b">Five, the limit</text><text data-at="t3b" x="942" y="130" text-anchor="middle" font-weight="500" hl="t3b">It should lock</text><text data-at="t4" x="1246" y="130" text-anchor="middle" font-weight="500" hl="t4=yellow">It didn't</text>
--- @t5
# __@t5b=yellow* That's a failure__
[left 42]
image padlock 1:1 w=440
[right]
list plain
- @t6 It didn't do __@t6b what its own control says__
- @t7 Somebody else's __@t7b 10__ doesn't matter
- @t8 And __@t8b Panda Industries' 3__ doesn't either
```

Now [a0] an auditor comes to Bear. Which number does she test, [a1] five, or [a1b] three, or whatever she likes best? [pause 1.5] [a2] [a2b] Bear's. [a3] Once Bear filled in the blank, the five became [a3b] part of the control. [t0] So she sits down and types [t0b] the wrong password. [t1] Once, twice, and on up to five. [t2] That's [t2b] the limit. [t3] She does it a sixth time. That's over the limit, so [t3b] the account should lock. [t4] And it lets her try a seventh. [t5] That's [t5b] a failure. [t6] [t6b] It doesn't matter that some other company [t7] allows [t7b] ten. And if it had locked on the sixth, she couldn't fail Bear because [t8] [t8b] Panda stops at three.

## Who has to use it (who)

```screen
# The catalog is __@w0 Special Publication 800-53__
[left 42]
image catalog 1:1 w=450
[right]
list plain
- @w01 It is at __@w02 Revision 5__
- @w03 It covers __@w04 security__, and __@w05 privacy__
--- @w1
# Does a company __@w1a have to use it__?
buckets h=230
- @w1 ![government] __@w1b U.S. federal systems__
  - @w2 __@w2b* Required__, under a law: FISMA
- @w3 ![cafe] __@w3b Everybody else__
  - @w4 __@w4b* Voluntary__
small FISMA is the Federal Information Security Modernization Act.
--- @w5
# Each control says __@w5b what should happen__
[left 42]
image checklist 1:1 w=440
[right]
list plain
- @w6 It doesn't say __@w6b=yellow who has to do it__
- @w7 So a state can use it, or __@w7b a company__
--- @x0
# __@x0b Who__ is it written for?
cards h=190
- @x1 ![system-setup] People who __@x1b build__ systems
- @x2 ![typing] People who __@x2b run__ them
- @x3 ![board] People who __@x3b manage the risk__
- @x4 ![it-auditor-at-rack] People who __@x4b* check__
--- @y0
# NIST __@y0b=yellow doesn't choose__ for you
list numbers
- @y1 __@y1b Select__ the controls
- @y2 __@y2b Tailor__ them to your own risks
- @y3 __@y3b Put them__ in place
- @y4 __@y4b Check__ that they work
- @y5 __@y5b Keep an eye__ on them
--- @j0
# It isn't __@j0b=yellow only about hackers__
cards h=230
- @j1 ![worried] __@j1b A mistake__
- @j2 ![backup-generator-truck] __@j2b No power__
- @j3 ![flooded-home] __@j3b A flood__
text @j4 There are __@j4b* controls for all of that__
```

Does Bear have to use this? The catalog's called [w0] Special Publication {800-53|eight hundred, fifty-three}, [w01] [w02] Revision 5, [w03] and it covers [w04] security and [w05] privacy. [w1] [w1a] For [w1b] the federal government's systems, [w2] it's [w2b] required, under a law called {FISMA|fizma}. [w3] For [w3b] Bear, [w4] it's [w4b] voluntary. Revision 5 made that easier. [w5] Each control says [w5b] what should happen, [w6] and it doesn't say [w6b] who has to do it, [w7] so a state, or [w7b] a company, can pick it up and use it. [x0] It's [x0b] written for [x1] the people who [x1b] build systems, [x2] the people who [x2b] run them, [x3] the people who [x3b] manage the risk, [x4] and the people who [x4b] check. That last group is you. [y0] And NIST [y0b] doesn't choose the controls for you. [y1] Bear [y1b] selects them, [y2] [y2b] tailors them to its own risks, [y3] [y3b] puts them in place, [y4] [y4b] checks that they work, [y5] and [y5b] keeps an eye on them. [pause 0.8] [j0] The catalog isn't [j0b] only about hackers, either. [j1] Somebody [j1b] makes a mistake. [j2] [j2b] The power goes out. [j3] [j3b] A river floods the building. [j4] It has [j4b] controls for all of that.

## How to read it (page)

```screen
# There are __@m0* 20 families__ of controls
[left 42]
image catalog 1:1 w=450
[right]
list plain
- @m1 Such as __@m1b Access Control__
- @m2 __@m2b Contingency Planning__
- @m3 And __@m3b Incident Response__
big @m4 AC-7: __@m4b Access Control__, number 7
--- @m5
# What is __@m5b in a control__?
buckets h=230
- @m6 ![padlock] __@m6b* The base control__
  - @m7 __@m7b The rule__ itself
- @m8 ![prioritized-armor] __@m8b* An enhancement__
  - @m9 An extra that __@m9b makes it stronger__
--- @m10
# Is there __@m10b a place to start__?
[left 42]
image signpost 1:1 w=440
[right]
big @m11 __@m11b* A baseline__: a starter set
list plain
- @m12 For systems with __@m12b low, moderate, // or high impact__
- @m13 In a book of its own: __@m13b SP 800-53B__
```

So how do you find your way around in it? [m0] The controls are sorted into 20 families, [m1] like [m1b] Access Control, [m2] [m2b] Contingency Planning, [m3] and [m3b] Incident Response. [m4] The one with the blanks is {AC-7|A C seven}. That's [m4b] Access Control, number seven. [m5] And what's [m5b] in a control? [m6] Each one has [m6b] a base control, [m7] which is [m7b] the rule itself. [m8] Many of them also have [m8b] enhancements. [m9] Those are extras that [m9b] make the control stronger, for a system that needs more. [m10] Is there [m10b] a place to start? [m11] Yes, and it's called [m11b] a baseline. It's a starter set of controls, [m12] and there's one each for systems with [m12b] low, moderate, and high impact. [m13] Those used to be in the catalog. Since Revision 5, they're in a book of their own, [m13b] {SP 800-53B|S P eight hundred, fifty-three B}.

## One lock, 30 systems (inherit)

```screen
# __@i0 One data center__, and __@i0b 30 systems__
svg h=440
<picture name="padlock" x="230" y="330" width="330" height="330" /><rect x="560" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="560" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="662" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="662" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="764" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="764" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="866" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="866" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="968" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="968" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="1070" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1070" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="1172" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1172" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="1274" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1274" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="1376" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1376" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="1478" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1478" y="20" width="88" height="88" fill="var(--green)" /></g><rect x="560" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="560" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="662" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="662" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="764" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="764" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="866" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="866" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="968" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="968" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="1070" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1070" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="1172" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1172" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="1274" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1274" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="1376" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1376" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="1478" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1478" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="560" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="560" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="662" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="662" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="764" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="764" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="866" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="866" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="968" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="968" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="1070" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1070" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="1172" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1172" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="1274" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1274" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="1376" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1376" y="224" width="88" height="88" fill="var(--green)" /></g><rect x="1478" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i1" data-fx="fade"><rect x="1478" y="224" width="88" height="88" fill="var(--green)" /></g><text data-at="i1" x="560" y="390" font-weight="500" hl="i1b*">A common control</text><text data-at="i1c" x="560" y="436" hl="i1d">One test, and all 30 inherit it</text>
--- @i2
# Payroll has __@i2b a rule of its own__
svg h=440
<picture name="two-key-encryption" x="230" y="330" width="360" height="330" /><rect x="560" y="20" width="88" height="88" fill="var(--building)" /><rect x="662" y="20" width="88" height="88" fill="var(--building)" /><rect x="764" y="20" width="88" height="88" fill="var(--building)" /><rect x="866" y="20" width="88" height="88" fill="var(--building)" /><rect x="968" y="20" width="88" height="88" fill="var(--building)" /><rect x="1070" y="20" width="88" height="88" fill="var(--building)" /><rect x="1172" y="20" width="88" height="88" fill="var(--building)" /><rect x="1274" y="20" width="88" height="88" fill="var(--building)" /><rect x="1376" y="20" width="88" height="88" fill="var(--building)" /><rect x="1478" y="20" width="88" height="88" fill="var(--building)" /><rect x="560" y="122" width="88" height="88" fill="var(--building)" /><rect x="662" y="122" width="88" height="88" fill="var(--building)" /><rect x="764" y="122" width="88" height="88" fill="var(--building)" /><rect x="866" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i2b" data-fx="fade"><rect x="866" y="122" width="88" height="88" fill="var(--green)" /></g><rect x="968" y="122" width="88" height="88" fill="var(--building)" /><rect x="1070" y="122" width="88" height="88" fill="var(--building)" /><rect x="1172" y="122" width="88" height="88" fill="var(--building)" /><rect x="1274" y="122" width="88" height="88" fill="var(--building)" /><rect x="1376" y="122" width="88" height="88" fill="var(--building)" /><rect x="1478" y="122" width="88" height="88" fill="var(--building)" /><rect x="560" y="224" width="88" height="88" fill="var(--building)" /><rect x="662" y="224" width="88" height="88" fill="var(--building)" /><rect x="764" y="224" width="88" height="88" fill="var(--building)" /><rect x="866" y="224" width="88" height="88" fill="var(--building)" /><rect x="968" y="224" width="88" height="88" fill="var(--building)" /><rect x="1070" y="224" width="88" height="88" fill="var(--building)" /><rect x="1172" y="224" width="88" height="88" fill="var(--building)" /><rect x="1274" y="224" width="88" height="88" fill="var(--building)" /><rect x="1376" y="224" width="88" height="88" fill="var(--building)" /><rect x="1478" y="224" width="88" height="88" fill="var(--building)" /><text data-at="i2c" x="560" y="390" font-weight="500" hl="i2d*">A system-specific control</text><text data-at="i2e" x="560" y="436" hl="i2f">Two people approve every run</text>
--- @i3
# And some are __@i3b a bit of both__
svg h=440
<picture name="siren" x="230" y="330" width="330" height="330" /><rect x="560" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="560" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="662" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="662" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="764" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="764" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="866" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="866" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="968" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="968" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="1070" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1070" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="1172" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1172" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="1274" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1274" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="1376" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1376" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="1478" y="20" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1478" y="20" width="44" height="88" fill="var(--green)" /></g><rect x="560" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="560" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="662" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="662" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="764" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="764" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="866" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="866" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="968" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="968" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="1070" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1070" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="1172" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1172" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="1274" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1274" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="1376" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1376" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="1478" y="122" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1478" y="122" width="44" height="88" fill="var(--green)" /></g><rect x="560" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="560" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="662" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="662" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="764" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="764" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="866" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="866" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="968" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="968" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="1070" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1070" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="1172" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1172" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="1274" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1274" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="1376" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1376" y="224" width="44" height="88" fill="var(--green)" /></g><rect x="1478" y="224" width="88" height="88" fill="var(--building)" /><g data-at="i3b" data-fx="fade"><rect x="1478" y="224" width="44" height="88" fill="var(--green)" /></g><text data-at="i3c" x="560" y="390" hl="i3d">One team for everybody</text><text data-at="i3g" x="1060" y="390" hl="i3g">And a page for each system</text><text data-at="i3e" x="560" y="436" font-weight="500" hl="i3f*">A hybrid control</text>
--- @i4
# __@i4b Which kind__ is it?
[left 46]
image it-auditor-at-rack 1:1 w=520
[right]
list plain
- @i5 Ask it __@i5b when you plan the work__
- @i6 If the shared part fails, // it fails __@i6b=yellow* for all 30__
```

Bear has [i0b] 30 systems, and they're all in [i0] one data center. Does it need 30 locks on the door? [i1] No. It needs one, and every system gets the benefit. That's [i1b] a common control. [i1c] You test the lock once, and [i1d] all 30 inherit it. [i2] Payroll has [i2b] a rule of its own, [i2e] that [i2f] two people approve every run. [i2c] Nothing else at Bear uses it, so it's [i2d] system-specific. [i3] And some are [i3b] a bit of both. [i3c] Bear has [i3d] one team that handles incidents, for everybody. But the owner of each system [i3g] adds a page on what to do with that system. [i3e] That's [i3f] a hybrid control. [i4] [i5] So when you [i5b] plan the work, ask [i4b] which kind it is. [i6] If the shared part fails, it fails [i6b] for all 30.

## Eighteen, in order (cis)

```screen
# The CIS Controls say __@c0 where to start__
[left 42]
image checklist 1:1 w=450
[right]
big @c1 __@c1b* 18 Controls__
list plain
- @c2 From __@c2b the Center for Internet Security__
- @c3 Against __@c3b the most common attacks__
- @c4 Version __@c4b 8.1__ added __@c4c Govern__
--- @a
# First: __@a0* what do you have__?
cards h=230
- @a1 ![smartphone] __@a1b 1__ Devices
- @a2 ![monitor] __@a2b 2__ Software
- @a3 ![database] __@a3b 3__ Data
text @a4 You can't protect __@a4b what you don't know about__
--- @b
# Then you __@b0* lock it down__, and __@d0* defend it__
svg h=560
<g data-at="b1" data-fx="fade"><picture name="tool-cabinet" x="130" y="170" width="150" height="150" /></g><text data-at="b1" x="130" y="226" text-anchor="middle" hl="b1">4, settings</text><g data-at="b2" data-fx="fade"><picture name="id-badge" x="430" y="170" width="150" height="150" /></g><text data-at="b2" x="430" y="226" text-anchor="middle" hl="b2">5, accounts</text><g data-at="b3" data-fx="fade"><picture name="keys" x="730" y="170" width="150" height="150" /></g><text data-at="b3" x="730" y="226" text-anchor="middle" hl="b3">6, access</text><g data-at="b4" data-fx="fade"><picture name="reopened-finding" x="1030" y="170" width="150" height="150" /></g><text data-at="b4" x="1030" y="226" text-anchor="middle" hl="b4">7, weaknesses</text><g data-at="d1" data-fx="fade"><picture name="logbook" x="130" y="470" width="150" height="150" /></g><text data-at="d1" x="130" y="526" text-anchor="middle" hl="d1">8, logs</text><g data-at="d2" data-fx="fade"><picture name="mailbox" x="394" y="470" width="150" height="150" /></g><text data-at="d2" x="394" y="526" text-anchor="middle" hl="d2">9, email</text><g data-at="d3" data-fx="fade"><picture name="bug" x="658" y="470" width="150" height="150" /></g><text data-at="d3" x="658" y="526" text-anchor="middle" hl="d3">10, malware</text><g data-at="d4" data-fx="fade"><picture name="restore-test" x="922" y="470" width="150" height="150" /></g><text data-at="d4" x="922" y="526" text-anchor="middle" hl="d4">11, backups</text><g data-at="d5" data-fx="fade"><picture name="network" x="1186" y="470" width="150" height="150" /></g><text data-at="d5" x="1186" y="526" text-anchor="middle" hl="d5">12, network</text><g data-at="d6" data-fx="fade"><picture name="radar" x="1450" y="470" width="150" height="150" /></g><text data-at="d6" x="1450" y="526" text-anchor="middle" hl="d6">13, monitoring</text>
--- @d
# Last: __@e0* people__, and __@f0* what can still happen__
svg h=400
<g data-at="e1" data-fx="fade"><picture name="security-training-room" x="140" y="250" width="230" height="230" /></g><text data-at="e1" x="140" y="306" text-anchor="middle" hl="e1">14, training</text><g data-at="e2" data-fx="fade"><picture name="watching-the-provider" x="460" y="250" width="230" height="230" /></g><text data-at="e2" x="460" y="306" text-anchor="middle" hl="e2">15, providers</text><g data-at="e3" data-fx="fade"><picture name="typing" x="780" y="250" width="230" height="230" /></g><text data-at="e3" x="780" y="306" text-anchor="middle" hl="e3">16, applications</text><g data-at="f1" data-fx="fade"><picture name="siren" x="1100" y="250" width="230" height="230" /></g><text data-at="f1" x="1100" y="306" text-anchor="middle" hl="f1">17, incidents</text><g data-at="f2" data-fx="fade"><picture name="hired-burglar" x="1420" y="250" width="230" height="230" /></g><text data-at="f2" x="1420" y="306" text-anchor="middle" hl="f2">18, pen tests</text>
--- @f3
# You don't have to __@f4 learn the list__
[left 42]
image checklist 1:1 w=450
[right]
big You see a problem
text @f5 And you say __@f5b* which Control it is__
--- @o0
# Which Control __@o0b is it__?
table The problem | The Control
- @o1 A program that __@o1b nobody approved__ | @o1c __@o1d* 2__ Software
- @o2 Old files that __@o2b nobody needs__ | @o2c __@o2d* 3__ Data
- @o3 A router with __@o3b the settings it came with__ | @o3c __@o3d* 4__ Settings
- @o4 No record of __@o4b who deleted a file__ | @o4c __@o4d* 8__ Logs
- @o5 A payroll company __@o5b nobody has checked__ | @o5c __@o5d* 15__ Providers
```

That's the catalog. It's huge, and it doesn't tell you where to start. So here's a list that [c0] does. [c2] It comes from [c2b] the Center for Internet Security, or CIS, [c1] and it has [c1b] 18 Controls, [c3] aimed at [c3b] the attacks that happen the most. [c4] Version [c4b] 8.1 kept the same 18, and added a [c4c] Govern function, to match the framework. [a] It starts with [a0] what you have. [a1] The first is your [a1b] devices, [a2] the second is your [a2b] software, [a3] and the third is your [a3b] data. [a4] You can't protect something if you [a4b] don't know it's there. [b] Then you [b0] lock it down. [b1] Settings, [b2] accounts, [b3] who can reach what, [b4] and fixing weaknesses as they turn up. [d0] Then [d1] logs, [d2] email, [d3] malware, [d4] backups, [d5] and the [d6] network. [d] Then [e0] [e1] people, and the [e2] other companies you depend on, and the [e3] applications. And at the end, [f1] what to do when something [f0] happens anyway, and having [f2] somebody try to break in. [f3] You don't have to [f4] say the list from memory. [f5] But you should be able to [f5b] match a problem to a Control. [pause 0.8] [o0] So [o0b] let's match a few. [o1] A laptop has a program on it that [o1b] nobody approved. [o1c] That's [o1d] 2, software. [o2] Customer files from ten years ago are still on a server, and [o2b] nobody needs them. [o2c] That's [o2d] 3, data, because throwing data away is part of looking after it. [o3] A new router still has [o3b] the settings it came with. [o3c] That's [o3d] 4, settings. [o4] Somebody deleted a file, and there's no record of [o4b] who did it. [o4c] That's [o4d] 8, logs. [o5] And another company runs your payroll, and [o5b] nobody has ever checked how it protects the data. [o5c] That's [o5d] 15, providers.

## Two pairs that sound alike (match)

```screen
# __@k0 Two pairs__ are easy to mix up
buckets h=230
- @k1 ![id-badge] __@k1b* Control 5__, accounts
  - @k1c A clerk left in March, // and can __@k1d=yellow still sign in__
  - @k1e Should __@k1f the account__ exist?
- @k2 ![keys] __@k2b* Control 6__, access
  - @k2c A sales rep can open // __@k2d=yellow the payroll files__
  - @k2e __@k2f What can it reach__?
--- @k3
# Here's __@k3a the other pair__
buckets h=230
- @k3b ![network] __@k3c* Control 12__, the network
  - @k3d Nobody has updated // __@k3e=yellow the firewall__ in years
  - @k3f Is it __@k3g in good shape__?
- @k4 ![radar] __@k4b* Control 13__, monitoring
  - @k4c Data went out all night, // and __@k4d=yellow nobody noticed__
  - @k4e Is anybody __@k4f watching__?
--- @l0
# And __@l0b Control 7__ isn't __@l0c Control 18__
buckets h=230
- @l1 ![reopened-finding] __@l1b* 7__ Weaknesses
  - @l1c __@l1d Find them__, and fix them
- @l2 ![hired-burglar] __@l2b* 18__ Penetration tests
  - @l2c __@l2d Use one__ to get in, as an attacker would
```

Most of them are easy to tell apart. [k0] Two pairs aren't. [k1] [k1c] Say that a clerk left in March, and can [k1d] still sign in. That's [k1b] Control 5. [k1e] [k1f] The account shouldn't be there anymore. [k2] [k2c] Now, a sales rep can open [k2d] the payroll files. That's [k2b] Control 6. [k2e] The account belongs there, but it can [k2f] reach too much. So five is about the account, and six is about what it can do. [k3] Here's [k3a] the other pair. [k3b] [k3d] Nobody has updated [k3e] the firewall in years. That's [k3c] Control 12, [k3f] building the network and [k3g] keeping it in good shape. [k4] [k4c] But if data goes out all night, and [k4d] nobody notices, that's [k4b] Control 13. [k4e] It's about [k4f] watching. [pause 0.8] [l0] And don't mix up [l0b] Control 7 with [l0c] Control 18. [l1] In [l1b] 7, [l1c] you [l1d] look for weaknesses, and fix what you find. [l2] In [l2b] 18, [l2c] somebody [l2d] uses a weakness to get in, the way an attacker would.

## Start with the basics (ig)

```screen
# 18 is a lot for __@g0 a small company__
[left 42]
image cafe 1:1 w=460
[right]
list plain
- @g01 Each Control has small steps: __@g02* safeguards__
- @g03 They are sorted into __@g04 three groups__
--- @g1
# Each __@g1a* Implementation Group__ adds to the last
svg h=510
<text data-at="g1d" x="180" y="126" hl="g1e">A small company, with little help from IT</text><text data-at="g1" x="0" y="50" font-weight="500" hl="g1b">Group 1</text><bar x="180" y="0" width="520" height="72" class="green" data-at="g1" data-fx="grow" /><text data-at="g1c" x="730" y="50" hl="g1c*">Essential cyber hygiene:</text><text data-at="g1f" x="1150" y="50" hl="g1f*">for everybody</text><text data-at="g2c" x="180" y="316" hl="g2d">More systems, and more sensitive data</text><text data-at="g2" x="0" y="240" font-weight="500" hl="g2b">Group 2</text><bar x="180" y="190" width="520" height="72" class="gray" data-at="g2" data-fx="grow" /><bar x="710" y="190" width="480" height="72" class="green" data-at="g2+0.6" data-fx="grow" /><text data-at="g3c" x="180" y="506" hl="g3d">Security specialists, and a regulator</text><text data-at="g3" x="0" y="430" font-weight="500" hl="g3b">Group 3</text><bar x="180" y="380" width="1010" height="72" class="gray" data-at="g3" data-fx="grow" /><bar x="1200" y="380" width="380" height="72" class="green" data-at="g3+0.6" data-fx="grow" />
--- @g4
# Here's __@g4b=yellow the trap__
[left 42]
image two-lookalike-tools 1:1 w=450
[right]
list
- (x@g5) Group 1 is __@g5b=yellow Controls 1 to 6__
- (v@g6) Group 1 is __@g6b* the basic safeguards__, // from many Controls
```

Even 18 is a lot for [g0] a small company, [g01] so CIS breaks each Control into small steps, called [g02] safeguards, [g03] and sorts those into [g04] three groups. [g1] [g1a] Implementation [g1b] Group 1 is the basics. CIS calls it [g1c] essential cyber hygiene, and [g1f] every organization should do at least this much. [g1d] It fits [g1e] a small company, without much help from IT. [g2] [g2b] Group 2 is everything in Group 1, and more. [g2c] It's for a company with [g2d] more systems and more sensitive data. [g3] [g3b] Group 3 is all of that and more again. [g3c] It's for a company with [g3d] security specialists, and data that a regulator cares about. [g4] Here's [g4b] the trap. [g5] Group 1 isn't [g5b] Controls 1 through 6. [g6] The groups sort [g6b] the safeguards, and not the Controls.

## Three tools, one goal (recap)

```screen
# __@r0 From the goal__ down to the control
recap
- @r1 :target: The Cybersecurity Framework | @r1b __@r1c* What__ should be true
- @r2 :book-open: SP 800-53 | @r2b A catalog, and __@r2c* you fill in the blanks__
- @r3 :clipboard-check: An auditor | @r3b Tests __@r3c* what you filled in__
- @r4 :list-ordered: CIS Controls | @r4b __@r4c* 18__, for the most common attacks
- @r5 :layers: Implementation Groups | @r5b __@r5c* How far__ to go
```

So here's [r0] what to keep. [r1] The framework from the last video says [r1b] [r1c] what should be true. [r2] {SP 800-53|S P eight hundred, fifty-three} is [r2b] a catalog of controls, and [r2c] you fill in the blanks. [r3] An auditor [r3b] tests [r3c] what you filled in. [r4] The CIS Controls are a shorter list, [r4b] [r4c] 18 of them, against the most common attacks. [r5] And the Implementation Groups tell you [r5b] [r5c] how far to go.

## Where to go next (outro)

[links] So when a control has a blank in it, don't look for the right number. Look for theirs. [next] By now, Bear's IT department has a framework, a catalog, and a list of 18. It has more to do than it can ever finish. So what comes first, and who gets to say? In the next video, we'll start at the very top, with the board, and follow one goal all the way down to one person's desk.
