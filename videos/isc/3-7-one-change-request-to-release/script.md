---
number: 3.7
title: Follow one change // from request to release
subtitle: Five stops, the record at each one, and the one that's missing
bear: checklist
voice: Boyd
spoken: shine
strip: Ask | Approve | Test | Release | Watch
links: Change Management: the chapter, practice questions, and a simulation
---

## The policy in one hand (hook)

```screen
# Does a company __@real really do__ what its policy says?
[left 38]
image follow-one-case 1:1 w=500
[right]
big @one Take __@one+0.5 one change__
text @fol Follow it from __@fol+1 the day somebody asked__ // to __@fol+3 the day it went live__
big @wk That's __@wk+0.5* a walkthrough__
--- @bb
# Brown Bear Foods sells food to restaurants, online
[left 38]
image delivery-truck 1:1 w=480
[right]
text @was Delivery costs $15
big @new __@new+1 Free delivery__ on orders // of ((@new2=black $200 or more))
--- @you
# You're the auditor
cards h=250
- @h1 ![plan] __@h1+0.3 The policy__ ;; What's supposed to happen
- @h2 ![old-folder] __@h2+0.3 This one change__ ;; What did happen
```

How do you find out if a company [real] really does what its policy says? [one] You take one change to its system, [fol] and you follow it, from the day somebody asked for it to the day it went live. [wk] That's called a walkthrough. [bb] Brown Bear Foods sells food to restaurants, online. [was] Delivery costs $15. In March, the sales manager wanted one small change. [new] Free delivery, on every order [new2] of $200 or more. [you] You're the auditor. [h1] You've got the company's policy in one hand, [h2] and this one change in the other. [title] In this video, we'll stop at each step, and ask for the record that proves it happened. One of those records is going to be missing. Then we'll look at what a walkthrough can't tell you, and at a change that moves data, and not a program.

## Somebody asks (ask)

```screen
strip 1
# First, find out __@pol+1 what the policy says__
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @y1 Somebody asks, __@y1+0.6 in a ticket__
- @y2 Somebody else approves, __@y2+0.8 before the work__
- @y3 It's tested, and __@y3+1 the results are kept__
- @y4 __@y4+0.3 Another person__ puts it live
- @y5 Somebody __@y5+0.5 watches it__ for a week
--- @tkt
strip done 1 March 3
# Then open the ticket
doc Ticket 2207 ;; March 3
- @k1 Who asked | The sales manager
- @k2 Why | To get bigger orders
- @k3 It works if | __@k3a $200__ pays nothing, and // __@k3b $199.99__ pays $15
- @k4 To undo it | Put back last week's version
--- @crt
# Those are called __@crt+0.5* acceptance criteria__
[left 38]
image signing 1:1 w=480
[right]
big @bf Written down __@bf+0.5 before anybody builds it__
text @af Afterward? __@af+2=yellow You'd just describe what you got__
```

[pol] Before you look at the change, you read the policy. This one is short. [y1] Somebody asks for the change, in a ticket. [y2] Somebody else approves it, before the work starts. [y3] It gets tested, and the results are kept. [y4] Another person puts it live. [y5] And somebody watches it for a week. Those are our five stops. [tkt] So here's the first one, the ticket. It's number 2207, from March 3. [k1] The sales manager asked for it, [k2] to get bigger orders. [k3] And look at this part. It says how we'll know that it works. [k3a] An order of exactly $200 pays nothing for delivery. [k3b] An order of $199.99 still pays $15. [k4] And the ticket says how to undo the change, if it goes wrong. [crt] That part about how we'll know it works has a name. Those are the acceptance criteria. [bf] They're written down before anybody builds a thing. [af] If you write them afterward, you just describe what you got. So the first stop is fine.

## Somebody else says yes (approve)

```screen
strip 2
# Who said yes, __@when2 and when__?
timeline 0..12 pad=190
- @a1 0 March 3 ;; The sales manager asks
- @a2 4 March 5 ;; The sales director approves
- @a3 6.6 March 6 ;; The work starts
text @a4 A different person: __@a4+0.3 yes__
text @a5 Allowed to approve it: __@a5b yes__
text @a6 Before the work started: __@a6b* yes__
--- @em
strip done 2 March 5
# Is __@em+1=yellow "fine with me"__ enough?
[left 38]
image approval-seal 1:1 w=440
[right]
big @nm A name, a date, and the change it's for
text @em2 Kept __@em2+0.5 in the ticket__, where anybody can find it
```

The second stop is the approval, and there are three things to check. [when2] The sales manager [a1] asked on March 3. [a2] The sales director approved it on March 5. [a3] The work started on March 6. [a4] So is it a different person? Yes. [a5] Is that somebody who's allowed to approve it? You look in the policy, [a5b] and yes. [a6] And was it before the work started? [a6b] Yes. [em] What if somebody tells you that the director said "fine with me" in the hallway? You can't check that. [nm] You want a name, a date, and the change that it's for, [em2] kept in the ticket.

## Three tests, and a missing one (testing)

```screen
strip 3
# It's built, and tested, __@aw+0.5 away from the live system__
[left 38]
image software-code-sprint 1:1 w=500
[right]
big @vc Version control: __@vc2 three lines changed__
text @vc3 And __@vc3+1 nothing else__
text @msk The customers in it are __@msk+1 made up__
text @msk2 Never __@msk2+0.5=yellow copies of real people__
--- @tt
# What does the policy want, and __@sees what do you see__?
table The test | <The record
- @t1 The developer checks the new lines | <@t1b __@t1b+0.3 March 9__
- @t2 The testers check it with the rest | <@t2b __@t2b+0.3 March 11__
- @t3 The sales team tries $200 and $199.99 | <@t3b __@t3b+0.3 Signed March 12__
- @t4 The old tests are run again | <@t4b __@t4b+0.3=yellow Nothing__
--- @sav
strip done 3 One missing
# "We ran it. __@sav2=yellow We just didn't save it__"
[left 38]
image lost-records 1:1 w=480
[right]
big @may Maybe they did
text @cant But __@cant2=yellow you can't check it__
--- @dev
# So you write down __@dev2* a deviation__
table The old tests | <What it says
- @v1 The policy | <Run them, and keep the results
- @v2 The ticket | <__@v2+1=yellow Nothing__
text @wrk The change may work fine. __@wrk2=yellow It's still a deviation__
text @once Next: did it happen __@once2 once, or all the time__?
```

The third stop is the longest. [aw] The change gets built and tested away from the live system. [vc] Version control shows you what was changed. [vc2] It's three lines, [vc3] and nothing else. That's what you want to see. [msk] And the customers in the test system are made up. [msk2] You don't copy real people's data into a place where every developer can look. [tt] Now the tests. For each one that the policy asks for, [sees] you ask for the record. [t1] The developer checked the new lines. [t1b] That's there, from March 9. [t2] The testers checked that it works with the rest of the system. [t2b] March 11. [t3] The sales team tried an order of $200, and one of $199.99, [t3b] and the sales manager signed on March 12. It has to be them, and not IT, because they know what they asked for. [t4] And the policy says to run all of the old tests again, in case the change broke something else. [t4b] There's nothing there. You ask the team, and [sav] they say, "We ran it. [sav2] We just didn't save it." [may] And maybe that's true. [cant] But you have no record, so [cant2] you can't check it. [dev] So you write down [dev2] a deviation. That's any place where what happened isn't what the policy says. [v1] The policy says to run the old tests, and keep the results. [v2] The ticket says nothing. [wrk] The change may work fine. [wrk2] It's still a deviation. [once] And your next question is whether this happened [once2] once, or all the time.

## Going live, and watching (release)

```screen
strip 4
# March 14: __@lv it goes live__
[left 38]
image rocket-ship 1:1 w=480
[right]
big @o1 Who put it there?
text @o2 The system's log: __@o2b the release manager__
text @o3 __@o3+0.5 Not the developer__ who wrote it
text @o3b One person with both jobs __@o3b+1.5=yellow can change anything__
--- @o4
# And who __@o4+1 could have__ put it there?
[left 38]
image access-list-review 1:1 w=500
[right]
big @o5 The people who can change the live system
text @o5b Developers on the list: __@o5b+0.5* none__
--- @w0
strip done 4 March 14
strip done 5 March 21
# Did anybody __@w0+1 watch it__?
[left 38]
image dashboard-inspector 1:1 w=480
[right]
table The first day | Orders
- @w1 $200 or more | 96
- @w2 Charged for delivery | __@w2+0.5* 0__
text @w3 Watched for a week, and __@w3+1.5 closed on March 21__
```

The fourth stop is March 14, when [lv] it goes live. [o1] Who put it there? Don't ask. [o2] Look at the system's own log. It was [o2b] the release manager, [o3] and not the developer who wrote it. That matters. [o3b] A person who can write a change and also put it live can change anything, and nobody would see it. [o4] So you also ask who could have done it. [o5] You read the list of people who can change the live system, [o5b] and there are no developers on it. Good. [w0] And the last stop. Did anybody watch it afterward? [w1] On the first day, 96 orders were for $200 or more. [w2] None of them was charged for delivery. [w3] They watched it for a week, and then they closed the ticket, on March 21.

## What one change can't tell you (limits)

```screen
strip off
# Four good stops, and __@dv1=yellow one deviation__
[left 38]
image policy-and-practice-side-by-side 1:1 w=500
[right]
big @now These steps __@now2* are in place__
text @now3 The company does more than __@now3+1 write them down__
--- @lim
# What can't you say, __@lim2=yellow from one change__?
table You still don't know | <So you need
- @m1 If it worked __@m1+1 all year__ | <@m1b __@m1b+0.3* A sample__ from the whole year
- @m2 If a change __@m2+1 skipped the ticket__ | <@m2b __@m2b+0.5* The live system's log__
- @m3 If the old tests are __@m3+1.5 often missing__ | <@m3b __@m3b+0.5* More tickets__
text @pk You picked this one __@pk+1=yellow from the tickets__, so of course it has one
```

So, five stops. Four of them were good, and [dv1] one has a deviation. What can you say now? [now] You can say that these steps [now2] are in place. [now3] The company didn't just write them down. It uses them. [lim] But be careful about [lim2] what you can't say. [m1] You can't say that they worked all year. This was one change, in March. [m1b] For that, you need a sample from the whole year. [m2] You can't say that every change had a ticket. [pk] You picked this one from the tickets, so of course it has one. [m2b] To find a change that skipped the ticket, you start from the live system's log. [m3] And you can't say if the old tests are often missing. [m3b] For that, you open more tickets.

## When the yes comes late (late)

```screen
# Another ticket, and __@lt=yellow the dates don't work__
timeline 0..12 pad=190
- @l1 2 April 8 ;; It goes live
- @l2 8.5 April 13 ;; The director // approves it
- @l3 span gray 2..8.5 Live, and nobody said yes
text @l4 Signing later __@l4+2=yellow doesn't fix those five days__
text @l5 It says the director __@l5+1 knows about it now__
--- @emg
# Isn't that how __@emg+1 an emergency__ works?
[left 38]
image night-repair-crew 1:1 w=480
[right]
big @e1 Yes, if __@e1+0.5* the policy says so__
text @e2 For this one, nothing was broken
text @e3 So it's __@e3+0.5=yellow an exception__, and you write it down
```

So you open another ticket. [lt] Look at the dates on this one. [l1] It went live on April 8. [l2] The director approved it on April 13. [l3] So for five days, a change was running that nobody had said yes to. [l4] Signing it later doesn't fix those five days. [l5] It only tells you that the director knows about it now. [emg] You might say, "Isn't that how an emergency works?" [e1] It is, if the policy says so, and if it really was an emergency. [e2] But nothing was broken here. Somebody just forgot. [e3] So it's an exception, and you write it down.

## When the change is the data (convert)

```screen
# It isn't always __@mv0+1 a program__
cards h=250
- @x1 ![firewall] __@x1+0.3 A firewall rule__ ;; Who can get in
- @x2 ![calendar] __@x2+0.3 A setting__ ;; A limit, or a date
- @x3 ![database] __@x3+0.3 The data itself__ ;; Moved to a new system
--- @mv
# The same company __@mv+1 moves its bills__ to a new system
[left 38]
image moving 1:1 w=500
[right]
big @mv2 Now __@mv2+0.5 the data__ changes place
text @mv3 The record you ask for: __@mv3+1.5* three totals__
--- @tot
# 640 unpaid bills, before and after
table Added up | Old system | New system | <So
- @c1 How many | 640 | @c1b 640 | <@c1c None was lost
- @c2 Supplier numbers | 3,312,076 | @c2b 3,312,076 | <@c2c The suppliers look right
- @c3 Dollars | $918,400 | @c3b $919,300 | <@c3c __@c3c+0.5=yellow An amount changed__
text @hs Supplier numbers, added up: __@hs+1* a hash total__
--- @nine
# Off by ((@nine+0.8=black $900))
[left 38]
image calculator-tape 1:1 w=460
[right]
big @n9 $900 __@n9+0.5 divides by 9__
text @n10 Often, __@n10+0.3 two digits traded places__
text @n11 One bill was for $1,240
text @n12 Now it says __@n12+0.5=yellow $2,140__
--- @own
# Who says that __@own+1 the move is done__?
[left 38]
image second-partner-review 1:1 w=500
[right]
list numbers
- @s1 __@s1+0.3 Fix it__, and run the totals again
- @s2 __@s2+0.5* The owner of the numbers__ signs
- @s3 The old data stays, and __@s3+1 nobody can change it__
- @s4 Months later: __@s5* a post-implementation review__
```

[mv0] Both of those were changes to a program. But the same five stops work for [x1] a firewall rule, which decides who can get into the network, [x2] or for a setting. [x3] And sometimes, the change is the data. [mv] Say that Brown Bear Foods moves its unpaid bills to a new system. [mv2] The data goes from one place to another, [mv3] and the record that you ask for is three totals. [tot] [c1] The old system had 640 bills, [c1b] and the new one has 640, [c1c] so none was lost. [c2] Then you add up the supplier numbers. [hs] That sum means nothing by itself, and it's called a hash total. [c2b] It's the same on both sides, [c2c] so the suppliers look right. [c3] But the dollars went from $918,400 [c3b] to $919,300. [c3c] So an amount changed on the way. [nine] It's off by $900. And here's an old trick. [n9] $900 divides evenly by 9, [n10] and that often means that two digits traded places. [n11] So they look, and they find it. One bill was for $1,240, [n12] and now it says $2,140. [own] [s1] They fix it, and run the totals again. [s2] The person who owns the numbers signs, and not IT. [s3] The old data stays, and nobody can change it. [s4] And a few months later, somebody asks if the new system does what the company bought it to do. [s5] That's the post-implementation review.

## The record at every stop (recap)

```screen
# At every stop, __@rc ask for the record__
recap
- @r1 :message-square: Ask | A ticket, with __@r1+1.5* how we'll know it works__
- @r2 :user-check: Approve | Somebody else, __@r2+1.5* before the work__
- @r3 :flask-conical: Test | __@r3+1* Every test__ the policy asks for, with results
- @r4 :rocket: Release | __@r4+1* Not the developer__, by the system's own log
- @r5 :eye: Watch | __@r5+0.8* A week__, and then the ticket closes
text @rd No record? __@rd2=yellow It's a deviation__, even if the change works
```

So at every stop, [rc] ask for the record. [r1] The ticket, with how we'll know that it works. [r2] The approval, from somebody else, before the work starts. [r3] Every test that the policy asks for, with its results. [r4] The release, by somebody who isn't the developer, and you read that in the system's own log. [r5] And a week of watching, before the ticket closes. [rd] If there's no record, [rd2] it's a deviation, even if the change works fine.

## Where to go next (outro)

[links] So don't ask if they follow the policy. Pick one change, and go and see. [next] In the next video, somebody at the head office asks one big question, and the cash registers in 40 stores slow to a crawl. We'll see where a question like that belongs, and why the data there is laid out like a star.
