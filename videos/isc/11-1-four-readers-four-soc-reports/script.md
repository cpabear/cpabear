---
number: 11.1
title: Four readers, four reports
subtitle: SOC 1, SOC 2, SOC 3, and SOC for Cybersecurity
bear: guest
question: MCQ-ISC-00608
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Four messages (hook)

```screen
# Four people want a SOC report
[left 46]
image four-envelopes 1:1 w=430
[right]
list plain
- @a "I audit one of your clients"
- @b "We might sign up with you"
- @c "I'm just reading your website"
- @d "Our investors want one of ours"
```

Bear Co. runs payroll for 640 other companies, and on Monday morning it has four messages. [a] One's from an auditor, whose client uses Bear. [b] One's from a company that might sign up. [c] One's from somebody who's just reading the website. [d] And one's from Grizzly, a client of Bear's, whose investors have been asking questions. All four of them want the same thing, a {SOC|sock} report. And each of them needs a different one. [title] In this video, we'll start with who's asking, and what they need to know, and find the right report for each of them.

## You are the one who writes it (who)

```screen
# You look at Bear once, for all of its clients
svg h=450
<g data-at="you"><icon name="search" x="150" y="90" size="84" /><text x="150" y="250" text-anchor="middle" font-weight="500">You</text><text x="150" y="298" class="ax" text-anchor="middle">Service auditor</text></g>
<road y="134" from="256" to="550" data-at="you+0.8" />
<g data-at="bear"><icon name="calculator" x="660" y="90" size="84" /><text x="660" y="250" text-anchor="middle" font-weight="500">Bear</text><text x="660" y="298" class="ax" text-anchor="middle">Service organization</text></g>
<road y="134" from="766" to="1080" data-at="many" />
<path data-at="many" data-fx="fade" d="M1132 24H1660M1132 41H1660M1132 58H1660M1132 75H1660M1132 92H1660M1132 109H1660M1132 126H1660M1132 143H1660M1132 160H1660M1132 177H1660M1132 194H1660M1132 211H1660M1132 228H1660M1132 245H1660M1132 262H1660M1132 279H1660M1132 296H1660M1132 313H1660M1132 330H1660M1132 347H1660" fill="none" stroke="var(--road)" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 17" />
<circle data-at="gz!" data-fx="pop" cx="1336" cy="160" r="12" fill="var(--green)" />
<g data-at="many"><text x="1127" y="410" font-weight="500">640 clients</text><text x="1346" y="410" class="ax">User entities</text></g>
```

[you] In AUD, you sat with a client's auditor, and read one of these. Now you're the CPA who goes to Bear, does the testing, and writes the report. That's the service auditor. [bear] Bear's the service organization. [many] And you do it once, for all 640 clients. The exam calls them user entities. [gz] Grizzly's one of them. So let's start with Grizzly's auditor.

## Grizzly's auditor (numbers)

```screen
# Grizzly didn't work out one of these numbers
[left 50]
doc Income statement ;; Grizzly, Year 2
- @is Sales | $30,000,000
- @is+0.1 Cost of goods sold | 17,000,000
- @is+0.2 (hl@num) Payroll | 5,000,000
- @is+0.3 Rent and other costs | 3,000,000
- @is+0.4 (total) Income | $5,000,000
[right]
note @num Worked out by ;; Bear
note @ask What the auditor asks ;; Are Bear's controls over it any good?
image sticky-notes 1:1 w=280
--- @open
# A SOC 1 is about the customer's numbers
[left 50]
doc SOC 1 report ;; Bear's payroll system
- @obj (label) Control objective
- @obj+0.4 Payroll changes are authorized
- @tst (label) What we tested
- @tst+0.4 Who approved 40 changes
- @res (label) Result
- @res+0.4 No exceptions noted
[right]
note @mgt Who sets the objective? ;; Bear's management
note @may Who may read it? ;; Bear, its clients, and their auditors
image audit 1:1 w=280
```

[is] Here's Grizzly's income statement. Its own people worked out the sales, and the rent. [num] But they didn't work out the payroll. Bear did. [ask] So Grizzly's auditor wants to know if the controls behind that number are any good, and those controls aren't at Grizzly. They're at Bear. [open] That's a {SOC 1|sock one}. It covers the controls that matter to a customer's financial reporting, and if you open one up, this is what's inside. [obj] There's a goal, called a control objective. "Payroll changes are authorized." [tst] Then there's what you tested, [res] and what you found. [mgt] Now, who decided that this was the goal? Bear's own management. [may] And only three groups may read the report: Bear, its clients, and those clients' auditors. A company that might sign up isn't on that list.

## The company that might sign up (promises)

```screen
# The next one would hand over its people's data
cards h=180
- @q1 ![soc-trust-boundary] :lock: Can a stranger get in? ;; @s1 Security, which is always covered
- @q2 ![disaster-hot-site] :calendar-check: Will it work on payday? ;; @s2 Availability, if Bear adds it
- @q3 ![privacy-shredder-vault] :contact: What happens to their details? ;; @s2+0.4 Privacy, if Bear adds it
--- @crit
# In a SOC 2, Bear doesn't write the criteria
[left 50]
doc SOC 1 report ;; Bear's payroll system
- (hl@own) (label) Control objective
- Payroll changes are authorized
- (label) What we tested
- (label) Result
note @bow Set by Bear's management
[right]
doc SOC 2 report ;; Bear's payroll system
- (hl@aic) (label) Criterion CC6.2
- Access is given, and taken away
- (label) What we tested
- (label) Result
note @aicpa Set by the AICPA ;; @wid For readers who know enough
```

So what does that company want to know? It'd be sending Bear the bank account of everybody who works there. [q1] So, can a stranger get in? [q2] Will Bear be up and running on payday? [q3] And what will Bear do with all those people's details, while it has them, and after that? That's a {SOC 2|sock two}. [s1] It always covers security, [s2] and management can add up to four more subjects. [crit] Inside, it looks a lot like a {SOC 1|sock one}. There's a goal, a test, and a result. But look at where the goal comes from. [own] In a {SOC 1|sock one}, [bow] Bear's management sets it. [aic] In a {SOC 2|sock two}, it's one of the trust services criteria, [aicpa] and those come from the {AICPA|A I C P A}. A {SOC 2|sock two} is restricted, too. But its circle is wider. [wid] It takes in people who know enough to understand it, and a company that might sign up can be one of them.

## Somebody reading the website (public)

```screen
# For the website, take the details out
svg h=560
<g data-at="op" data-fx="fade"><rect x="230" y="14" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="260" y="72" font-weight="500">Our opinion</text><path d="M260 112h245M260 140h220M260 168h150" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="as" data-fx="fade"><rect x="596" y="14" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="626" y="72" font-weight="500">Its assertion</text><path d="M626 112h250M626 140h190" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="de" data-fx="fade"><rect x="986" y="38" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="974" y="26" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="962" y="14" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="992" y="72" font-weight="500">The system</text><path d="M992 112h250M992 140h230M992 168h250M992 196h215M992 224h240" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="te" data-fx="fade"><rect x="1354" y="38" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="1342" y="26" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 3px 9px rgb(28 30 33 / 14%))" /><rect x="1330" y="14" width="310" height="250" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1360" y="72" font-weight="500">Our tests</text><path d="M1360 112h250M1360 140h240M1360 168h225M1360 196h250M1360 224h235" fill="none" stroke="var(--ahead)" stroke-width="5" stroke-linecap="round" /></g>
<text x="0" y="380" font-weight="500">SOC 2</text>
<g data-at="op"><text x="385" y="380" text-anchor="middle">Yes</text></g><g data-at="as"><text x="751" y="380" text-anchor="middle">Yes</text></g><g data-at="de"><text x="1117" y="380" text-anchor="middle">In detail</text></g><g data-at="te"><text x="1485" y="380" text-anchor="middle">All of them</text></g>
<path class="gr" d="M0 420H1680" />
<rect data-at="s3" data-fx="sweep" x="0" y="471" width="104" height="15" fill="var(--marker)" />
<g data-at="s3"><text x="0" y="484" font-weight="500">SOC 3</text></g>
<g data-at="s3a"><text x="385" y="484" text-anchor="middle">Yes</text><text x="751" y="484" text-anchor="middle">Yes</text></g><g data-at="s3b"><text x="1117" y="484" text-anchor="middle">Briefly</text></g><g data-at="s3c"><text x="1485" y="484" text-anchor="middle">None</text></g>
```

Then there's the person on the website. That could be anybody, so Bear can't send them a restricted report. What's in a {SOC 2|sock two}? [op] Your opinion, [as] a written statement from Bear's management, called its assertion, [de] a long description of the system, [te] and every test you did. [s3] Now take out what a stranger couldn't follow. [s3a] Keep the opinion and the assertion. [s3b] Shorten the description. [s3c] And leave out the tests. That's a {SOC 3|sock three}. It's about the same subjects as a {SOC 2|sock two}, but it's for general use, so Bear can put it on the website.

## Grizzly's investors (whole)

```screen
# Grizzly doesn't run a system for anybody else
svg h=520
<g data-at="b1"><text x="0" y="66" font-weight="500">Bear</text><text x="0" y="114" class="ax">SOC 2</text></g>
<g data-at="b1"><icon name="calculator" x="760" y="20" size="76" class="green" /><text x="760" y="152" text-anchor="middle">Payroll</text></g>
<g data-at="b2"><icon name="receipt-text" x="1030" y="20" size="76" class="gray" /><text x="1030" y="152" class="ax" text-anchor="middle">Billing</text><icon name="users" x="1300" y="20" size="76" class="gray" /><text x="1300" y="152" class="ax" text-anchor="middle">Hiring</text><icon name="globe" x="1570" y="20" size="76" class="gray" /><text x="1570" y="152" class="ax" text-anchor="middle">Website</text></g>
<path class="gr" d="M0 250H1680" />
<g data-at="cyb"><text x="0" y="366" font-weight="500">Grizzly</text><text x="0" y="414" class="ax">SOC for Cybersecurity</text></g>
<g data-at="g1"><icon name="tent" x="760" y="320" size="76" class="green" /><text x="760" y="452" text-anchor="middle">Design</text></g>
<g data-at="g1+0.25"><icon name="shopping-cart" x="1030" y="320" size="76" class="green" /><text x="1030" y="452" text-anchor="middle">Orders</text></g>
<g data-at="g1+0.5"><icon name="users" x="1300" y="320" size="76" class="green" /><text x="1300" y="452" text-anchor="middle">Hiring</text></g>
<g data-at="g1+0.75"><icon name="globe" x="1570" y="320" size="76" class="green" /><text x="1570" y="452" text-anchor="middle">Website</text></g>
```

And the last message was from Grizzly. It makes outdoor gear, and its investors want to know how it handles cyber risk. [b1] Now, all of Bear's reports are about one system, the one that it runs for its clients. [b2] They don't cover everything else that Bear does. But Grizzly doesn't run a system for anybody. So what would a {SOC 2|sock two} even be about? [cyb] There's a fourth report for this, called {SOC|sock} for Cybersecurity. [g1] It looks at how a whole company manages cyber risk, and any kind of company can have one. It's for general use, so Grizzly can show it to investors, lenders, or anybody else.

## A new system has no history (type)

```screen
# You can't test six months that haven't happened
timeline 0..10 pad=170
- @t0 0 September 1 ;; New system starts
- @t1 3 November 30 ;; Type 1
- @t2 10 June 30 ;; Type 2
- @t2a span green 4..10 Six months, tested
buckets h=180
- @t1 ![cloud-shared-layers] Type 1 covers one day ;; @t1b The description, and the design
- @t2 ![dark-office] Type 2 covers a period ;; @t2b Those two, and whether it worked
--- @say
# Bear says it first, and then you give an opinion on it
[left 50]
doc Bear's assertion ;; SOC 1, Type 2
- The description ==@fp fairly presents== our system
- Our controls were suitably designed
- @opr They operated effectively
[right]
doc Bear's assertion ;; SOC 2, Type 2
- The description follows ==@dc the description criteria==
- Our controls were suitably designed
- @opr+0.3 They operated effectively
```

{SOC 1|sock one} and {SOC 2|sock two} reports also come in two types. Say that Kodiak processes insurance claims, [t0] and it started on a new system on September 1. Its clients want a report by the end of the year. Can you test whether the controls worked all year? There isn't any year yet. [t1] So the first report is a Type 1, as of November 30. [t1b] It covers the description, and how the controls are designed, on that day. [t2] Then comes a Type 2, [t2a] once there are six months to look at. [t2b] It covers those same two things, and whether the controls worked. That's what most readers are waiting for. [say] In both of them, management goes first. It signs that assertion, and your opinion covers the same points. [fp] For a {SOC 1|sock one}, the description fairly presents the system. [dc] For a {SOC 2|sock two}, it follows the description criteria. [opr] And a Type 2 adds a line, that the controls really worked. If management won't sign, you withdraw, where the law lets you.

## Start from the reader (tree)

```screen
# Start with who is asking
svg h=590
<g data-at="f1"><text x="200" y="40" text-anchor="middle">A service<tspan x="200" dy="46">for customers?</tspan></text></g>
<g data-at="f2"><text x="620" y="40" text-anchor="middle">Their financial<tspan x="620" dy="46">statements?</tspan></text></g>
<g data-at="f3"><text x="1040" y="40" text-anchor="middle">Can anybody<tspan x="1040" dy="46">read it?</tspan></text></g>
<g data-at="f4"><text x="1460" y="40" text-anchor="middle">They need<tspan x="1460" dy="46">the details</tspan></text></g>
<trail y="190" stops="f1 200, f2 620, f3 1040, f4 1460" />
<g data-at="f2"><text x="410" y="164" class="ax" text-anchor="middle">Yes</text></g><g data-at="f3"><text x="830" y="164" class="ax" text-anchor="middle">No</text></g><g data-at="f4"><text x="1250" y="164" class="ax" text-anchor="middle">No</text></g>
<g data-at="f1n" data-fx="fade"><path d="M200 216V322M190 310L200 322L210 310" fill="none" stroke="var(--text)" stroke-width="3" /><text x="224" y="282" class="ax">No</text></g>
<g data-at="f2y" data-fx="fade"><path d="M620 216V322M610 310L620 322L630 310" fill="none" stroke="var(--text)" stroke-width="3" /><text x="644" y="282" class="ax">Yes</text></g>
<g data-at="f3y" data-fx="fade"><path d="M1040 216V322M1030 310L1040 322L1050 310" fill="none" stroke="var(--text)" stroke-width="3" /><text x="1064" y="282" class="ax">Yes</text></g>
<g data-at="f4" data-fx="fade"><path d="M1460 216V322M1450 310L1460 322L1470 310" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="f1n+0.3"><icon name="trending-up" x="200" y="348" size="64" /><text x="200" y="468" text-anchor="middle" font-weight="500">SOC for<tspan x="200" dy="46">Cybersecurity</tspan></text><text x="200" y="564" class="ax" text-anchor="middle">Grizzly's investors</text></g>
<g data-at="f2y+0.3"><icon name="calculator" x="620" y="348" size="64" /><text x="620" y="468" text-anchor="middle" font-weight="500">SOC 1</text><text x="620" y="514" class="ax" text-anchor="middle">Grizzly's auditor</text></g>
<g data-at="f3y+0.3"><icon name="globe" x="1040" y="348" size="64" /><text x="1040" y="468" text-anchor="middle" font-weight="500">SOC 3</text><text x="1040" y="514" class="ax" text-anchor="middle">The website</text></g>
<g data-at="f4+0.3"><icon name="lock" x="1460" y="348" size="64" /><text x="1460" y="468" text-anchor="middle" font-weight="500">SOC 2</text><text x="1460" y="514" class="ax" text-anchor="middle">A company that<tspan x="1460" dy="46">might sign up</tspan></text></g>
```

So on Monday afternoon, you can answer all four of them. [f1] First, is it about a service that somebody runs for customers? [f1n] If it isn't, that's {SOC|sock} for Cybersecurity, and that's for Grizzly's investors. [f2] If it is, are we talking about those customers' financial statements? [f2y] That's a {SOC 1|sock one}, for Grizzly's auditor. [f3] If not, does anybody at all have to be able to read it? [f3y] That's a {SOC 3|sock three}, for the website. [f4] And if the readers need the details, and know enough to follow them, it's a {SOC 2|sock two}. That's for the company that might sign up.

## Three more on Tuesday (try)

```screen
# Which report does each one get?
[left 60]
list numbers
- @p1 A regulator of payroll companies ;; It asks how Bear keeps out strangers
- @p2 A fund that might buy Bear's shares ;; It asks the same thing
- @p3 The auditor of another client
[right]
countdown Which report for each one?
image report 1:1 w=280
--- @ans
# The question can be the same, and the report isn't
[left 68]
table Who is asking | What they get | Why
- @a1 The regulator | SOC 2 | It knows the business
- @a2 The fund | ==@a2+0.8 SOC 3== | It isn't a specified party
- @a3 The client's auditor | SOC 1 | It's about the client's numbers
[right]
image sql-table-join 1:1 w=340
```

And on Tuesday, there are three more. [p1] A regulator that oversees payroll companies asks how Bear keeps strangers out of its system. [p2] An investment fund that might buy Bear's shares asks the same thing. [p3] And the auditor of another client writes, about that client's payroll. [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] The regulator can have the {SOC 2|sock two}, because it knows this business well enough to understand it. [a2] The fund asked the same question, but it isn't one of the parties that report is meant for, so it gets the {SOC 3|sock three}. [a3] And the auditor gets the {SOC 1|sock one}. So the subject matters, and so does the reader.

## Your turn (question)

This one's from the book. It's about Polar, a company with accounting software in the cloud, and its sales team wants a report. Ask who's going to read it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two questions leave only one report
[left 40]
note @w1 About customers' financial statements? ;; No, about security and uptime
note @w2 Who will read it? ;; Anybody who opens the website
image exhibits 1:1 w=260
[right]
answers
- @x1 A SOC 1® Type 2 report ;; The wrong subject, and restricted
- @ok A SOC 3® report
- @x2 A SOC 2® Type 1 report ;; Restricted
- @x3 A SOC 2® Type 2 report ;; Still restricted, after all that testing
```

Go down the tree. Polar runs a service for customers. [w1] Is this about their financial statements? No. It's about security and availability, [x1] so it isn't a {SOC 1|sock one}. [w2] Who's going to read it? Anybody who opens the website. [x2] So it can't be a {SOC 2|sock two}, Type 1, because that's restricted. [x3] What about a Type 2? It has a lot more testing in it, and that's why people pick it. But testing doesn't change who's allowed to read it. [ok] It's the {SOC 3|sock three}. That's the one for the public.

## Where to go next (outro)

So before you pick a report, ask who's going to open it. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, we'll take three promises that Polar makes to its customers, and see which criteria each one brings into its {SOC 2|sock two}. [date] See you there.
