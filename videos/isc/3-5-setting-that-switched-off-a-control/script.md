---
number: 3.5
title: The setting that // switched off a control
subtitle: It ran on every bill, and it stopped almost none of them
bear: scale
question: MCQ-ISC-00101
links: Change Management: the chapter, its practice questions, and a simulation
---

## Forty dollars, or forty-seven (hook)

```screen
# Bear Co. paid this one
[left 58]
table 100 office chairs | Price | Total
- @po The order | $40 | $4,000
- @bill (hl@diff) The bill | $47 | $4,700
- @paid (total) Paid by the system | | $4,700
[right]
note @on Was the control on? ;; @on2 Yes
note @ran Did it run? ;; @ran2 Yes
image sql-table-join 1:1 w=280
```

Bear Co. ordered 100 office chairs. [po] They agreed on $40 each, so that's $4,000. [bill] Then the bill came, and it said $47. [diff] That's $700 too much. Now, Bear Co. has a control for exactly this. Before anything gets paid, the system compares the bill with the order. Nobody can forget to do it. So on this bill, [on] was the control turned on? [on2] It was. [ran] Did it run? [ran2] It did. [paid] And it said, that's fine, and paid all $4,700. [title] In this video, we'll find out how a control can be on, and do its job every single time, and stop almost nothing. Then we'll look at how you'd catch it.

## One number on a screen (setting)

```screen
# How far off is too far?
[left 50]
doc Settings, accounts payable ;; Bear Co.
- @a1 Check for duplicates | On
- @a3 Second approval over | $10,000
- @a2 (hl@tol) Price can be off by | 2%
text @cp Each is a configuration parameter
[right]
image @img open-gate 1:1 w=430
```

Here are a few of Bear Co.'s settings for paying bills. [a1] The system looks for a bill that came in twice. [a3] Anything over $10,000 needs a second approval. [a2] And the price on a bill can be off by 2%. Why let it be off at all? [pause 1] Because small differences are normal. Something got rounded, or there's a little shipping, and you don't want to stop every bill over a penny. [tol] So up to 2%, it pays. Over 2%, it stops, and a person has to look. That 2% is called the tolerance, [cp] and settings like these are called configuration parameters. This isn't programming. You go to a screen, you type a number, and you click save. [img] And from that second on, every bill gets measured against the new number.

## Two percent, or twenty (math)

```screen
# The same three bills, with two settings
table Bill | Off by | <At 2% | <At 20%
- @m1 Shelving, $6,000 | 1.5% | <@m1b Pay | <@n1! Pay
- @m2 (hl@why) Chairs, $4,000 | 17.5% | <@m2b Stop | <@n2! Pay
- @m3 Laptops, $8,000 | 23% | <@m3b Stop | <@n3! Stop
```

Let's run three bills through it. [m1] The shelving was off by 1.5%. At a limit of 2%, [m1b] it gets paid. [m2] The chairs were $700 over on $4,000. That's 17.5%, [m2b] so they stop. [m3] And the laptops were 23% over. [m3b] Stop. Now somebody changes one number, from 2 to 20. What happens to the same three bills? [pause 2] [n1] The shelving still gets paid. [n2] And now the chairs do, too. [why] That's our $4,700. [n3] The laptops still get stopped. And that's the nasty part. The control still catches something now and then, so everybody thinks that it works.

## A year of bills (dots)

```screen
# How far off were the bills that got paid?
svg h=580
<path d="M150 516H1680" fill="none" stroke="var(--quiet)" stroke-width="3" />
<text x="213" y="570" class="ax" text-anchor="middle">Jan</text>
<text x="465" y="570" class="ax" text-anchor="middle">Mar</text>
<text x="716" y="570" class="ax" text-anchor="middle">May</text>
<text x="968" y="570" class="ax" text-anchor="middle">Jul</text>
<text x="1220" y="570" class="ax" text-anchor="middle">Sep</text>
<text x="1471" y="570" class="ax" text-anchor="middle">Nov</text>
<g data-at="two" data-fx="fade" data-hide="1"><path d="M150 471.0H1680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="0" y="486" font-weight="500" style="font-size:44px">2%</text></g>
<g data-at="twenty" data-fx="fade" data-hide="1"><path d="M150 66.0H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="81" font-weight="500" style="font-size:44px">20%</text></g>
<g data-at="pay" data-fx="fade"><circle cx="181.5" cy="498.0" r="10" fill="var(--quiet)" /><circle cx="225.5" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="257.0" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="313.6" cy="493.5" r="10" fill="var(--quiet)" /><circle cx="363.9" cy="484.5" r="10" fill="var(--quiet)" /><circle cx="426.8" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="470.9" cy="489.0" r="10" fill="var(--quiet)" /><circle cx="508.6" cy="496.9" r="10" fill="var(--quiet)" /><circle cx="565.2" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="621.9" cy="500.2" r="10" fill="var(--quiet)" /><circle cx="678.5" cy="491.2" r="10" fill="var(--quiet)" /><circle cx="728.8" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="766.6" cy="486.8" r="10" fill="var(--quiet)" /><circle cx="823.2" cy="494.6" r="10" fill="var(--quiet)" /><circle cx="867.2" cy="487.9" r="10" fill="var(--quiet)" /><circle cx="930.2" cy="495.8" r="10" fill="var(--quiet)" /><circle cx="967.9" cy="421.5" r="11" fill="var(--quiet)" /><circle cx="1012.0" cy="486.8" r="10" fill="var(--quiet)" /><circle cx="1068.6" cy="356.2" r="11" fill="var(--quiet)" /><circle cx="1106.3" cy="502.5" r="10" fill="var(--quiet)" /><circle cx="1150.4" cy="403.5" r="11" fill="var(--quiet)" /><circle cx="1207.0" cy="255.0" r="11" fill="var(--quiet)" /><circle cx="1251.0" cy="490.1" r="10" fill="var(--quiet)" /><circle cx="1301.4" cy="318.0" r="11" fill="var(--quiet)" /><circle cx="1351.7" cy="122.2" r="11" fill="var(--quiet)" /><circle cx="1395.8" cy="492.4" r="10" fill="var(--quiet)" /><circle cx="1439.8" cy="214.5" r="11" fill="var(--quiet)" /><circle cx="1483.8" cy="97.5" r="11" fill="var(--quiet)" /><circle cx="1527.9" cy="485.6" r="10" fill="var(--quiet)" /><circle cx="1578.2" cy="174.0" r="11" fill="var(--quiet)" /><circle cx="1622.2" cy="88.5" r="11" fill="var(--quiet)" /></g>
<g data-at="over" data-fx="fade" data-hide="1"><circle cx="967.9" cy="421.5" r="13" fill="var(--green)" /><circle cx="1068.6" cy="356.2" r="13" fill="var(--green)" /><circle cx="1150.4" cy="403.5" r="13" fill="var(--green)" /><circle cx="1207.0" cy="255.0" r="13" fill="var(--green)" /><circle cx="1301.4" cy="318.0" r="13" fill="var(--green)" /><circle cx="1351.7" cy="122.2" r="13" fill="var(--green)" /><circle cx="1439.8" cy="214.5" r="13" fill="var(--green)" /><circle cx="1483.8" cy="97.5" r="13" fill="var(--green)" /><circle cx="1578.2" cy="174.0" r="13" fill="var(--green)" /><circle cx="1622.2" cy="88.5" r="13" fill="var(--green)" /></g>
<g data-at="jun!" data-fx="fade"><path d="M905 92V516" fill="none" stroke="var(--quiet)" stroke-width="3" /></g>
<g data-at="chairs" data-fx="fade" data-hide="1"><text x="1322" y="137" text-anchor="end" style="font-size:44px">The chairs</text></g>
```

So you're the auditor, and it's the end of December. Take the bills that Bear Co. paid this year, [pay] and put a dot for each one. The higher the dot, the further off the price was. [two] Here's the line at 2%, where the limit's supposed to be. In the first half of the year, everything that got paid is under it. [pause 1] Then look at the summer. [over] The dots start to climb. 5%, 12%, 19%. Every green one should've stopped, and they all got paid. [chairs] There are our chairs, in October. [twenty] And here's the line that the system was really using, up at 20. You haven't even opened the settings yet, and you already know that something changed [jun] around the end of June.

## Who moved the line? (who)

```screen
# The system remembers who changed it
[left 50]
doc Change history ;; Price can be off by
- @h1 Before | 2%
- @h2 After | 20%
- @h3 When | June 28
- @h4 Who | An administrator
- (hl@none) @h5 Change ticket | None
[right]
note @w1 Is it fraud? ;; @w2 Nobody knows yet
note @x1 What to do now ;; @x2 Look again at every bill paid since then
image cicd-release-gate 1:1 w=280
```

Now open the history of that one setting. [h1] It used to say 2. [h2] It says 20. [h3] Somebody changed it on June 28, [h4] and it was an administrator in IT. [h5] The change ticket? [none] There isn't one. So there's no sign that anybody asked for it, approved it, or tested it. [w1] Was somebody stealing? [w2] You don't know. Maybe the bills were piling up, and somebody wanted them to go away. It doesn't change your answer. For six months, this control wasn't the one that Bear Co. thinks it has. [x1] So putting it back to 2% isn't enough. [x2] Somebody has to go back through every bill since June 28 that was more than 2% off.

## Where did it break? (four)

```screen
# Four places where a setting can go wrong
table The setting has to be | <Bear Co.
- @q1 Chosen by the right people | <@q1b Yes, the controller approved 2%
- @q2 Set that way in the system | <@q2b Yes, it said 2% in January
- @q3 Changed only with approval | <@q3b No, one person did it alone
- (hl@worst) @q4 Compared with the approved list | <@q4b No, nobody looked for six months
```

So where did it go wrong? There are four places to look, and they go in order. [q1] Did the right people pick the number? [q1b] Yes. The controller approved 2%. [q2] Did it get into the system like that? [q2b] Yes. In January, it was 2%. [q3] After that, can somebody change it without approval? [q3b] That's where it broke. One person could do it alone. [q4] And the last one. Does anybody compare the settings with the approved list? [q4b] Nobody did. That approved list is called a baseline. [worst] If a tool checked the system against it every night, somebody would've known on June 29. And this would be a problem with one day of bills, and not six months.

## Out of the box (defaults)

```screen
# A new system comes with its own settings
[left 52]
doc Straight from the vendor ;; Before anybody decides
- @d1 Price can be off by | 15%
- @d2 Check for duplicates | Off
- @d3 Second approval | None
[right]
note @own1 Who decides? ;; @own2 The people who own the process
note @then1 And then ;; @then2 Approve it, write it down, test it
image plan 1:1 w=280
```

One more way to end up here, and nobody has to change a thing. When you buy a system, it comes with settings already filled in. [d1] This one would let a price be off by 15%. [d2] It doesn't look for duplicates, [d3] and nothing needs a second approval. The vendor picked those so that it would run anywhere, on the first day, for everybody. They don't know what your company can live with. So before it goes live, [own1] somebody has to go through them. And it isn't IT, and it isn't the consultant. [own2] It's whoever owns the process. The accounts payable manager picks the limit, [then1] the controller approves it, [then2] it goes on the baseline, and it gets tested. And check them all again after an upgrade, because an upgrade can add new settings, or reset the ones you had.

## Four questions (recap)

```screen
# For any setting that a control depends on
[left 66]
recap
- @r1 Selected | Did the process owner choose it?
- @r2 Implemented | Is that what the system says?
- @r3 Maintained | Did each change get approved?
- @r4 Monitored | Does somebody compare it with the baseline?
[right]
image conveyor 1:1 w=360
```

The exam has four words for this. [r1] Selected. Did the right person choose it? [r2] Implemented. Is that really what's in the system? [r3] Maintained. When it changed, did that go through change management? [r4] And monitored. Is anybody comparing it with the baseline? Changing a setting is a change like any other. It needs a ticket, even when it's only one number.

## One from the book (question)

Here's one from the chapter. Grizzly's buying a new payables system, and the consultant has a suggestion. Ask yourself who should be choosing. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who knows what Grizzly can live with?
[left 32]
note @a1 The vendor ;; Knows the software
note @a2 The owner ;; Knows the process
image robot-test 1:1 w=260
[right]
answers
- @ok Have process owners decide and approve each setting and record it in a baseline
- @x1 Keep the vendor's defaults, since the vendor has tested them with many customers ;; Tested, but not for Grizzly
- @x2 Have the consultant choose each setting, since the consultant knows the application best ;; Not theirs to choose
- @x3 Keep the defaults at go-live, then compare the live settings with them every week ;; Checks against the wrong list
```

[a1] The vendor and the consultant both know the software. [a2] But they don't know how much risk Grizzly wants to take when it pays its bills. The people who run payables do. [ok] So they decide, somebody approves it, and it goes on the baseline. [x1] The vendor's settings did work for a lot of customers. That doesn't make them right for this one. [x2] The consultant can explain what each setting does, but it isn't their call. [x3] And the last one's a trap, because checking every week sounds great. But if nobody ever approved the list, you're only making sure that the wrong settings stay wrong.

## Where to go next (outro)

So when somebody tells you that a control is automatic, ask what it's set to. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, somebody at the head office asks one big question, and the cash registers in 40 stores slow to a crawl. We'll see where a question like that belongs, and why the data there is laid out like a star. [date] See you there.
