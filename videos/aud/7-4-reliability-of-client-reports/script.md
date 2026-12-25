---
number: 7.4
title: Can you rely // on this report?
subtitle: Four checks on a schedule that a computer made
bear: questions
question: MCQ-AUD-00484
strip: Complete? | Accurate? | Authentic? | Biased?
---

## It adds up (hook)

```screen
# The schedule and the ledger agree to the dollar
svg h=560
<rect x="0" y="0" width="720" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="sch" style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">Lease schedule</text>
<path class="gr" d="M40 104H680" />
<text x="40" y="178">Leases</text>
<text x="680" y="178" text-anchor="end">40</text>
<text x="40" y="262">Lease liability</text>
<text x="680" y="262" text-anchor="end">$9,000,000</text>
</g>
<rect x="960" y="0" width="720" height="330" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g data-at="led" style="font-family:'Source Serif 4',serif">
<text x="1000" y="70" font-weight="500">General ledger</text>
<path class="gr" d="M1000 104H1640" />
<text x="1000" y="178">Lease liability</text>
<text x="1640" y="178" text-anchor="end">$9,000,000</text>
</g>
<arrow x="0" y="430" width="1680" class="green" data-at="came" text="The entry was made from the schedule" />
```

[sch] The controller at Panda Industries hands you a schedule. Panda rents 40 stores, and the controller says that an {AI|A I} tool read the leases and put the whole thing together in four minutes. It's neat, and it adds up. The lease liability is $9 million. [led] You check the general ledger, and there it is, $9 million. It agrees to the dollar. That feels like evidence, doesn't it? But then you ask where the number in the ledger came from. [came] And somebody made that entry from this schedule. So of course they agree. All you've done is check the schedule against itself. [title] In this video, we'll run four checks on this schedule, and one of them will change the audit.

## Four questions (four)

```screen
# Ask four questions about anything that a client gives you
[left 40]
image lease-check 4:3 ;; An auditor holds up one crisp page beside a messy pile of old paper contracts
[right]
table Question | What could be wrong
- @q1 Complete? | Something is missing
- @q2 Accurate? | Something is wrong
- @q3 Authentic? | It is not what it claims to be
- @q4 Biased? | Somebody shaped it
```

It doesn't matter if a report comes from a person, a system, or an {AI|A I} tool. You ask the same four questions. [q1] Is it complete, or is something missing? [q2] Is it accurate, or is something in it wrong? [q3] Is it authentic? Is it really what it claims to be, or has somebody made it up, or changed it? [q4] And could management have shaped it, on purpose or not? That last one is called susceptibility to management bias. Let's take them one at a time.

## Is anything missing? (complete)

```screen
# Count what went in, and look for what never did
strip 1
strip done 1 @ok All 40 leases
svg h=500
<rect x="6" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M20 34H68M20 54H68M20 74H50" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="106" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M120 34H168M120 54H168M120 74H150" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="206" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M220 34H268M220 54H268M220 74H250" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="306" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M320 34H368M320 54H368M320 74H350" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="406" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M420 34H468M420 54H468M420 74H450" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="506" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M520 34H568M520 54H568M520 74H550" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="606" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M620 34H668M620 54H668M620 74H650" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="706" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M720 34H768M720 54H768M720 74H750" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="806" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M820 34H868M820 54H868M820 74H850" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="906" y="6" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M920 34H968M920 54H968M920 74H950" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="6" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M20 156H68M20 176H68M20 196H50" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="106" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M120 156H168M120 176H168M120 196H150" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="206" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M220 156H268M220 176H268M220 196H250" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="306" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M320 156H368M320 176H368M320 196H350" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="406" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M420 156H468M420 176H468M420 196H450" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="506" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M520 156H568M520 176H568M520 196H550" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="606" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M620 156H668M620 176H668M620 196H650" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="706" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<rect data-at="two" data-fx="fade" data-hide="1" x="706" y="128" width="76" height="98" rx="5" fill="var(--marker)" />
<path d="M720 156H768M720 176H768M720 196H750" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="806" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M820 156H868M820 176H868M820 196H850" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="906" y="128" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M920 156H968M920 176H968M920 196H950" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="6" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M20 278H68M20 298H68M20 318H50" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="106" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M120 278H168M120 298H168M120 318H150" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="206" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M220 278H268M220 298H268M220 318H250" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="306" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M320 278H368M320 298H368M320 318H350" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="406" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M420 278H468M420 298H468M420 318H450" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="506" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M520 278H568M520 298H568M520 318H550" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="606" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M620 278H668M620 298H668M620 318H650" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="706" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M720 278H768M720 298H768M720 318H750" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="806" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M820 278H868M820 298H868M820 318H850" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="906" y="250" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M920 278H968M920 298H968M920 318H950" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="6" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M20 400H68M20 420H68M20 440H50" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="106" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M120 400H168M120 420H168M120 440H150" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="206" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<rect data-at="two" data-fx="fade" data-hide="1" x="206" y="372" width="76" height="98" rx="5" fill="var(--marker)" />
<path d="M220 400H268M220 420H268M220 440H250" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="306" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M320 400H368M320 420H368M320 440H350" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="406" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M420 400H468M420 420H468M420 440H450" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="506" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M520 400H568M520 420H568M520 440H550" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="606" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M620 400H668M620 420H668M620 440H650" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="706" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M720 400H768M720 420H768M720 440H750" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="806" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M820 400H868M820 420H868M820 440H850" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<rect x="906" y="372" width="76" height="98" rx="5" fill="#ffffff" style="filter:drop-shadow(0 3px 8px rgb(28 30 33 / 14%))" />
<path d="M920 400H968M920 420H968M920 440H950" stroke="var(--line)" stroke-width="5" stroke-linecap="round" />
<g data-at="all"><text x="1160" y="62" text-anchor="end" font-weight="500">40</text><text x="1188" y="62">contracts on file</text></g>
<g data-at="read"><text x="1160" y="172" text-anchor="end" font-weight="500">38</text><text x="1188" y="172">read by the tool</text></g>
<g data-at="two"><text x="1160" y="282" text-anchor="end" font-weight="500">2</text><text x="1188" y="282">typed in by hand</text></g>
<g data-at="pay"><text x="1160" y="422" text-anchor="end" font-weight="500">40</text><text x="1188" y="422">landlords paid each month</text></g>
```

Start with the count. [all] Panda has 40 signed leases on file. How many of them did the tool read? You don't guess. You look at the tool's own log. [read] It read 38. [two] It couldn't read the other 2, because one was a bad scan, and one had changes written on it by hand. A tool can skip a contract like that, and the schedule still looks finished. Here, somebody noticed, and typed those 2 in. So all 40 are there. But what about a lease that nobody ever put in the folder? The tool can't tell you about that one, and neither can the count. [pay] But somebody still has to pay the rent. So you look at who Panda pays every month, and you find 40 landlords. All 40 are on the schedule. [ok] So nothing's missing.

## Did it read them right? (accurate)

```screen
# Go back to the signed lease
strip 2
strip done 2 @ok 10 out of 10
[left 50]
doc Signed lease ;; Store 14
- @r1 Rent | $100,000 a year
- @t1 First term | 5 years
- @o1 Option to renew | 5 more years
[right]
doc Panda's schedule ;; Store 14
- @r2 Rent | $100,000 a year
- @t2 First term | 5 years
- @o2 Option to renew | 5 more years
```

Next, did the tool read them right? It can misread a number. It can even come up with one that isn't in the contract at all, and it'll look just as neat as the others. So you pick a sample, and you go back to the signed leases. Look at the things that drive the liability. [r1] The rent [r2] agrees. [t1] The first term [t2] agrees. [o1] And the option to renew [o2] agrees, too. Then you take those terms, and the number of years that Panda counted, and you work out the liability yourself. [ok] You check 10 leases, and all 10 are right. So far, this is a good schedule. A lot of people would stop here.

## Is this what the tool made? (authentic)

```screen
# Compare it with what the tool really produced
strip 3
strip done 3 @ok 12 changed by hand
svg h=550
<rect x="0" y="0" width="740" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="40" y="70" font-weight="500">The tool's run log</text>
<path class="gr" d="M40 104H700" />
<g data-at="log">
<text x="40" y="164" class="ax">Store</text>
<text x="700" y="164" text-anchor="end" class="ax">Years counted</text>
<text x="40" y="244">Store 7</text>
<text x="700" y="244" text-anchor="end">10 years</text>
<text x="40" y="316">Store 14</text>
<text x="700" y="316" text-anchor="end">10 years</text>
<text x="40" y="388">Store 22</text>
<text x="700" y="388" text-anchor="end">5 years</text>
<text x="40" y="460">Store 31</text>
<text x="700" y="460" text-anchor="end">10 years</text>
</g></g>
<rect x="940" y="0" width="740" height="524" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<rect data-at="diff" data-fx="sweep" data-hide="1" x="1518.3" y="231.4" width="126.7" height="14.8" fill="var(--marker)" />
<rect data-at="diff" data-fx="sweep" data-hide="1" x="1518.3" y="303.4" width="126.7" height="14.8" fill="var(--marker)" />
<rect data-at="diff" data-fx="sweep" data-hide="1" x="1518.3" y="447.4" width="126.7" height="14.8" fill="var(--marker)" />
<text x="980" y="70" font-weight="500">Panda's schedule</text>
<path class="gr" d="M980 104H1640" />
<g data-at="sch">
<text x="980" y="164" class="ax">Store</text>
<text x="1640" y="164" text-anchor="end" class="ax">Years counted</text>
<text x="980" y="244">Store 7</text>
<text x="1640" y="244" text-anchor="end">5 years</text>
<text x="980" y="316">Store 14</text>
<text x="1640" y="316" text-anchor="end">5 years</text>
<text x="980" y="388">Store 22</text>
<text x="1640" y="388" text-anchor="end">5 years</text>
<text x="980" y="460">Store 31</text>
<text x="1640" y="460" text-anchor="end">5 years</text>
</g></g>
```

But is this really what the tool made? You didn't get it from the tool. You got it from the controller. So ask for the tool's own run log, and put the two side by side. [log] Here's how many years of rent the tool counted for each store. The tool was set up to count the first term and the option. [sch] And here's what's on the schedule that you were given. [diff] They're not the same. Store 7 went from 10 years to 5. So did store 14, and so did 31. In all, 12 of the 40 leases were changed after the tool was finished. [ok] Now, that's not a forgery. The log shows every change, and it shows who made it. It was the {CFO|C F O}. So you know what you're looking at. What you don't know is why.

## Which way do they lean? (biased)

```screen
# All 12 changes push the liability down
strip 4
strip done 4 @ok It looks like it
svg h=570
<column x="60" y="176" width="300" height="284" class="gray" />
<g data-at="opt" data-fx="fade"><column x="540" y="176" width="300" height="284" class="gray" /><bar x="540" y="57" width="300" height="120" class="hatch" /></g>
<path d="M0 461.5H900" stroke="var(--text)" stroke-width="3" />
<path data-at="lim" data-fx="fade" data-hide="1" d="M0 145H900" stroke="var(--green)" stroke-width="5" />
<g><text x="210" y="516" text-anchor="middle">Panda's schedule</text><text x="210" y="562" text-anchor="middle" font-weight="500">$9.0 million</text></g>
<g data-at="opt" data-fx="fade"><text x="690" y="516" text-anchor="middle">Options put back</text><text x="690" y="562" text-anchor="middle" font-weight="500">$12.8 million</text></g>
<g data-at="lim"><text x="950" y="137">The bank's limit on leases</text><text x="950" y="183" font-weight="500">$10 million</text></g>
```

Are changes like this always wrong? No. If Panda really plans to leave store 7, then 5 years is right. So don't look at one change. Look at all 12, and ask which way they lean. Every one of them takes out the option to renew. Not one goes the other way. [opt] If you put those options back, the liability isn't $9 million. It's about $12.8 million. [lim] And Panda's bank says that its lease liability can't go over $10 million. So the {CFO|C F O} could change the schedule, and had a good reason to want to. That's what you're looking for, an opportunity and an incentive. [ok] That doesn't prove that anybody did anything wrong. But you can't rely on this schedule the way it is. You take those 12 leases, one at a time, and you ask what shows that Panda is leaving.

## Now try a filter (query)

```screen
# What does this filter leave out?
[left 62]
code What customers owe, December 31, Year 2
- @c1 SELECT customer, balance
- @c2 FROM   receivables
- @c3 WHERE  invoice_date > 'Jan 1, Year 2'
- @c4 > AND  status = 'Active'
[right]
countdown
--- @done
# It leaves out the ones most likely to go bad
table The filter | What it leaves out
- @a1 After January 1, Year 2 | @b1 Old bills that nobody has paid
- @a2 Active customers only | @b2 Customers in a dispute
note @fix Read the filter, test its edges, and run it yourself
```

It won't always be an {AI|A I} tool. Most reports come from a query, and somebody wrote the filter. So here's one for you. You asked for everything that customers owe at the end of Year 2, and Panda ran this. [c1] It pulls each customer and its balance [c2] from the receivables. [c3] It takes invoices from after January 1, Year 2, [c4] and customers that are marked active. What's missing? [stop] Stop the video here, and work it out. [pause 8] [done] Two things. [a1] The date leaves out January 1. But the bigger problem is everything before it. [b1] If a bill from Year 1 still hasn't been paid, it's not on your list. [a2] And the word active [b2] leaves out any customer that Panda has marked as something else, like one that's in a dispute. Those are the balances that you worry about most, and they're the ones that disappeared. What's left looks great. [fix] So whenever you get a report, ask to see the filter, check what happens at the edges, and run it yourself.

## Before you answer (recap)

```screen
# Each question has its own check
recap
- @r1 Complete? | Count it, and check another source
- @r2 Accurate? | Go back to the signed papers
- @r3 Authentic? | Compare it with the system's own copy
- @r4 Biased? | See which way the changes lean
```

So let's put it together. [r1] For completeness, count, and then compare with something that comes from somewhere else, like the rent payments. [r2] For accuracy, go back to the original papers. [r3] For authenticity, get what the system really produced, and compare. [r4] And for bias, look at the choices that people made, and which way they lean.

## One from the book (question)

Here's one from the chapter. It's a report about journal entries, and it comes with a filter on the posting date. Some entries were dated December 31, but they weren't posted until January. Ask yourself what that filter does to them, and which of our four questions that is. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The entries are real, and they are not in the report
[left 44]
table tight The adjustments |
- @k1 Dated | December 31
- @k2 Posted | Mid-January
- @k3 In the report? | No
[right]
answers
- @ok Incompleteness, because the year-end adjustments are left out
- @x1 Inaccuracy, because January postings will show the wrong amounts ;; Their amounts are fine
- @x2 Inauthenticity, because entries posted after year-end are not genuine ;; They are normal at year-end
- @x3 Management bias, because Kodiak's staff chose the date filter ;; Nothing shows a motive
```

[k1] The adjustments are dated December 31, [k2] but they were posted in January, [k3] so a filter on the posting date never picks them up. [ok] The report isn't complete. And year-end adjustments are some of the entries that you most want to see. [x1] It's not accuracy, because nothing says that an amount is wrong. [x2] It's not authenticity, because posting adjustments in January is how most companies close their books. [x3] And bias is the one to be careful with. Yes, somebody at the company chose the filter, and that could be worth a question. But what you know for sure is that entries are missing.

## Where to go next (outro)

So when a report looks perfect, ask where it came from before you use it. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll ask a client for its payroll data, and we'll clean it up before it fools us. [date] See you there.
