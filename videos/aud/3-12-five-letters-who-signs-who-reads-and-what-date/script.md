---
number: 3.12
title: Five letters: who signs, // who reads, and what date
subtitle: Engagement, confirmation, attorney, representation, and deficiency letters side by side
bear: flag
voice: Tegan
spoken: shine
links: Sample Audit Letters: the chapter, practice questions, and simulations
---

## Five letters in one audit (hook)

```screen
# One audit takes __@a1 five kinds of letters__
[left 40]
image five-audit-letters 1:1 w=520
[right]
list plain
- @a2 Some go to __@a2b the client__
- @a3 Some go to people // __@a3b that we have never met__
- @a4 One goes __@a4b* to us__
--- @qs
# For each one, we ask __@qs1 three questions__
cards h=250
- @b1 ![signs-report] __@b1+0.3 Who signs it?__ ;; Us, or __@b1b the client__
- @b2 ![old-folder] __@b2+0.3 Who reads it?__ ;; And who gets // __@b2b the answer__
- @b3 ![calendar] __@b3+0.3 What date?__ ;; Too early or too late // __@b3b=yellow can ruin it__
```

An audit doesn't run on reports alone. It runs on letters, and one audit takes [a1] five kinds of them. [a2] Some go to [a2b] the client. [a3] Some go to people [a3b] that you've never met, like a customer, or a lawyer. [a4] And one of them goes [a4b] to you, the auditor. They're easy to mix up. [qs] So for each one, we'll ask [qs1] the same three questions. [b1] Who signs it, us or [b1b] the client? [b2] Who reads it, and who gets [b2b] the answer? [b3] And what date goes on it? Too early or too late [b3b] can ruin it. [title] In this video, we'll put [line] all five on one line, and then open them one at a time. There's [engage] the one that starts the audit, [confirm] the one to a customer, [legal] the one to a lawyer, [promise] the one full of promises, and [control] the one about weak controls. Then we'll see them [side] side by side.

## All five on one line (line)

```screen
# Grizzly Bikes Co. __@c1 makes bicycles__
[left 38]
image bike-line 1:1 w=480
[right]
big @c2 It is __@c2b a private company__
list plain
- @c3 Its auditor is __@c3b Bear Partners LLP__, our firm
- @c4 We are auditing __@c4b Year 1__
--- @tl
# Five letters, __@tl1 from first to last__
timeline 0..10 pad=0
- year gray 0..2.6 Year 1
- year gray 2.6..10 Year 2
- @d1 1.1 w=300 September 15 ;; 1. __@d1+0.3 Engagement__ // letter
- @d2 3.5 w=300 January 9 ;; 2. __@d2+0.3 Confirmation__ // requests
- @d3 5.4 w=300 February 13 ;; 3. Letter to // __@d3+0.3 the lawyer__
- @d4 7.2 w=300 March 6 ;; 4. __@d4+0.3 Representation__ // letter
- @d5 9.1 w=300 March 20 ;; 5. __@d5+0.3 Internal control__ // letter
text @d6 Our report is __@d6b dated March 6__, and we release it __@d7* on March 13__
--- @wh
# Who do they come from?
buckets h=230
- @e1 ![audit] __@e1+0.3 From us: two__
  - @e2 The __@e2b first__ letter
  - @e3 The __@e3b last__ letter
- @e4 ![boss] __@e4+0.3 From the client: three__
  - @e5 The __@e5b middle three__
  - @e6 The customers and the lawyer // __@e6b* are theirs, not ours__
```

Our client is Grizzly Bikes. [c1] It makes bicycles, [c2] and it's [c2b] a private company. [c3] Its auditor is [c3b] Bear Partners, our firm, [c4] and we're auditing [c4b] Year 1. [tl] Here are the letters, [tl1] from first to last. [d1] In September, before the work starts, there's the engagement letter. [d2] In January, the confirmation requests. [d3] In February, a letter to the lawyer. [d4] On March 6, the representation letter. [d5] And on March 20, a letter about internal control. [d6] Keep two more dates in mind. Our report is [d6b] dated March 6, and we release it, which means that we let Grizzly use it, [d7] on March 13. [wh] So who do they come from? [e1] Two come from us. [e2] They're the [e2b] first [e3] and the [e3b] last. [e4] The other three come from the client, on its own paper. [e5] Those are the [e5b] middle three. Why the client? [e6] Because the customers and the lawyer [e6b] are theirs, not ours. They won't talk to us until Grizzly says that they can.

## Letter 1: before we start (engage)

```screen
# The __@f0 engagement letter__ sets the terms
doc Engagement letter ;; For the audit of Year 1
- @f1 From | __@f1b Bear Partners LLP__
- @f2 To | __@f2b Grizzly Bikes Co.__
- @f3 Signed by | Us, and then __@f3b* the client signs, too__
- @f4 Date | __@f4b* September 15__, Year 1
--- @ea
# Its date comes __@ea1 before the work__
[left 38]
image contract 1:1 w=460
[right]
list plain
- @g1 It says __@g1b who does what__
- @g2 It does not promise // __@g2b=yellow to find every mistake__
- @g3 Dated March 1? __@g3b=yellow* Far too late__
- @g4 For a public company, // it is __@g4b every year__
```

Letter 1 is the [f0] engagement letter. It sets the terms of the audit. [f1] It comes from [f1b] us, [f2] and it goes to [f2b] the client, to its management or its board. [f3] We sign it, and then [f3b] the client signs, too, to show that it agrees. [f4] And the date is [f4b] September 15. [ea] It comes [ea1] before the work, because you agree on a job before you do it. [g1] The letter says [g1b] who does what. [g2] And it's careful not to promise [g2b] to find every mistake, because no audit can. [g3] So what if the letter were dated March 1, a few days before the report? [g3b] That's far too late. [g4] And for a public company, you need a new one [g4b] every year, for the audit committee.

## Letter 2: to a customer (confirm)

```screen
# The __@h0 confirmation request__ asks a customer
svg h=520
<g data-at="h1"><picture name="boss" x="180" y="330" width="290" height="250" /><text x="180" y="385" text-anchor="middle" hl="h1+0.2">The client signs</text></g>
<g data-at="h2"><picture name="audit" x="790" y="330" width="290" height="250" /><text x="790" y="385" text-anchor="middle" hl="h2+0.2">We mail it</text></g>
<g data-at="h3"><picture name="bike-shop" x="1400" y="330" width="290" height="250" /><text x="1400" y="385" text-anchor="middle" hl="h3+0.2">A store reads it</text></g>
<arrow x="345" y="150" width="280" class="gray" data-at="h2" text="1. Signed" />
<arrow x="955" y="150" width="280" class="gray" data-at="h3" text="2. Mailed" />
<arrow x="790" y="440" width="610" class="green" way="back" data-at="h4" text="3. The answer" />
text @h5 We write on January 9, and ask about __@h5b December 31__
--- @rp
# "You owe us $36,400. __@rp1 Is that right?__"
table What the store says | What it means
- @i1 "We mailed you $5,000 // on December 30" | __@i1b It came in January.__ // No mistake
- @i2 "We sent back // two bikes in December" | __@i2b=yellow The client missed it.__ // The number is too high
- @i3 Nothing | __@i3b=yellow* It proves nothing.__ // We test it another way
--- @pn
# There are __@pn1 two ways to ask__
buckets h=230
- @pn2 ![mailbox] __@pn2+0.3 Positive__
  - @pn3 "Answer us __@pn3b* either way__"
- @pn4 ![unread] __@pn4+0.3 Negative__
  - @pn5 "Answer __@pn5b=yellow* only if it's wrong__"
  - @pn6 Silence could mean that // __@pn6b nobody opened it__
--- @cn
# We keep the letter __@cn1 in our own hands__
[left 38]
image postbox 1:1 w=460
[right]
list
- (v@k1) @k1 The client can __@k1b type it, and sign it__
- (x@k2) @k2 The client can't __@k2b=yellow mail it__
- (x@k3) @k3 The client can't __@k3b=yellow get the answer first__
```

Letter 2 is the [h0] confirmation request. It asks a customer whether it really owes the money. [h1] Somebody at Grizzly signs it, like the chief financial officer, because the customer knows Grizzly, and not us. [h2] But we're the ones who mail it. [h3] A bike store reads it. [h4] And the answer comes straight back to us. [h5] Ours go out on January 9, and they ask what the customer owed [h5b] on December 31. [rp] Say that it goes, "You owe us $36,400. [rp1] Is that right?" [i1] The store says, "We mailed you $5,000 on December 30." [i1b] Grizzly got it in January, so that's only timing. No mistake. [i2] Or the store says, "We sent back two bikes in December." If Grizzly never took them off the bill, [i2b] then Grizzly's number is too high. [i3] And what if nobody answers? [i3b] That proves nothing. So you test it another way, like looking for the money that came in later. [pn] You can ask in [pn1] two ways. [pn2] A positive request says, [pn3] "Answer us [pn3b] either way." That's the strong one. [pn4] A negative request says, [pn5] "Answer [pn5b] only if it's wrong." [pn6] It's weaker, because silence could just mean that [pn6b] nobody opened it. [cn] The big thing is that the letter stays [cn1] in our own hands. [k1] The client can [k1b] type it and sign it. [k2] But if the client [k2b] mails it, [k3] or [k3b] gets the answer first, somebody could change it.

## Letter 3: to the lawyer (legal)

```screen
# The __@l0 letter of inquiry__ goes to the lawyer
[left 38]
image lawyer 1:1 w=480
[right]
big @l1 Is anybody __@l1b suing the company__?
list plain
- @l2 __@l2b The client signs it__, and we mail it
- @l3 The lawyer __@l3b* answers to us__
- @l4 A lawyer keeps secrets, so the client // has to __@l4b give permission__
--- @cl
# The lawyer __@cl1 answers two things__
buckets h=230
- @m1 ![courthouse] __@m1+0.3 A real lawsuit__
  - @m2 Is the client's __@m2b list complete__?
  - @m3 Do you __@m3b see it the same way__?
- @m4 ![quarrel] __@m4+0.3 Nobody has sued yet__
  - @m5 "I tell my client when it // __@m5b* may have to report one__"
--- @ld
# The answer has to be __@ld1 fresh__
timeline 0..10 pad=0
- @n1 1.2 w=330 January 15 ;; __@n1b=yellow Too old__: ask // for an update
- @n2 6.2 w=330 February 20 ;; __@n2b* Close enough__
- @n3 8.6 w=330 March 6 ;; The date of // our report
--- @rf
# A short answer is fine. __@rf1=yellow No answer is not__
buckets h=230
- @rf2 ![lawyer-reply-scales] __@rf2+0.3 That's fine__
  - @rf3 Only the cases that // the lawyer __@rf3b worked on__
  - @rf4 Only the cases // __@rf4b that are big enough__
- @rf5 ![file-that-never-came] __@rf5+0.3 That's a problem__
  - @rf6 __@rf6b=yellow* No answer at all__
  - @rf7 It could __@rf7b change our opinion__
```

Letter 3 is the [l0] letter of inquiry to the client's lawyer. [l1] The question is simple. Is anybody [l1b] suing the company? [l2] It works like the last one. [l2b] Grizzly signs it, we mail it, [l3] and the lawyer answers [l3b] us. [l4] Why does Grizzly have to sign? A lawyer keeps a client's secrets, so the client has to [l4b] give permission to talk. [cl] The lawyer [cl1] answers two kinds of things. [m1] If there's a real lawsuit, [m2] is the client's [m2b] list complete, [m3] and do you [m3b] see it the same way? [m4] But sometimes, somebody could sue, and hasn't yet. That's called an unasserted claim. [m5] The lawyer won't tell you about one that the client left out. All you get is, "I tell my client when it [m5b] may have to report one." [ld] And the answer has to be [ld1] fresh. [n3] Our report is dated March 6. [n1] An answer as of January 15 is [n1b] too old, so you ask for an update. [n2] February 20 is [n2b] close enough. [rf] Lawyers often keep the answer short. [rf2] That's fine. [rf3] They may cover only the cases that they [rf3b] worked on, [rf4] or only the ones [rf4b] that are big enough to matter. [rf5] But [rf1] it's a problem [rf6] if the lawyer gives you [rf6b] no answer at all. [rf7] Then you're missing evidence, and that could [rf7b] change your opinion.

## Letter 4: the client's promises (promise)

```screen
# The __@o0 representation letter__ is addressed to us
doc Representation letter ;; To Bear Partners LLP
- @o1 From | __@o1b Grizzly Bikes Co.__
- @o2 Signed by | Its chief executive, and // its chief financial officer
- @o3 It says | "We gave you __@o3b everything__"
- @o4 Date | __@o4b* March 6__, the date of our report
- @o8 Not | __@o8b=yellow December 31__, and not March 13
--- @ty
# We type it, but __@ty1 the promises are theirs__
[left 38]
image typewriter 1:1 w=440
[right]
list plain
- @o5 They are responsible for __@o5b the statements__
- @o6 They told us about __@o6b any fraud__
- @o7 But a promise __@o7b=yellow* is not proof__. // We still test
--- @lt
# They sign late? __@lt1=yellow The report waits__
timeline 0..10 pad=0
- @p1 1.5 w=330 March 6 ;; The date that // we planned
- @p2 5.5 w=330 March 11 ;; They __@p2b sign__, and // the report is // __@p2c* dated March 11__
- @p3 8 w=330 March 13 ;; We release it
- @p4 span green 1.5..5.5 5 more days
text @p5 They never sign? __@p5b=yellow Then there is no opinion__
```

Letter 4 is the [o0] representation letter, and this one is addressed to us. [o1] It comes from [o1b] Grizzly. [o2] The chief executive and the chief financial officer sign it. [o3] It says, "We gave you [o3b] everything." [o4] And it's dated [o4b] March 6, the same date as our report. [o8] Not [o8b] December 31, and not March 13, when we release the report. [ty] The funny part is that we type it, but [ty1] the promises are theirs. [o5] They say that they're responsible for [o5b] the statements. [o6] They say that they told us about [o6b] any fraud. [o7] But a promise [o7b] is not proof, so you still test. [lt] Now, what if [p1] everything else is done on March 6, [p2] and they don't [p2b] sign until March 11? [lt1] The report waits. Its date [p2c] moves to March 11, too, because you need those promises before you can give an opinion. [p4] And you check for anything new in those 5 days. [p3] You can still release it on March 13. [p5] And what if they never sign? [p5b] Then there's no opinion. You write a disclaimer, which says so, or you leave the audit.

## Letter 5: about weak controls (control)

```screen
# The last letter is about __@q1 weak controls__
[left 38]
image open-gate 1:1 w=460
[right]
big @q2 One person __@q2b=yellow adds new suppliers__, // and also __@q2c=yellow pays them__
list plain
- @q3 That person could invent a supplier, // and __@q3b pay a company that isn't real__
--- @cd
# It goes from us to __@cd1 the people in charge__
doc Internal control letter ;; Grizzly Bikes Co.
- @r1 To | __@r1b Management, and the board__
- @r2 The problem | One person adds and pays suppliers
- @r3 What could happen | __@r3b* Payments to a fake supplier__
- @r4 In dollars | __@r4b Not required__
- @r5 Date | March 20
--- @dl
# It has __@dl1 a deadline__
timeline 0..70 pad=0
- @s1 0 w=300 March 13 ;; We release // the report
- @s2 7 ^ w=300 March 20 ;; __@s2b We send it__
- @s3 60 w=300 May 12 ;; The __@s3b=yellow last day__
- @s4 span green 0..60 60 days
text @s5 For a public company, it goes out __@s5b* before the report__
--- @nn
# What if we found __@nn1 nothing__?
[left 38]
image empty-page 1:1 w=440
[right]
list
- (v@u1) @u1 "We found no __@u1b material // weaknesses__" is allowed
- (x@u2) @u2 "We found no __@u2b=yellow significant // deficiencies__" is not
text @u3 A reader would think that we // __@u3b=yellow* checked everything__
```

Letter 5 is about [q1] weak controls. [q2] Say that one person at Grizzly [q2b] adds new suppliers, and also [q2c] pays them. [q3] That person could make up a supplier, and [q3b] pay a company that isn't real. So we have to tell somebody. [cd] The letter goes from us to [cd1] the people in charge. [r1] That's [r1b] management and the board. [r2] It describes the problem, [r3] and it explains what could happen. Here, it's [r3b] payments to a fake supplier. [r4] Do we have to say how many dollars? [r4b] No. And we send the letter even if nobody stole a thing. [r5] Ours is dated March 20. [dl] But there's [dl1] a deadline. [s1] It starts when we release the report, on March 13. [s4] We get 60 days, [s3] so the [s3b] last day is May 12. [s2] March 20 [s2b] is fine. [s5] For a public company, the letter goes out [s5b] before the report. [nn] And what if we found [nn1] nothing? [u1] We may write, "We found no [u1b] material weaknesses." Those are the worst ones. [u2] But we may not write, "We found no [u2b] significant deficiencies," the less serious kind. [u3] A reader would think that we [u3b] checked everything, and we didn't.

## Side by side (side)

```screen
# Who signs, who reads, and __@w0 what date__
table Letter | Signed by | Read by | Date
- @x1 1. Engagement | Us, and the client | The client | __@x1b* Before we start__
- @x2 2. Confirmation | __@x2a The client__ | A customer | __@x2b* During the work__
- @x3 3. Lawyer | __@x3a The client__ | The lawyer | __@x3b* Near the report date__
- @x4 4. Representation | __@x4a The client__ | __@x4c The auditor__ | __@x4b* On the report date__
- @x5 5. Control | Us | The client | __@x5b* By 60 days after__
--- @tw
# Two dates look right, and __@tw1=yellow are wrong__
[left 38]
image calendar 1:1 w=440
[right]
list
- (x@y1) @y1 Letter 4, dated __@y1b=yellow March 13__. // That is the day when we release the report
- (x@y2) @y2 Letter 5, dated __@y2b=yellow May 20__. // The last day was May 12
```

So here they are, [w0] side by side. [x1] The engagement letter. We sign, the client signs, and it comes [x1b] before the work. [x2] The confirmation. [x2a] The client signs it, a customer reads it, and it goes out [x2b] during the work. [x3] The letter to the lawyer. [x3a] The client signs again, and the answer is [x3b] near the report date. [x4] The representation letter. [x4a] The client signs, [x4c] we read it, and it's [x4b] on the report date. [x5] And the letter about controls. We sign, the client reads, and it's due [x5b] within 60 days after the release. [tw] Watch out for two dates that look right, and [tw1] are wrong. [y1] A representation letter dated [y1b] March 13. That's the day when we release the report, and not the date on it. [y2] And a control letter dated [y2b] May 20. For us, the last day was May 12.

## The five letters, in six lines (recap)

```screen
# Who, to whom, and when
recap
- @r6 :pen-line: We sign two | @r7 __@r7+0.3* The first, and the last__
- @r8 :building-2: The client signs three | @r9 __@r9+0.3* Customer, lawyer, promises__
- @ra :mail: We mail two of those | @rb And __@rb+0.3* we get the answers__
- @rc :gavel: The lawyer's answer | @rd __@rd+0.3* Close to__ the report date
- @re :calendar: The promises | @rj __@rj+0.3* The same day__ as the report
- @rg :clock: Weak controls | @rh __@rh+0.3* Within 60 days__ of the release
```

Here's the whole thing in six lines. [r6] We sign two of the letters, [r7] the first and the last. [r8] The client signs the other three, [r9] the ones to the customer and the lawyer, and the promises. [ra] We mail two of those, [rb] and we get the answers. [rc] The lawyer's answer is dated [rd] close to the report date. [re] The promises are dated [rj] the same day as the report. [rg] And the letter about weak controls goes out [rh] within 60 days after the release, or before the report for a public company.

## Where to go next (outro)

[links] So when you see one of these letters, look at the top of the page first, and then at the date. [next] In the next video, a second partner checks our work before the report goes out, and the rules for how a firm checks itself get an update. [date] We'll meet you there.
