---
number: 3.3
title: Simulation: review a draft // engagement letter
subtitle: Ten passages, and a client with three requests
bear: checklist
strip: Our part | Management's part | The report | The fee
links: This simulation, more like it, and the chapter
---

## Would you sign this? (hook)

```screen
# The partner is about to sign this letter
doc Draft engagement letter ;; Pruett & Vance LLP, to Marlowe Cabinetry Inc.
- @abs ...to obtain ==@abs+0.6 absolute assurance== that the financial statements are free of misstatement...
- @unm ...our opinion will not be modified ==@unm+0.6 under any circumstances.==
- @one Our fee for the audit will be 1% of the credit line that the bank renews...
```

Marlowe Cabinetry makes kitchen cabinets, and it needs an audit for its bank. A staff accountant at your firm has drafted the engagement letter. [abs] It promises absolute assurance. [unm] It promises a clean opinion, no matter what. [one] And it says that you'll get paid when the bank renews the loan. The partner is about to sign it, and you're the last person who gets to read it. [title] In this simulation, we'll go through that letter one passage at a time, and decide what stays, what changes, and what has to go.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@mail) box 38,400,1912,156 ;; 1
- @mail (until@pass) box 2008,228,940,1084 ;; 2
- @pass (until@opt) box 192,916,1560,92 ;; 3
- @opt box 196,1006,1556,692 ;; 4
[right]
list numbers
- @exh Two exhibits ;; Notes, and an email
- @mail The email ;; Three requests
- @pass A passage ;; Click it
- @opt Its choices ;; Keep, delete, or replace
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are two exhibits: the partner's notes, and an email from Marlowe's chief financial officer. [mail] The email is open on the right. [pass] Under the exhibits is the draft letter, and ten passages in it are underlined. Click one, [opt] and its choices open. You can keep the original text, you can delete it, or you can replace it with something else. And you don't know how many of the ten are wrong.

## What each exhibit is worth (plan)

```screen
# Read the exhibits first, and ask what each one is worth
table Exhibit | What it gives you
- @p1 The partner's notes | Facts
- @p2 The CFO's email | Requests
- @p3 The draft letter | Claims to test
[left 50]
note @n1 In the notes ;; A nonissuer, and a fixed fee of $68,000
[right]
note @n2 In the email ;; Three things that somebody wants
```

Don't start with the letter. Start with the exhibits, and ask what each one is worth. [p1] The partner's notes are facts. [n1] Two of them will matter a lot. Marlowe is privately held, so it's a nonissuer. And on October 27, the partner and the CFO agreed on a fixed fee of $68,000. [p2] The email is different. [n2] The CFO is asking for three things, and nobody has said yes. [p3] Now look at the draft. The staff accountant took all three requests, and put them right in the letter. So that's where I'd expect trouble.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Decide on all ten passages before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and decide on all ten passages before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## The objective (objective)

```screen
strip 1
# 1. How sure will you be, and about what?
doc
- @d The objective of our audit is to obtain ~~@s1 absolute~~ assurance that the financial statements are ~~@s2 free of misstatement~~...
table tight
- (hl@ok) @a1 Reasonable assurance, about material misstatement | An audit
- @a2 Limited assurance | A review
- @a3 Every error and fraud | Nobody can do that
```

The first passage is the objective. [d] The draft has two things wrong with it. [s1] It says absolute assurance, and an audit never gives you that. [s2] And it says free of misstatement, when an audit is only about misstatements that are material. So look for the choice that fixes both. [a1] This one does. [ok] Reasonable assurance, about whether the statements as a whole are free from material misstatement, whether it's from fraud or error. [a2] The next one says limited assurance. That's a review, and Marlowe asked for an audit. [a3] And the last one says that you'll detect every error and fraud, and nobody can do that.

## Whose standards? (standards)

```screen
strip 1
# 2. Whose standards are these?
doc
- @d We will conduct our audit in accordance with the auditing standards of the ~~@s Public Company Accounting Oversight Board~~.
table tight
- (hl@ok) @t1 Audit of a nonissuer | GAAS, from the AICPA
- @t2 Audit of an issuer | PCAOB standards
- @t3 A review or a compilation | SSARS
```

Next, the standards. [d] The draft says that you'll follow the PCAOB's. The answer is one word in the notes. [s] Marlowe is a nonissuer. [t2] The PCAOB's standards are for public companies. [t1] For a private one, [ok] you follow generally accepted auditing standards, or GAAS. [t3] There's a choice that names SSARS, but those are for reviews and compilations. And another names Government Auditing Standards, but nothing in the notes calls for them.

## One that is right (limits)

```screen
strip 1
# 3. This one is right, so leave it alone
doc
- @d ...an unavoidable risk exists that some material misstatements may not be detected, even though the audit is properly planned and performed...
table tight The other choices | The word that gives it away
- @c1 We will examine ==@w1 every== transaction | <You test a sample
- @c2 ==@w2 Any== material fraud will be detected | <Fraud hides
```

Passage three says that you might miss something, [d] even if you do the audit properly. It looks like an excuse, and it's tempting to fix it. Don't. That's the inherent limitations, and the letter has to say it. Look at the other two choices. [c1] One says that you'll examine [w1] every transaction. You won't. [c2] The other says that [w2] any material fraud will be detected. It might not be, because somebody is hiding it. Words like "every" and "any" are a good reason to slow down. So you pick the original text. It's a real answer, and it'll be right more than once in this letter.

## What the controls are for (controls)

```screen
strip 1
# 4. Why does this audit look at controls?
doc
- @d ...we will test and ~~@s express an opinion on~~ the effectiveness of Marlowe's internal control...
table tight To look at internal control and... | 
- (hl@ok) @t1 Plan the right tests | <Yes, in every audit
- @t2 Give an opinion on it | <Not in this engagement
- @t3 Design and maintain it | <Management's job
strip done 1 @t3 Only the third stays
```

The fourth passage is about internal control. [d] The draft promises to test it, [s] and to give an opinion on it. Did Marlowe ask for that? No. It asked for an audit of its financial statements. [t1] In every audit, you study the controls that matter to the statements, [ok] so that you can plan the right tests. [t2] An opinion on whether the controls work is a different engagement. One of the choices goes too far the other way, and says that you won't look at the controls at all. [t3] And one says that you'll design them, which is management's job. So in our own part of the letter, only the third passage was right.

## Two letters that look alike (mgmt)

```screen
strip 2
# 5. One letter apart: GAAP and GAAS
doc
- @d Management is responsible for the preparation and fair presentation of the financial statements in accordance with ==@ok U.S. GAAP==...
[left 50]
note @p GAAP ;; Rules for the statements
[right]
note @s GAAS ;; Rules for the audit
```

Now management's part. [d] Passage five says that management is responsible for the statements, and for the internal control behind them. [ok] That's right, so it stays. But read the other choices anyway, because one of them is a nice trap. It says that management prepares the statements in accordance with GAAS. [p] GAAP, with a P, is a set of rules for the statements. [s] GAAS, with an S, is a set of rules for the audit. If you're reading fast, you won't see the difference.

## Who decides what you see? (access)

```screen
strip 2
# 6. Who decides what you get to see?
doc
- @d Management will give us access to the records ~~@s that management considers relevant~~.
list numbers
- @a1 All relevant information ;; That management knows of
- @a2 Anything else ;; That we ask for
- @a3 The people ;; Anyone we need to talk to
```

Passage six sounds fine until you get to the end. [d] Management will give you access to the records [s] that management considers relevant. So who's deciding what you see? The people that you're auditing. You need three things. [a1] All of the relevant information that management knows about. [a2] Anything more that you ask for. [a3] And unrestricted access to people at the company. The other choices let the CFO pick which employees you talk to, or let the board hold back what's confidential. Each of those would limit the scope of your audit.

## What they will tell you at the end (reps)

```screen
strip 2
# 7. Written representations stay in
doc
- @d At the conclusion of the audit, we will request certain written representations from management...
table tight The other choices | Why not
- @c1 Only if we propose adjustments | <Every audit needs them
- @c2 In place of our own tests | <They support other evidence
strip done 2 @c2 Only access changes
```

Passage seven says that you'll ask management for written representations when the audit ends. [d] That's right, too. [c1] You don't ask for them only when you've proposed an adjustment. You ask in every audit. [c2] And they never take the place of your own tests. Somebody telling you that a number is right isn't the same as finding out. So here, two passages stay, and only the one about access changes.

## The bank's letter (bank)

```screen
strip 3
# 8. The only passage to delete
doc
- @d ~~@del At the bank's request, we will also issue a letter to the bank~~ ~~@del+0.5 stating that our audit identified no significant deficiencies~~...
note @why An audit is not designed to find them all ;; So "we found none" would sound like a promise
```

Now the CFO's requests. The first one is for the bank. [d] It wants a letter from you saying that the audit found no significant deficiencies in internal control. Can you write that? No. [why] The audit isn't designed to find all of them. So if you write that you found none, the bank will think that the controls are fine, and you never checked that. One of the choices adds, "provided that none come to our attention." It sounds careful, but it's still a letter that says there weren't any. So don't try to fix this sentence. [del] Delete it.

## Before you have done the work (report)

```screen
strip 3
# 9. You cannot promise a clean opinion
doc
- @d ~~@s We will issue an unmodified opinion~~ on the financial statements, and our opinion will not be modified ~~@s2 under any circumstances~~.
table tight
- (hl@ok) @c1 We expect to report, but the report may differ | <The evidence decides
- @c2 Unmodified, unless management asks | <Not management's choice
- @c3 If not, a review report instead | <Hides the problem from the bank
strip done 3 @c3 One goes, one changes
```

The CFO's second request is an unmodified opinion, promised before you start. [d] The bank won't take anything else. [s] But you haven't tested anything yet. [s2] And under any circumstances? What if you find a big mistake, and Marlowe won't fix it? [c1] So the right choice says that you expect to issue a report, [ok] and that circumstances may arise in which it's different. [c2] Another choice lets management ask for a qualified opinion. The evidence decides that, not the client. [c3] And the last one says that if you can't give a clean opinion, you'll give a review report instead. We saw that in the last video. Doing less work to get away from a bad answer is never a good reason.

## What the fee depends on (fee)

```screen
strip 4
# 10. What does your fee depend on?
table tight Choice | It depends on
- @f1 1% of the credit line that the bank renews | <The bank
- @f2 1% of the credit line, up to $68,000 | <The bank
- @f3 $68,000, only if the opinion is unmodified | <Your own opinion
- (hl@ok) @f4 $68,000, billed in two parts | <Nothing but the work
stack max=68000 The fee that they agreed on: $68,000
- @b1 gray 27200 $27,200 ;; 40% when fieldwork begins
- @b2 gray 40800 $40,800 ;; 60% when the report is delivered
strip done 4 @b2 A fixed $68,000
```

And the third request is the fee. [f1] The draft says that you'll get 1% of the credit line, if the bank renews it. Now think about what that does to you. If the bank says no, you don't get paid. So you'd really want those statements to look good. That's a contingent fee, and an auditor can't take one from an audit client. [f2] Putting a cap on it doesn't help. It still depends on the bank. [f3] And this choice has the right number in it, but you only get paid if the opinion is clean. That's contingent, too. [f4] So it's the fixed fee from the notes, [ok] $68,000, [b1] with 40% when fieldwork begins, [b2] and 60% when the report is delivered. Delivered, whatever it says. That's the difference.

## The whole letter (score)

```screen
# Three stay, six change, and one goes
buckets
- @k Original text
  - @k1 3. The limitations
  - @k2 5. Management's part
  - @k3 7. Representations
- @c Replace
  - @c1 1. The objective
  - @c2 2. The standards
  - @c3 4. Internal control
  - @c4 6. Access
  - @c5 9. The report
  - @c6 10. The fee
- @x Delete
  - @x1 8. The bank's letter
```

So let's check it. [k] Three passages were right, and you leave them alone: [k1] the limitations, [k2] management's responsibilities, [k3] and the written representations. [c] Six had to change: [c1] the objective, [c2] the standards, [c3] internal control, [c4] access, [c5] the report, [c6] and the fee. [x] And only one gets deleted, [x1] the letter to the bank. If you changed one of the three good ones, ask yourself if there was really something wrong with it, or if you just thought that there should be.

## Four habits (recap)

```screen
# When you review a document
recap
- @r1 What do the notes say? | One word can settle a passage
- @r2 What did somebody only ask for? | A request is not a fact
- @r3 "Every," "any," "only" | Slow down
- @r4 Original text | It is a real answer
```

Here's what to take to any of these. [r1] Read the notes first, because one word in there, like "nonissuer," can settle a whole passage. [r2] When you see an email, ask if anybody agreed to it. [r3] Slow down when you see words like "every," "any," and "only." [r4] And don't be afraid to leave something alone.

## Where to go next (outro)

This letter is ready for the partner now. [links] The simulation is free on cpabear.com, along with more like it and the full chapter. [next] In the next video, the audit is under way, and we'll take a workpaper that nobody else could follow, and fix it. [date] See you there.
