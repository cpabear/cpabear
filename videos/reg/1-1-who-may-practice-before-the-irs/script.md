---
number: 1.1
title: Who may practice, // and who is a preparer
subtitle: One tax office, and two different questions
bear: coffee
question: MCQ-REG-00904
---

## Omar can't come (hook)

```screen
# Who can go to Appeals with Mia?
[left 42]
image hallway 4:3 ;; A preparer with a thick folder waits outside an office door, while a bear in a florist's apron goes in with her daughter
[right]
table | May go?
- @o Omar, who did her return | @o2! No
- @n Nora, who never saw it | @n2! Yes
- @r Ruth, her mother | @r2! Yes
```

[o] Omar prepared Mia's tax return, and he signed it. He knows every number on it. Then the IRS examines the return. Mia doesn't agree with what it found, so she's taking it to Appeals, and she'd like somebody to come with her. Should it be Omar? [o2] He can't go. [n] Nora sits at the next desk. She's a CPA, and she's never seen this return. [n2] She can go. [r] And Mia's mother sells flowers. [r2] She can go, too. [title] In this video, you'll find out who can speak for a taxpayer, and why that isn't the same as asking who prepared the return.

## Two questions about one office (two)

```screen
# There are two questions, and two sets of rules
buckets
- @p :message-circle: May you speak for the client? ;; That is called practice
  - @p2 Treasury Circular 230
- @q :pencil: Did you prepare the return? ;; Then you are a preparer
  - @q2 The Internal Revenue Code
text @same Somebody can be ==@one one and not the other==.
```

There are two questions here, and people mix them up. [p] The first one is, may you speak for the client? When you write to the IRS for somebody, or go to a meeting for them, that's called practice before the IRS. [p2] The rules for it are in Treasury {Circular 230|Circular two thirty}. [q] The second one is, did you prepare the return? If you did, and you got paid, you're probably a tax return preparer. [q2] That word comes from the tax law itself, and it decides who pays a penalty when a return is wrong. [same] And somebody can be [one] one of these, and not the other. So let's walk through Omar's office, and ask one question at a time.

## Three people in one office (office)

```screen
# May you speak for any client?
flow
- @c A CPA, attorney, or enrolled agent? | @cy Yes > @cy2 Nora: any client, any matter
- @a In the Annual Filing Season Program? | @ay Yes > @ay2 Omar: only the exam
- @j (end) Jess: only prepares returns
--- @far
# How far can each one go with Mia?
timeline 0..12 pad=60
- @e 0 Examination
- @ap 5 Appeals
- @co 9 Collection
- @nl span row=2 green 0..12 Nora: all the way
- @ol span row=1 gray 0..5 Omar: only this part
note @signed And only for a return that he prepared and signed ;; Last year's return came from somebody else, so he can't help with it
```

[c] Start with the ones who can do everything: a CPA, an attorney, or an enrolled agent, who usually got there by passing a test that the IRS gives. [cy] That's Nora. [cy2] She can represent any client, on any matter. [a] If you're none of those, there's the IRS's Annual Filing Season Program, with classes to take every year. [ay] Omar does it. [ay2] So he gets a little. [j] And Jess hasn't done the program. She can prepare returns all day, but she can't represent a client. [far] So how far does Omar get? [e] A case starts with the examination. [ap] If you don't agree, it can go to Appeals. [co] And at some point, the IRS wants its money. [nl] Nora can go with Mia the whole way. [ol] Omar can talk to the revenue agent who's doing the exam, or to customer service, and then he has to stop. [signed] And that's only because he prepared and signed the return. If the IRS asks about a year that somebody else prepared, he can't help at all.

## Why Ruth can go (family)

```screen
# You can speak for somebody you belong to
table The taxpayer | Who else may represent it
- @i A person, like Mia | @i2 Close family, or her own full-time employee
- @pa A partnership | @pa2 A general partner or full-time employee
- @co A corporation | @co2 An officer or full-time employee
list tight
- @ctl (x) Her company's controller, for Mia herself
- @hour (x) An outside bookkeeper, paid by the hour
```

So how does a florist get in? Because she isn't there as a professional. She's there as Mia's mother. [i] Anyone can represent themselves. And for a person like Mia, [i2] close family can do it, too: a spouse, a parent, a child, a brother or sister, a grandparent. So can somebody who works full-time for her. [pa] For a partnership, it's [pa2] a general partner, or a full-time employee. [co] For a corporation, it's [co2] an officer, or a full-time employee. And they don't have to stop after the exam. They can go to Appeals. But the relationship has to be the right one. Say that Mia owns a corporation. Its full-time controller can speak for the corporation. [ctl] He can't speak for Mia, because he doesn't work for her. [hour] And an outside bookkeeper, who comes in on Fridays and gets paid by the hour, isn't a full-time employee.

## Four hands on one return (return)

```screen
# Who prepared Leo's return?
table | What they did | So they are
- @b Ben, the intern | Typed in his W-2s | @b2! Not a preparer
- @j Jess | Prepared his Schedule C | @j2! A nonsigning preparer
- @n Nora | Reviewed all of it | @n2! The signing preparer
text @def Paid to prepare a return, or ==@def2 a substantial portion== of one
```

Now for the second question. It's March, and the office has a new client. Leo runs a bakery. Three people work on his return. [b] Ben's an intern, and he types in the W-2s. [j] Jess prepares the whole Schedule C for the bakery, and that takes her 12 hours. [n] And Nora reviews it for an hour, and takes responsibility for all of it. So who prepared this return? [def] A tax return preparer is somebody who's paid to prepare a return, or who hires people to do it. [def2] And a substantial portion of a return is enough. [b2] Typing isn't preparing, so Ben's out. [j2] Jess is in. The bakery's most of Leo's income. [n2] And so is Nora. But only one of them signs, and it isn't the one with the most hours. It's whoever has the main responsibility for the whole return. So Nora's the signing preparer, and Jess is a nonsigning preparer. The penalties can reach them both.

## Is one deduction enough? (advice)

```screen
# Advice on one item can make you a preparer
timeline 0..40 pad=70
- @small 15 ^ $15,000
- @big 30 ^ $30,000
- @ten 10 $10,000
- @twenty 20 $20,000 ;; 20% of Leo's AGI
- @no span gray 0..20 Not substantial
- @maybe span green 20..40 Look at how much tax it changes
table tight Priya's advice is not substantial if it is
- @t1 Less than $10,000
- @t2 Or less than $400,000, and less than 20% of gross income
```

What about somebody who only gives advice? Nora pays Priya, a specialist outside the office, to look at one deduction. Priya never touches the return. Is she a preparer? It depends on how big that one item is. [ten] [t1] If it's less than $10,000, it's never a substantial portion. [t2] If it's more than that, there's a second way out. It has to be less than $400,000, and also less than 20% of the gross income on the return. For a person, use adjusted gross income. [twenty] Leo's is $100,000, so his line is at $20,000. [small] Say the deduction is $15,000. That's 15%, [no] so it isn't substantial. [big] Make it $30,000, and that's 30%. [maybe] Now Priya's past the line, and you look at how much of Leo's tax depends on her advice. If it's a lot, she's a nonsigning preparer, and she never even met him.

## Four people who are never preparers (excluded)

```screen
# These four are not preparers
cards
- @f :gift: Free help ;; Nobody pays
- @t :keyboard: Typing ;; No judgment
- @w :briefcase: Your job ;; Your employer's return
- @x :scroll-text: Fiduciary ;; An executor, a trustee
```

And some people are out, no matter how much of the return they do. [f] If nobody pays you, you're not a preparer. [t] If you only type, like Ben, you're not a preparer, even if you're paid. [w] If you work for a company, and you prepare that company's own return, you're not a preparer, either. That's just your job. [x] And the same goes for a fiduciary, like an executor who does the return of an estate.

## The two answers can differ (both)

```screen
# One can practice, and the other can't
table | Speak for the client? | A preparer?
- @n Nora does her brother's return, for free | @n1! Yes | @n2! No
- @j Jess does Leo's Schedule C, for pay | @j1! No | @j2! Yes
text @ptin Every paid preparer needs a ==@ptin2 PTIN==.
```

Now put the two questions side by side. [n] On Sunday, Nora does her brother's return, and she doesn't charge him. May she speak for him? [n1] Yes. She's a CPA. Is she a preparer? [n2] Not for that return. She wasn't paid. [j] Then there's Jess, with Leo's Schedule C. May she speak for Leo? [j1] No. Is she a preparer? [j2] Yes. So don't let one answer give you the other one. [ptin] And everybody who prepares returns for pay needs a number from the IRS, [ptin2] called a {PTIN|P tin}.

## Before you answer (recap)

```screen
# Ask which of the two it is
recap
- @r1 CPA, attorney, enrolled agent | @r1b Any client, any matter
- @r2 Annual Filing Season Program | @r2b The exam, for a return they signed
- @r3 Family, officer, employee | @r3b May represent that taxpayer
- @r4 Paid for a substantial portion | @r4b A tax return preparer
- @r5 Free, typing, employer, fiduciary | @r5b Not a preparer
```

Here it is on one screen. [r1] A CPA, an attorney, or an enrolled agent [r1b] can represent any client, on any matter. [r2] Somebody in the Annual Filing Season Program [r2b] stops at the exam, and has to have prepared and signed the return. [r3] Family, officers, and full-time employees [r3b] can represent the taxpayer that they belong to. [r4] The other question is about pay. If you're paid to do a substantial portion of a return, [r4b] you're a preparer, and it doesn't matter who signs. [r5] Unless you're one of the four [r5b] who never are.

## One from the book (question)

Here's one from the practice set. Four people get paid, and each of them works on a big part of a return. Three of them are still not preparers. So look for what they're doing it as. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three of them have a way out
[left 46]
table | The way out
- @c Clerk | Only types
- @k Controller | It is her job
- @e Executor | A fiduciary
- (hl@b2) @b Banker | @b2 None
[right]
answers
- @ok A retired banker paid $400...
- @x1 A data-entry clerk paid hourly... ;; Being paid is not enough
- @x2 A salaried controller who... ;; Real work, for her employer
- @x3 An executor who prepares... ;; Real work, but as a fiduciary
```

Everybody in this one gets paid, so pay won't help you. [c] The clerk keys in forms. That's typing, so she's out. [k] The controller prepares a whole corporate return. But it's her own employer's, and that's her job. [e] The executor does it as a fiduciary, for the estate. [b] That leaves the banker. He's retired, nobody says that he's a CPA, and it's only for a friend. [b2] None of that matters. [ok] He was paid $400 to prepare a Schedule C, so he's a preparer, and he needs a {PTIN|P tin}. [x1] If you picked the clerk, remember that you need more than a paycheck. [x2] The controller and [x3] the executor both do real tax work. It's the job that they do it in that lets them out. And if the banker had done it for free, he'd be out, too.

## Where to go next (outro)

So ask who may speak, and then ask who prepared it. They're two different questions. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, Nora finds a mistake on a return that's already been filed, and she has to decide who to tell. [date] See you there.
