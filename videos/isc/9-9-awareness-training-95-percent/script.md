---
number: 9.9
title: Is 95 percent of the staff trained?
subtitle: The report is right, and the answer is still no
bear: calculator
question: MCQ-ISC-00507
links: Security Testing: the chapter, its practice questions, and simulations
---

## Rosa isn't on the list (hook)

```screen
# 95% of Polar's people are trained
[left 50]
doc The training system ;; This year's security course
- @d1 Enrolled | 300
- @d2 Completed | 285
- (total) @d3 Completion rate | 95%
- @d4! Rosa Ramos | Not found
[right]
image @img fake-email 4:3 ;; A contractor with a visitor's badge types quickly at a borrowed desk, with a paper cup of coffee and somebody else's family pictures beside the screen
```

On Tuesday morning, Polar Inc. sent everybody a fake phishing email, to see who'd fall for it. [img] Rosa, who's helping with the new customer system, typed in her password in less than a minute. So you're the auditor, and you want to know what kind of training she had. You open the report from the training system. [d1] It has 300 people in it, [d2] and 285 of them finished the course. [d3] That's 95%, and it looks great. You type in her name. [d4] She isn't there. She didn't fail the course, and she isn't late. As far as this report knows, there's no Rosa. [title] In this video, we'll find out how many others it doesn't know about, and then ask if the training's doing any good.

## Ninety-five percent of what? (what)

```screen
# The report counts the people it knows about
stack max=330 The training system's own list
- @a1 green 285 285 ;; Finished
- @a2 gray 15 15 ;; Not yet
note @a3 The rule at Polar ;; Every employee, and every contractor, every year
```

The report isn't wrong. There are 300 people in that system. [a1] 285 finished, [a2] and 15 haven't yet. Divide, and you get 95%. But 95% of what? Of the people who were enrolled. And that isn't what you were asked. [a3] Polar's policy says that every employee, and every contractor, takes the course every year. So the number at the bottom has to be everybody that the policy covers, and the training system can't tell you that. It only knows the people somebody told it about.

## Start from the people (lists)

```screen
# Take a list from somebody else, and go name by name
svg h=660
<rect x="0" y="4" width="740" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="940" y="4" width="740" height="640" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="n2" data-fx="sweep" data-hide="1" x="30" y="170" width="680" height="54" fill="var(--tint)" /><rect data-at="n4" data-fx="sweep" data-hide="1" x="30" y="350" width="680" height="54" fill="var(--tint)" /><rect data-at="q1" data-fx="sweep" data-hide="1" x="30" y="490" width="680" height="54" fill="var(--tint)" /><rect data-at="q1+0.5" data-fx="sweep" data-hide="1" x="30" y="550" width="680" height="54" fill="var(--tint)" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="l1" data-fx="fade"><text x="44" y="70" font-weight="500">HR roster</text><text x="700" y="70" text-anchor="end" class="ax" style="font-size:38px">310 people</text></g>
<g data-at="l2" data-fx="fade"><text x="984" y="70" font-weight="500">Training system</text><text x="1640" y="70" text-anchor="end" class="ax" style="font-size:38px">300 enrolled</text></g>
<g data-at="p1" data-fx="fade"><text x="44" y="468" font-weight="500">Procurement's contractors</text><text x="700" y="468" text-anchor="end" class="ax" style="font-size:38px">20 people</text></g>
<g data-at="l1" data-fx="fade"><text x="44" y="150" style="font-size:40px">Adams</text><text x="700" y="150" text-anchor="end" class="ax" style="font-size:38px">accounting</text></g>
<g data-at="n1" data-fx="fade"><text x="984" y="150" style="font-size:40px">Adams</text><text x="1640" y="150" text-anchor="end" class="ax" style="font-size:38px">Done</text></g>
<g data-at="l1" data-fx="fade"><text x="44" y="210" style="font-size:40px">Baker</text><text x="700" y="210" text-anchor="end" class="ax" style="font-size:38px">hired in May</text></g>
<g data-at="l1" data-fx="fade"><text x="44" y="270" style="font-size:40px">Cole</text><text x="700" y="270" text-anchor="end" class="ax" style="font-size:38px">sales</text></g>
<g data-at="n3" data-fx="fade"><text x="984" y="270" style="font-size:40px">Cole</text><text x="1640" y="270" text-anchor="end" class="ax" style="font-size:38px">Done</text></g>
<g data-at="l1" data-fx="fade"><text x="44" y="330" style="font-size:40px">Diaz</text><text x="700" y="330" text-anchor="end" class="ax" style="font-size:38px">warehouse</text></g>
<g data-at="n3+0.5" data-fx="fade"><text x="984" y="330" style="font-size:40px">Diaz</text><text x="1640" y="330" text-anchor="end" class="ax" style="font-size:38px">Not finished</text></g>
<g data-at="l1" data-fx="fade"><text x="44" y="390" style="font-size:40px">Evans</text><text x="700" y="390" text-anchor="end" class="ax" style="font-size:38px">hired in June</text></g>
<g data-at="p1" data-fx="fade"><text x="44" y="530" style="font-size:40px">Ramos, Rosa</text><text x="700" y="530" text-anchor="end" class="ax" style="font-size:38px">contractor</text></g>
<g data-at="p1" data-fx="fade"><text x="44" y="590" style="font-size:40px">Shaw</text><text x="700" y="590" text-anchor="end" class="ax" style="font-size:38px">contractor</text></g>
</g>
<mask id="lists-run-1" maskUnits="userSpaceOnUse" x="742" y="117" width="196" height="40"><path data-at="n1" data-fx="draw" data-d="0.5" data-hide="1" d="M750.0 137.0L930.0 137.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-1)"><path d="M758.2 144.0L765.8 137.0L758.2 130.0M784.2 144.0L791.8 137.0L784.2 130.0M810.2 144.0L817.8 137.0L810.2 130.0M836.2 144.0L843.8 137.0L836.2 130.0M862.2 144.0L869.8 137.0L862.2 130.0M888.2 144.0L895.8 137.0L888.2 130.0M914.2 144.0L921.8 137.0L914.2 130.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="lists-run-2" maskUnits="userSpaceOnUse" x="742" y="237" width="196" height="40"><path data-at="n3" data-fx="draw" data-d="0.5" data-hide="1" d="M750.0 257.0L930.0 257.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-2)"><path d="M758.2 264.0L765.8 257.0L758.2 250.0M784.2 264.0L791.8 257.0L784.2 250.0M810.2 264.0L817.8 257.0L810.2 250.0M836.2 264.0L843.8 257.0L836.2 250.0M862.2 264.0L869.8 257.0L862.2 250.0M888.2 264.0L895.8 257.0L888.2 250.0M914.2 264.0L921.8 257.0L914.2 250.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="lists-run-3" maskUnits="userSpaceOnUse" x="742" y="297" width="196" height="40"><path data-at="n3+0.5" data-fx="draw" data-d="0.5" data-hide="1" d="M750.0 317.0L930.0 317.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-3)"><path d="M758.2 324.0L765.8 317.0L758.2 310.0M784.2 324.0L791.8 317.0L784.2 310.0M810.2 324.0L817.8 317.0L810.2 310.0M836.2 324.0L843.8 317.0L836.2 310.0M862.2 324.0L869.8 317.0L862.2 310.0M888.2 324.0L895.8 317.0L888.2 310.0M914.2 324.0L921.8 317.0L914.2 310.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="lists-run-4" maskUnits="userSpaceOnUse" x="742" y="177" width="144" height="40"><path data-at="n2" data-fx="draw" data-d="0.4" data-hide="1" d="M750.0 197.0L878.0 197.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-4)"><path d="M758.2 204.0L765.8 197.0L758.2 190.0M784.2 204.0L791.8 197.0L784.2 190.0M810.2 204.0L817.8 197.0L810.2 190.0M836.2 204.0L843.8 197.0L836.2 190.0M862.2 204.0L869.8 197.0L862.2 190.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><g data-at="n2" data-fx="fade" data-hide="1"><circle cx="908" cy="197" r="20" fill="var(--quiet)" /><path d="M900.4 189.4L915.6 204.6M915.6 189.4L900.4 204.6" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.0" stroke-linecap="round" /></g>
<mask id="lists-run-5" maskUnits="userSpaceOnUse" x="742" y="357" width="144" height="40"><path data-at="n4" data-fx="draw" data-d="0.4" data-hide="1" d="M750.0 377.0L878.0 377.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-5)"><path d="M758.2 384.0L765.8 377.0L758.2 370.0M784.2 384.0L791.8 377.0L784.2 370.0M810.2 384.0L817.8 377.0L810.2 370.0M836.2 384.0L843.8 377.0L836.2 370.0M862.2 384.0L869.8 377.0L862.2 370.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><g data-at="n4" data-fx="fade" data-hide="1"><circle cx="908" cy="377" r="20" fill="var(--quiet)" /><path d="M900.4 369.4L915.6 384.6M915.6 369.4L900.4 384.6" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.0" stroke-linecap="round" /></g>
<mask id="lists-run-6" maskUnits="userSpaceOnUse" x="742" y="497" width="144" height="40"><path data-at="q1" data-fx="draw" data-d="0.4" data-hide="1" d="M750.0 517.0L878.0 517.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-6)"><path d="M758.2 524.0L765.8 517.0L758.2 510.0M784.2 524.0L791.8 517.0L784.2 510.0M810.2 524.0L817.8 517.0L810.2 510.0M836.2 524.0L843.8 517.0L836.2 510.0M862.2 524.0L869.8 517.0L862.2 510.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><g data-at="q1" data-fx="fade" data-hide="1"><circle cx="908" cy="517" r="20" fill="var(--quiet)" /><path d="M900.4 509.4L915.6 524.6M915.6 509.4L900.4 524.6" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.0" stroke-linecap="round" /></g>
<mask id="lists-run-7" maskUnits="userSpaceOnUse" x="742" y="557" width="144" height="40"><path data-at="q1+0.5" data-fx="draw" data-d="0.4" data-hide="1" d="M750.0 577.0L878.0 577.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#lists-run-7)"><path d="M758.2 584.0L765.8 577.0L758.2 570.0M784.2 584.0L791.8 577.0L784.2 570.0M810.2 584.0L817.8 577.0L810.2 570.0M836.2 584.0L843.8 577.0L836.2 570.0M862.2 584.0L869.8 577.0L862.2 570.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><g data-at="q1+0.5" data-fx="fade" data-hide="1"><circle cx="908" cy="577" r="20" fill="var(--quiet)" /><path d="M900.4 569.4L915.6 584.6M915.6 569.4L900.4 584.6" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.0" stroke-linecap="round" /></g>
```

So get a list that the training system had nothing to do with. [l1] HR has one, because HR knows who gets paid. It has 310 active employees. Put it next to the training system, [l2] and go name by name. [n1] Adams is on both. [n2] Baker was hired in May, and nobody enrolled Baker. [n3] Cole, yes. Diaz is there, and just hasn't finished. [n4] And Evans started in June, and isn't there. When you get to the end, ten employees are missing. Is that everybody? [pause 1] HR doesn't pay the contractors. [p1] Procurement does, so ask them, too. They have 20. [q1] And not one of them is in the training system. There's Rosa. If you went the other way, and started with the training system, you'd match all 300 names, and never see any of this.

## The same 285 people (math)

```screen
# Same people trained, and a different percentage
svg h=560
<text x="0" y="36" data-at="m1" data-fx="fade">Of the people enrolled</text><bar x="0" y="62" width="1410" height="76" class="green" data-at="m1" data-fx="grow" /><bar x="1424" y="62" width="62" height="76" lines="5" class="gray" data-at="m1" data-fx="grow" /><g data-at="m1+0.6" data-fx="fade" data-hide="1"><text x="0" y="190" font-weight="500">95%</text><text x="110" y="190" class="ax">285 of 300</text></g><text x="1455" y="190" text-anchor="middle" font-weight="500" data-at="m1" data-fx="fade">15</text><text x="1455" y="242" text-anchor="middle" class="ax" data-at="m1" data-fx="fade">Late</text>
<text x="0" y="298" data-at="m2" data-fx="fade">Of the people the policy covers</text><bar x="0" y="324" width="1410" height="76" class="green" data-at="m2" data-fx="grow" /><bar x="1424" y="324" width="62" height="76" lines="5" class="gray" data-at="m2" data-fx="grow" /><g data-at="m2+0.6" data-fx="fade" data-hide="1"><text x="0" y="452" font-weight="500">86%</text><text x="110" y="452" class="ax">285 of 330</text></g><text x="1455" y="452" text-anchor="middle" font-weight="500" data-at="m2" data-fx="fade">15</text><bar x="1500" y="324" width="140" height="76" class="hatch" data-at="m3" data-fx="grow" /><g data-at="m3" data-fx="fade"><text x="1570" y="452" text-anchor="middle" font-weight="500">30</text><text x="1570" y="504" text-anchor="middle" class="ax">Never</text><text x="1570" y="552" text-anchor="middle" class="ax">enrolled</text></g><text x="1455" y="504" text-anchor="middle" class="ax" data-at="m2" data-fx="fade">Late</text>
note @m4 Still need the course ;; 45 people, and the report shows 15
```

Now do it again. [m1] It was 285 out of 300. [m2] The 285 don't change. Those people did finish. But the bottom number's 310 employees, and 20 contractors, so it's 330. That's about 86%. [m3] And here are the 30 that nobody could see. So how many people at Polar haven't had the training? It isn't 15. It's 15 who are late, and 30 who were never asked. [m4] That makes 45. One more thing to watch for. If somebody finished the course and then left the company, take them out. They don't count on top, or on the bottom.

## Walk one person through it (walk)

```screen
# Everybody gets email. Not everybody gets the course
svg h=530
<text x="430" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w1" data-fx="fade">Email account</text>
<text x="800" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w2" data-fx="fade">HR roster</text>
<text x="1170" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w3" data-fx="fade">Enrolled</text>
<text x="1540" y="40" text-anchor="middle" font-weight="500" style="font-size:38px" data-at="w4" data-fx="fade">In the report</text>
<text x="430" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w1" data-fx="fade">first day</text>
<text x="800" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w2" data-fx="fade">hired by HR</text>
<text x="1170" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w3" data-fx="fade">every spring</text>
<text x="1540" y="88" text-anchor="middle" class="ax" style="font-size:36px" data-at="w4" data-fx="fade">95% done</text>
<text x="0" y="192" font-weight="500">Adams</text>
<text x="0" y="238" class="ax" style="font-size:36px">joined last year</text>
<circle data-at="w1" data-fx="pop" cx="430" cy="190" r="11" fill="var(--text)" />
<circle data-at="w2" data-fx="pop" cx="800" cy="190" r="11" fill="var(--text)" />
<mask id="walk-run-8" maskUnits="userSpaceOnUse" x="440" y="170" width="350" height="40"><path data-at="w2" data-fx="draw" data-d="0.6" data-hide="1" d="M448.0 190.0L782.0 190.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-8)"><path d="M456.2 197.0L463.8 190.0L456.2 183.0M480.0 197.0L487.6 190.0L480.0 183.0M503.9 197.0L511.5 190.0L503.9 183.0M527.7 197.0L535.3 190.0L527.7 183.0M551.6 197.0L559.2 190.0L551.6 183.0M575.4 197.0L583.0 190.0L575.4 183.0M599.3 197.0L606.9 190.0L599.3 183.0M623.1 197.0L630.7 190.0L623.1 183.0M647.0 197.0L654.6 190.0L647.0 183.0M670.8 197.0L678.4 190.0L670.8 183.0M694.7 197.0L702.3 190.0L694.7 183.0M718.5 197.0L726.1 190.0L718.5 183.0M742.4 197.0L750.0 190.0L742.4 183.0M766.2 197.0L773.8 190.0L766.2 183.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<circle data-at="w3" data-fx="pop" cx="1170" cy="190" r="11" fill="var(--text)" />
<mask id="walk-run-9" maskUnits="userSpaceOnUse" x="810" y="170" width="350" height="40"><path data-at="w3" data-fx="draw" data-d="0.6" data-hide="1" d="M818.0 190.0L1152.0 190.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-9)"><path d="M826.2 197.0L833.8 190.0L826.2 183.0M850.0 197.0L857.6 190.0L850.0 183.0M873.9 197.0L881.5 190.0L873.9 183.0M897.7 197.0L905.3 190.0L897.7 183.0M921.6 197.0L929.2 190.0L921.6 183.0M945.4 197.0L953.0 190.0L945.4 183.0M969.3 197.0L976.9 190.0L969.3 183.0M993.1 197.0L1000.7 190.0L993.1 183.0M1017.0 197.0L1024.6 190.0L1017.0 183.0M1040.8 197.0L1048.4 190.0L1040.8 183.0M1064.7 197.0L1072.3 190.0L1064.7 183.0M1088.5 197.0L1096.1 190.0L1088.5 183.0M1112.4 197.0L1120.0 190.0L1112.4 183.0M1136.2 197.0L1143.8 190.0L1136.2 183.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<circle data-at="w4" data-fx="pop" cx="1540" cy="190" r="11" fill="var(--text)" />
<mask id="walk-run-10" maskUnits="userSpaceOnUse" x="1180" y="170" width="350" height="40"><path data-at="w4" data-fx="draw" data-d="0.6" data-hide="1" d="M1188.0 190.0L1522.0 190.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-10)"><path d="M1196.2 197.0L1203.8 190.0L1196.2 183.0M1220.0 197.0L1227.6 190.0L1220.0 183.0M1243.9 197.0L1251.5 190.0L1243.9 183.0M1267.7 197.0L1275.3 190.0L1267.7 183.0M1291.6 197.0L1299.2 190.0L1291.6 183.0M1315.4 197.0L1323.0 190.0L1315.4 183.0M1339.3 197.0L1346.9 190.0L1339.3 183.0M1363.1 197.0L1370.7 190.0L1363.1 183.0M1387.0 197.0L1394.6 190.0L1387.0 183.0M1410.8 197.0L1418.4 190.0L1410.8 183.0M1434.7 197.0L1442.3 190.0L1434.7 183.0M1458.5 197.0L1466.1 190.0L1458.5 183.0M1482.4 197.0L1490.0 190.0L1482.4 183.0M1506.2 197.0L1513.8 190.0L1506.2 183.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<text x="0" y="332" font-weight="500">Baker</text>
<text x="0" y="378" class="ax" style="font-size:36px">hired in May</text>
<circle data-at="w1" data-fx="pop" cx="430" cy="330" r="11" fill="var(--text)" />
<circle data-at="w2" data-fx="pop" cx="800" cy="330" r="11" fill="var(--text)" />
<mask id="walk-run-11" maskUnits="userSpaceOnUse" x="440" y="310" width="350" height="40"><path data-at="w2" data-fx="draw" data-d="0.6" data-hide="1" d="M448.0 330.0L782.0 330.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-11)"><path d="M456.2 337.0L463.8 330.0L456.2 323.0M480.0 337.0L487.6 330.0L480.0 323.0M503.9 337.0L511.5 330.0L503.9 323.0M527.7 337.0L535.3 330.0L527.7 323.0M551.6 337.0L559.2 330.0L551.6 323.0M575.4 337.0L583.0 330.0L575.4 323.0M599.3 337.0L606.9 330.0L599.3 323.0M623.1 337.0L630.7 330.0L623.1 323.0M647.0 337.0L654.6 330.0L647.0 323.0M670.8 337.0L678.4 330.0L670.8 323.0M694.7 337.0L702.3 330.0L694.7 323.0M718.5 337.0L726.1 330.0L718.5 323.0M742.4 337.0L750.0 330.0L742.4 323.0M766.2 337.0L773.8 330.0L766.2 323.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<mask id="walk-run-12" maskUnits="userSpaceOnUse" x="810" y="310" width="320" height="40"><path data-at="b1" data-fx="draw" data-d="0.5" data-hide="1" d="M818.0 330.0L1122.0 330.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-12)"><path d="M826.2 337.0L833.8 330.0L826.2 323.0M851.7 337.0L859.3 330.0L851.7 323.0M877.1 337.0L884.7 330.0L877.1 323.0M902.6 337.0L910.2 330.0L902.6 323.0M928.0 337.0L935.6 330.0L928.0 323.0M953.5 337.0L961.1 330.0L953.5 323.0M978.9 337.0L986.5 330.0L978.9 323.0M1004.4 337.0L1012.0 330.0L1004.4 323.0M1029.8 337.0L1037.4 330.0L1029.8 323.0M1055.3 337.0L1062.9 330.0L1055.3 323.0M1080.7 337.0L1088.3 330.0L1080.7 323.0M1106.2 337.0L1113.8 330.0L1106.2 323.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<g data-at="b1" data-fx="fade" data-hide="1"><circle cx="1170" cy="330" r="22" fill="var(--quiet)" /><path d="M1161.6 321.6L1178.4 338.4M1178.4 321.6L1161.6 338.4" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
<text x="0" y="472" font-weight="500">Rosa</text>
<text x="0" y="518" class="ax" style="font-size:36px">contractor</text>
<circle data-at="w1" data-fx="pop" cx="430" cy="470" r="11" fill="var(--text)" />
<mask id="walk-run-13" maskUnits="userSpaceOnUse" x="440" y="450" width="320" height="40"><path data-at="r1" data-fx="draw" data-d="0.5" data-hide="1" d="M448.0 470.0L752.0 470.0" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#walk-run-13)"><path d="M456.2 477.0L463.8 470.0L456.2 463.0M481.7 477.0L489.3 470.0L481.7 463.0M507.1 477.0L514.7 470.0L507.1 463.0M532.6 477.0L540.2 470.0L532.6 463.0M558.0 477.0L565.6 470.0L558.0 463.0M583.5 477.0L591.1 470.0L583.5 463.0M608.9 477.0L616.5 470.0L608.9 463.0M634.4 477.0L642.0 470.0L634.4 463.0M659.8 477.0L667.4 470.0L659.8 463.0M685.3 477.0L692.9 470.0L685.3 463.0M710.7 477.0L718.3 470.0L710.7 463.0M736.2 477.0L743.8 470.0L736.2 463.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g>
<g data-at="r1" data-fx="fade" data-hide="1"><circle cx="800" cy="470" r="22" fill="var(--quiet)" /><path d="M791.6 461.6L808.4 478.4M808.4 461.6L791.6 478.4" fill="none" aria-hidden="true" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" /></g>
```

How did 30 people fall through? You could guess, or you could do a walkthrough. Take one person, and follow them through the whole process. Read what's supposed to happen, watch it, and ask the people who do it. [w1] On your first day at Polar, you get an email account. That's true for everybody. [w2] HR puts you on the roster, because HR hired you. [w3] Once a year, in the spring, the training system copies the names from HR. [w4] And then you show up in the report. It works for Adams. [b1] It doesn't work for Baker, who came in May, after the names were copied. Baker would've waited until next spring. [r1] And Rosa never gets as far as HR, because procurement signed her contract. She'd wait forever. So nobody broke a rule here. The process was built with two holes in it. And every one of these people had email on the first day.

## Finishing isn't learning (trend)

```screen
# Did they act differently?
svg h=540
<path class="gr" d="M60 470.0H1180" />
<text x="120" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 1</text>
<text x="450" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 2</text>
<text x="780" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 3</text>
<text x="1110" y="526.0" text-anchor="middle" class="ax" style="font-size:38px">Quarter 4</text>
<path data-at="c1" data-fx="draw" data-d="1.4" d="M120 307L450 350L780 384L1110 401" fill="none" stroke="var(--text)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<path data-at="c2" data-fx="draw" data-d="1.4" d="M120 367L450 289L780 178L1110 74" fill="none" stroke="var(--green)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<text x="120" y="278.6" text-anchor="middle" style="font-size:40px" data-at="c1" data-fx="fade">19%</text>
<text x="120" y="420.8" text-anchor="middle" style="font-size:40px" data-at="c2" data-fx="fade">12%</text>
<g data-at="c1+1" data-fx="fade"><text x="1150" y="415.2" font-weight="500">8%</text><text x="1260" y="415.2">Clicked</text></g>
<g data-at="c2+1" data-fx="fade"><text x="1150" y="88.40000000000003" font-weight="500">46%</text><text x="1260" y="88.40000000000003">Reported it</text></g>
--- @split
# An average can hide one group
table The last fake email | <People | <Clicked | <Rate
- @s1 Employees | <310 | <16 | <5%
- @s2 (hl@s3) Contractors | <20 | <9 | <45%
```

Now suppose that everybody takes the course. Is everybody safer? You don't know yet. People can click through a course while they're eating lunch. That's why Polar sends the fake emails. Say that this is how the last year went. [c1] In the first quarter, 19% of people clicked on one. By the last quarter, it was 8. [c2] And look at the other line. That's how many people told {IT|I T} about it. It went from 12% to 46. The email's the same kind of trick, and people are doing something different. [split] But split it up, and look again. [s1] Of the 310 employees, 16 clicked. That's about 5%. [s2] Of the 20 contractors, nine did, [s3] and that's 45%. The people who never got the training are the ones who are still clicking. And look for anybody who clicks every single time. They need somebody to sit down with them, and not the same course again.

## Each test answers one question (recap)

```screen
# Know what you want to find out, and then pick the test
recap
- @r1 Is the course any good? | Read the training materials
- @r2 Did everybody take it? | Compare it with HR and procurement
- @r3 Where does it break? | Walk one person through
- @r4 Did it change what people do? | Follow the clicks and the reports
```

So you have four tests, and each one tells you something different. [r1] If you want to know whether the course is any good, read it. Is this year's kind of fake email in there? [r2] If you want to know who took it, compare it with a list from HR, and one from procurement. [r3] To see where the process breaks, walk one person through it. [r4] And to see if it changed what people do, follow the clicks and the reports over time.

## One from the book (question)

Here's one from the chapter. Illini Entertainment has a yearly course, and a fake phishing email every quarter. Four tests are on the list, and all of them are worth doing. Look for what management wants to know. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one shows what people do?
[left 32]
note @a1 The question ;; Is it changing how people respond?
note @a2 The evidence ;; What they did, quarter after quarter
[right]
answers
- @ok Analyzing the trend in simulation click rates and reporting rates
- @x1 Inspecting completion records for the most recent annual training cycle ;; Who took it
- @x2 Inspecting the training materials for coverage of current phishing tactics ;; What it says
- @x3 Reading the security awareness policy and the annual training schedule ;; What is planned
```

[a1] Management wants to know if people respond differently. [a2] So you need to see what they did, and see it more than once. [ok] That's the trend in the clicks and the reports. [x1] The completion records tell you who took the course. Somebody can finish it, and click the next day. [x2] The materials tell you what the course says. [x3] And the policy and the schedule tell you what was planned.

## Where to go next (outro)

So when somebody gives you a percentage, ask what's on the bottom, and who counted it. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] Now somebody has to tell Polar. In the next video, we'll write this up as one finding, in five parts, and decide how serious it is. [date] See you there.
