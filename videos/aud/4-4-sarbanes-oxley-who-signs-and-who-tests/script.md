---
number: 4.4
title: Sarbanes-Oxley: who signs, // who watches, who tests
subtitle: Six sections of one law, each pinned to a person
bear: high-five
links: Understanding the Entity and Its Environment: the chapter, practice questions, and a simulation
question: MCQ-AUD-00215
---

## Whose job was it? (hook)

```screen
# The numbers were wrong. Whose job was it?
[left 48]
image signing 4:3 ;; A chief executive at a long table, about to sign a report, while the head of finance holds out the pen and a director looks on
[right]
list plain
- @who1 :signature: Who signed the report?
- @who2 :binoculars: Who was watching them?
- @who3 :search-check: Who tested the controls?
```

Say that a public company's report was wrong. Revenue was too high, two years in a row, and now everybody has an excuse. [who1] The CEO signed the report, and says, I'm not an accountant. [who2] The directors were supposed to watch, and they say, nobody told us. [who3] And the auditor says, nobody asked us to test the controls. In 2002, Congress passed a law about excuses like those. [title] It's called the Sarbanes-Oxley Act. In this video, we'll take the six sections that you need, and pin each one to the person who has to do it.

## Who is who (who)

```screen
# Polar Inc., a public company
svg h=620
<path d="M840 130V168M420 212V168H1260V212M420 392V446M1260 392V446" stroke="var(--line)" stroke-width="4" fill="none" />
<g data-at="bd"><icon name="users" x="840" y="0" size="58" /><text x="840" y="104" text-anchor="middle" font-weight="500">Board of directors</text></g>
<g data-at="ac"><icon name="binoculars" x="420" y="226" size="58" /><text x="420" y="330" text-anchor="middle" font-weight="500">Audit committee</text><text class="ax" x="420" y="376" text-anchor="middle">Watches</text></g>
<g data-at="ceo"><icon name="briefcase" x="1260" y="226" size="58" /><text x="1260" y="330" text-anchor="middle" font-weight="500">CEO</text><text class="ax" x="1260" y="376" text-anchor="middle">Signs</text></g>
<g data-at="aud"><icon name="search-check" x="420" y="462" size="58" /><text x="420" y="566" text-anchor="middle" font-weight="500">Outside auditor</text><text class="ax" x="420" y="612" text-anchor="middle">Tests</text></g>
<g data-at="cfo"><icon name="coins" x="1260" y="462" size="58" /><text x="1260" y="566" text-anchor="middle" font-weight="500">CFO</text><text class="ax" x="1260" y="612" text-anchor="middle">Signs</text></g>
```

Here's Polar Inc. Its stock is registered with the SEC, so it's an issuer, and this law is for issuers. [bd] At the top, there's the board of directors. [ac] A few of those directors make up the audit committee, and their job is to watch. [ceo] On the other side is management. The CEO runs the company, [cfo] and the CFO is in charge of the numbers. They sign. [aud] And then there's us, the outside auditor. We test. Look at where we are on this chart. We aren't under the CFO. We're under the people who watch. That's the first thing that this law cares about.

## Who hires the auditor? (watch)

```screen
# Section 301: the audit committee picks the auditor
[left 50]
svg h=500
<path data-at="hire" d="M190 186V288" stroke="var(--green)" stroke-width="5" fill="none" /><path data-at="hire" d="M174 270L190 288L206 270" stroke="var(--green)" stroke-width="5" fill="none" stroke-linejoin="round" />
<g><icon name="binoculars" x="190" y="0" size="58" /><text x="190" y="104" text-anchor="middle" font-weight="500">Audit committee</text><text class="ax" x="190" y="150" text-anchor="middle">Independent directors</text></g>
<g><icon name="search-check" x="190" y="318" size="58" /><text x="190" y="422" text-anchor="middle" font-weight="500">Outside auditor</text><text class="ax" x="190" y="468" text-anchor="middle">Checks the numbers</text></g>
<g><icon name="coins" x="610" y="318" size="58" /><text x="610" y="422" text-anchor="middle" font-weight="500">CFO</text><text class="ax" x="610" y="468" text-anchor="middle">Prepares the numbers</text></g>
<g data-at="no" data-fx="fade"><path d="M560 347H396" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="no+0.4" data-fx="fade"><circle cx="360" cy="347" r="24" fill="var(--quiet)" /><path d="M351 338L369 356M369 338L351 356" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
[right]
list numbers
- @m2 It hires, pays, and oversees the auditor
- @m1 Every member is independent
- @m3 It hears complaints ;; Even confidential ones
```

Think about it. The CFO prepares the numbers, and we check them. If the CFO could hire us and set our fee, how hard would we push back? [no] So under Section 301, that isn't the CFO's call. [hire] It's the audit committee's. [m2] It appoints the auditor, sets the pay, and oversees the work. [m1] And everybody on that committee has to be independent. A director who also runs a division can't be on it. [m3] Then there's one more job. The committee has to have a way to hear complaints, including secret ones from employees. So if a clerk at Polar sees fake invoices, there's somewhere to go that isn't the clerk's boss.

## Who signs? (sign)

```screen
# Section 302: the CEO and the CFO both sign
[left 58]
doc Certification ;; For annual and quarterly reports
- @c1 I know of no material misstatement
- @c2 The statements present Polar fairly
- @c3 I am responsible for the controls
- @c4 I reported weak controls and fraud
[right]
note @kn "Based on my knowledge" ;; It is not a guarantee
note @tell Told to two groups ;; Auditor and audit committee
```

Now management. Under Section 302, the CEO and the CFO each sign a certification, and it goes with every annual and quarterly report. In plain words, it says this. [c1] As far as I know, there's no material misstatement in here. [c2] The statements present the company fairly. [c3] I'm responsible for the controls, over what we disclose and over our financial reporting. [c4] And if I found significant deficiencies in those controls, or any fraud, I told somebody. [tell] The auditor and the audit committee. Both of them sign it. So "I'm not an accountant" isn't an answer anymore. [kn] But notice that it says "based on my knowledge." It isn't a promise that every number is right.

## Who tests? (test)

```screen
# Section 404: once a year, somebody looks at the controls
timeline 0..13
- @q1 3 Quarter 1 ;; 302
- @q2 6 Quarter 2 ;; 302
- @q3 9 Quarter 3 ;; 302
- @q4 12 Year-end ;; 302 and 404
[left 50]
note @a4 404(a): management reports ;; Is our internal control effective?
[right]
note @b4 404(b): the auditor attests ;; Only at larger public companies
```

Signing is one thing. Has anybody looked? That's Section 404, and it has two halves. [a4] In the first one, management has to report on its own internal control over financial reporting, and say whether it's effective. [b4] In the second, the auditor gives an opinion on it, too. But that half is only for larger public companies. So at a small one, management still reports, and the auditor doesn't have to attest. The exam also likes to mix up the calendar. [q1] Section 302 comes with every report. The first quarter, [q2] the second, [q3] the third, [q4] and the year. Section 404 comes once, with the annual report. So if a question says "quarterly," think of the signatures.

## Do it, or explain (explain)

```screen
# Section 407 asks about the audit committee
flow
- @f1 Is there a financial expert on it? | @fy Yes > Say so
- @f2 (end) Say why not
note @coe Section 406 works the same way ;; Is there a code of ethics for the senior financial officers?
```

Two sections work in another way, and this is where people lose a point. Section 407 is about a financial expert on the audit committee. Does Polar have to have one? [pause 1.5] Not under this section. What it has to do is tell you. [f1] Is there at least one financial expert on the committee? [fy] If there is, say so. [f2] If there isn't, say why not. [coe] Section 406 does the same thing for a code of ethics. Is there one for the senior financial officers, and if not, why not? So if an answer choice says that Section 407 requires an expert, be careful. It requires an answer.

## Pin them (pins)

```screen
# Now pin each section to a person
svg h=620
<path d="M840 130V168M420 212V168H1260V212M420 392V446M1260 392V446" stroke="var(--line)" stroke-width="4" fill="none" />
<g><icon name="users" x="840" y="0" size="58" /><text x="840" y="104" text-anchor="middle" font-weight="500">Board of directors</text></g>
<g><icon name="binoculars" x="420" y="226" size="58" /><text x="420" y="330" text-anchor="middle" font-weight="500">Audit committee</text></g><text data-at="p1" x="420" y="376" text-anchor="middle">301 and 407</text>
<g><icon name="briefcase" x="1260" y="226" size="58" /><text x="1260" y="330" text-anchor="middle" font-weight="500">CEO</text></g><text data-at="p2" x="1260" y="376" text-anchor="middle">302, 402, and 404(a)</text>
<g><icon name="search-check" x="420" y="462" size="58" /><text x="420" y="566" text-anchor="middle" font-weight="500">Outside auditor</text></g><text data-at="p4" x="420" y="612" text-anchor="middle">404(b)</text>
<g><icon name="coins" x="1260" y="462" size="58" /><text x="1260" y="566" text-anchor="middle" font-weight="500">CFO</text></g><text data-at="p3" x="1260" y="612" text-anchor="middle">302, 402, 404(a), and 406</text>
```

So let's put the numbers on the chart. [p1] The audit committee gets 301, for its job, and 407, for its expert. [p2] The CEO gets 302, to sign, and 404(a), to report on the controls. There's one more up here, 402, and it's short. A public company generally can't make personal loans to its executives, or to its directors, either. [p3] The CFO gets all of that, and 406, too, for the code of ethics. [p4] And the auditor gets 404(b). When you audit a company like this one, that's part of getting to know it. You find out whether these people are doing their jobs, because if nobody is watching, the risk goes up everywhere.

## Four things at Polar (try)

```screen
# Which section is each one about?
[left 62]
table tight  | At Polar this year
- @t1 1 | <The CFO wants to choose next year's auditor
- @t2 2 | <The report for Quarter 2 is ready to file
- @t3 3 | <Nobody on the audit committee is an expert
- @t4 4 | <A clerk writes to the audit committee in secret
[right]
countdown Name the section
--- @done
# Find the person first, and then the section
table At Polar | Section | So
- @a1 The CFO wants to choose the auditor | @b1 301 | The committee chooses
- @a2 The Quarter 2 report is ready | @b2 302 | The CEO and the CFO sign
- @a3 No expert on the committee | @b3 407 | Polar says why not
- @a4 A clerk writes in secret | @b4 301 | The committee listens
```

You try it. Four things happened at Polar this year. [t1] The CFO wants to choose next year's auditor. [t2] The report for the second quarter is ready to file. [t3] Nobody on the audit committee is a financial expert. [t4] And a clerk writes to the audit committee in secret. Which section is each one about? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Choosing the auditor [b1] is 301. It's up to the audit committee, and not the CFO. [a2] A quarterly report [b2] means 302, so the CEO and the CFO both sign. And 404 doesn't come up until the end of the year. [a3] No expert on the committee [b3] is 407. Polar hasn't broken this section, as long as it says why. [a4] And the clerk's letter [b4] is 301 again. The committee has to have a way to hear it.

## Six sections (recap)

```screen
# Six sections, and what each one wants
recap
- @r1 301 | The audit committee picks the auditor
- @r2 302 | Two signatures on every report
- @r3 402 | No personal loans to executives
- @r4 404 | A yearly report on internal control
- @r5 406 and 407 | A code, an expert, or a reason why not
```

[r1] So 301 is the audit committee, and it picks the auditor. [r2] 302 is the two signatures, on every report. [r3] 402 is no personal loans. [r4] 404 is once a year, on internal control. Management reports, and at larger companies, the auditor attests. [r5] And 406 and 407 want an answer: a code of ethics, a financial expert, or a reason why there isn't one.

## A house (question)

Here's one from the book. The board of a public company did a favor for its CFO, and you have to say which section it breaks. There's a fact in there about the interest rate. Ask yourself if it matters. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A loan to an executive is out, at any rate
[left 47]
table Kodiak's facts | Matters?
- @a It is an issuer | Yes
- (hl@b2) @b A loan to the CFO | Yes
- @c A fair interest rate | No
- @d The board said yes | No
[right]
answers
- @x1 Section 302, on officers' certifications ;; What they sign
- @ok Section 402, on loans to executives
- @x2 Section 404, on internal control reports ;; What they report
- @x3 Section 406, on codes of ethics ;; What they have to tell you
```

[a] Kodiak is an issuer, so this law applies. It isn't a lender, so the few exceptions don't help. [b] And it made a personal loan to its CFO. [b2] That's exactly what Section 402 generally prohibits. [ok] So what about the interest? [c] The rate is fair, and it doesn't help. The section isn't about a cheap loan. It's about any personal loan. [d] And the board can't approve its way around it. Now the others. [x1] 302 is what the officers sign, [x2] 404 is the report on internal control, [x3] and 406 asks whether there's a code of ethics. You could say that this loan looks bad under any code. But 406 only asks if there is one.

## Where to go next (outro)

So the next time somebody at a public company says "that wasn't my job," you'll know whose it was. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation about a company's directors, its bonuses, and its risks. [next] In the next video, we'll answer the question behind every audit: how big does a mistake have to be before it matters? [date] See you there.
