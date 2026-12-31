---
number: 1.4
title: The division that says no: // ROI, residual income, and EVA
subtitle: The project is good. The score is the problem.
bear: scale
question: MCQ-BAR-00015
---

## No, thank you (hook)

```screen
# Why would a good manager turn this down?
[left 50]
image pass-file 1:1 w=440
[right]
doc Proposal: a second bottling line ;; Bear Co., Honey division
- @cost Cost | $1,000,000
- @inc Operating income | $160,000
- @ret Return a year | 16%
- @req Bear requires | 12%
```

Somebody at Bear Co. has a good idea: a second bottling line for its Honey division. [cost] It costs $1 million, [inc] and it would earn $160,000 a year. [ret] That's 16%. [req] Bear only asks for 12%. So it clears the bar, and Bear would be better off with it. The manager of the division reads the proposal, checks the numbers, agrees with every one of them, and says no. And then the manager gets a bonus for saying it. [title] In this video, we'll find out why, and see two other ways to keep score that would have changed the answer.

## How the division is graded (roi)

```screen
# The division is graded on ROI
[left 68]
table tight The Honey division, last year
- @a1 Sales | $5,000,000
- @a2 Operating income | 500,000
- @a3 Average operating assets | 2,000,000
eq @m1 Margin 10% | @m2 × turnover 2.5 | @m3 **= ROI 25%**
note @why No interest, and no taxes ;; The manager runs the plant, not the financing
[right]
image city-bond 1:1 w=380
```

In FAR, you divided a company's income by its assets. In BAR, we do that for one division at a time, and it's called return on investment, or ROI. [a1] The Honey division had $5 million of sales, [a2] $500,000 of operating income, [a3] and $2 million of assets that it uses to run. [m1] Its margin is 10%. [m2] It sells two and a half times its assets every year. Multiply them, [m3] and ROI is 25%. [why] We use operating income, because the manager decides how to run the plant. Somebody else at Bear decides how much to borrow. And there are two ways to raise this number. Earn more on each jar, or sell as many jars with fewer assets.

## Why the answer is no (no)

```screen
# A good project can pull down a better average
svg h=530
<g data-at="d1" data-fx="fade"><rect x="240" y="55" width="800" height="375" fill="var(--track)" /><rect x="240" y="55" width="800" height="5" fill="var(--quiet)" /></g>
<g data-at="d1" data-fx="fade"><text x="240" y="482" text-anchor="start" font-weight="500">The Honey division</text><text x="240" y="526" text-anchor="start" class="ax">$2,000,000 of assets</text></g>
<text data-at="d1" data-fx="fade" x="216" y="69" text-anchor="end" font-weight="500">25%</text>
<g data-at="p1" data-fx="fade"><rect x="1056" y="190" width="400" height="240" fill="var(--track)" /><rect x="1056" y="190" width="400" height="5" fill="var(--quiet)" /></g>
<g data-at="p1" data-fx="fade"><text x="1056" y="482" text-anchor="start" font-weight="500">The project</text><text x="1056" y="526" text-anchor="start" class="ax">$1,000,000 of assets</text></g>
<text data-at="p1" data-fx="fade" x="1480" y="204" font-weight="500">16%</text>
<g data-at="avg" data-fx="fade"><path d="M240 100H1456" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" /><text x="1480" y="104" font-weight="500">22% <tspan class="ax" font-weight="400">together</tspan></text></g>
<path d="M240 430H1500" stroke="var(--text)" stroke-width="3" />
note @fall ROI falls from 25% to 22% ;; So the bonus falls, too
```

Now let's draw it. [d1] This is the division. How wide it is shows its assets, $2 million. How tall it is shows its return, 25%. [p1] And this is the project. It's half as wide, and it's only 16% tall. That's a good return, but it's lower than what the division already earns. So put them together. That's $660,000 of income, on $3 million of assets. [avg] And that's 22%. [fall] ROI just went from 25% to 22%. If you're paid for a high ROI, this project costs you money. It's like a student with an A average who won't take a class where they'd get a B. The better the division is, the more good projects it turns down.

## Count dollars instead (ri)

```screen
# Residual income counts everything above 12%
svg h=530
<g data-at="sq" data-fx="fade"><rect x="240" y="55" width="800" height="375" fill="var(--track)" /><rect x="240" y="55" width="800" height="5" fill="var(--quiet)" /></g>
<g data-at="sq" data-fx="fade"><text x="240" y="482" text-anchor="start" font-weight="500">The Honey division</text><text x="240" y="526" text-anchor="start" class="ax">$2,000,000 of assets</text></g>
<text data-at="sq" data-fx="fade" x="216" y="69" text-anchor="end" font-weight="500">25%</text>
<g data-at="sq" data-fx="fade"><rect x="1056" y="190" width="400" height="240" fill="var(--track)" /><rect x="1056" y="190" width="400" height="5" fill="var(--quiet)" /></g>
<g data-at="sq" data-fx="fade"><text x="1056" y="482" text-anchor="start" font-weight="500">The project</text><text x="1056" y="526" text-anchor="start" class="ax">$1,000,000 of assets</text></g>
<text data-at="sq" data-fx="fade" x="1480" y="204" font-weight="500">16%</text>
<g data-at="g1" data-fx="fade"><rect x="240" y="55" width="800" height="195" fill="var(--tint)" /><rect x="240" y="55" width="800" height="5" fill="var(--green)" /></g>
<g data-at="g2" data-fx="fade"><rect x="1056" y="190" width="400" height="60" fill="var(--tint)" /><rect x="1056" y="190" width="400" height="5" fill="var(--green)" /></g>
<g data-at="req" data-fx="fade"><path d="M240 250H1456" stroke="var(--text)" stroke-width="4" stroke-dasharray="16 12" /><text x="216" y="264" text-anchor="end" font-weight="500">12%</text></g>
<path d="M240 430H1500" stroke="var(--text)" stroke-width="3" />
text @g2 Above the line: ==@g2+0.6 residual income==
--- @r0
# The project adds $40,000
table | Without it | With it | Change
- @r1 Operating income | $500,000 | $660,000 | $160,000
- @r2 12% of the assets | (240,000) | (360,000) | (120,000)
- (total) @r3 Residual income | $260,000 | @r3b $300,000 | @r3c $40,000
text @avg An average falls if you add something below it. ==@tot A total rises if you add anything above zero.==
```

So let's keep score another way. [sq] It's the same picture. [req] But this time, draw a line at the 12% that Bear requires. That's the least it wants for the use of its money. Everything under the line just pays for the assets. [g1] What counts is the part above it. [g2] And the project has some of that, too. That green area is called residual income, and it's in dollars. Let's work it out. [r0] [r1] Operating income goes from $500,000 to $660,000. [r2] Then charge for the assets, at 12%. That's $240,000 without the project, and 360 with it. [r3] So residual income goes from $260,000 [r3b] to $300,000. [r3c] It's up by $40,000. Now the manager says yes. [avg] When you add something below the average, the average falls. [tot] But when you add anything above zero to a total, the total goes up.

## Another division, another project (flip)

```screen
# Now try it with a weak division
[left 64]
table | Candle division
- @f1 It earns now | 8%
- @f2 The project would earn | 10%
- @f3 Bear requires | 12%
countdown Would ROI say yes? Should Bear?
[right]
image trend 1:1 w=380
--- @ans
# ROI says yes to a bad project
[left 64]
list
- (v@yes+0.4) @yes ROI goes up, because 10% beats 8%
- (x@nope+0.4) @nope Residual income goes down, because 10% does not cover 12%
text @cong A good score makes the manager and the company ==@cong2 want the same thing==.
[right]
image dashboard-inspector 1:1 w=400
```

Here's one for you. Bear also makes candles, and that division isn't doing well. [f1] It earns 8%. [f2] Somebody brings it a project that earns 10. [f3] And Bear still requires 12. If the manager is graded on ROI, would they take it? And does Bear want them to? [stop] Stop the video here, and work it out. [pause 8] [ans] [yes] The manager takes it. 10% is better than 8, so it pulls the average up. [nope] But it doesn't cover the 12% that the money costs, so residual income goes down, and Bear is worse off. So ROI can be wrong in both directions. Turning down good projects, and taking bad ones. [cong] What you want is a score where the manager and the company [cong2] want the same thing. The exam calls that goal congruence.

## The same idea, after tax (eva)

```screen
# EVA is residual income, after tax
table | Residual income | EVA
- @e1 The profit | Operating income | @e1b Operating income, after tax
- @e2 The rate | What the company requires | @e2b Cost of capital, or WACC
- @e3 The rate is on | Operating assets | @e3b Debt plus equity
--- @run
# The Honey division, with the project
[left 68]
bridge h=430 $
- @x1 (start) Operating income | 660,000
- @x2 Tax at 25% | -165,000
- @x3 9% of $3,000,000 | -270,000
- @x4 (total) green EVA | 225,000
text @noint Do not subtract interest: ==@noint2 the 9% already pays the lenders==
[right]
image bond 1:1 w=380
```

The third way to keep score is economic value added, or EVA. It's residual income, with the details changed. [e1] The profit [e1b] is after tax. That's called NOPAT, for net operating profit after taxes. [e2] The rate [e2b] is what the company's money really costs, on average, from lenders and owners together. That's the weighted average cost of capital, and we'll work one out in unit 5. [e3] And you charge it on [e3b] the debt and equity that pay for the business. [run] So say that Bear's tax rate is 25%, its cost of capital is 9%, and the division uses $3 million of it. [x1] Start with $660,000. [x2] Take off the tax. [x3] Take off 9% of $3 million. [x4] And EVA is $225,000. [noint] The trap is interest. It's tempting to subtract it. [noint2] But the 9% already pays the lenders, so you'd be charging for them twice.

## Three scores (recap)

```screen
# Three ways to grade a division
recap
- @s1 ROI | @s1b Income ÷ assets, or margin × turnover
- @s2 Residual income | @s2b Income minus a charge for the assets
- @s3 EVA | @s3b The same, but after tax, with WACC
- @s4 Take a project if | @s4b It earns more than the money costs
```

Here they are together. [s1] ROI is a percentage. [s1b] It's margin times turnover, and it's good for comparing a big division with a small one. [s2] Residual income is in dollars. [s2b] It's operating income, minus a charge for the assets. [s3] And EVA [s3b] is the same idea, after tax, at the cost of capital. [s4] The company should want any project [s4b] that earns more than its money costs. ROI is the only one of the three that can tell a manager not to take it.

## One from the book (question)

Now try one from the book. Kodiak's Western division gives you its margin, its turnover, and its assets, and the return that Kodiak requires. You're asked for residual income, in dollars. One number is only there to distract you. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Margin times turnover is the return
[left 52]
table tight
- @q1 ROI: 8% × 2.0 | @q1b 16%
- @q2 Required | @q2b (10%)
- (total) @q3 Above the line | @q3b 6%
eq @q4 6% | @q4+0.3 × $3,000,000 | @q5 **= $180,000**
[right]
answers
- @x1 ($60,000) ;; Used the margin as the return
- @ok $180,000
- @x2 $300,000 ;; The charge for the assets
- @x3 $480,000 ;; Income before the charge
```

There isn't any operating income given, so begin with the return. [q1] Margin times turnover is 8% times 2, [q1b] and that's 16%. [q2] Kodiak requires [q2b] 10. [q3] So the division earns [q3b] 6% more than it has to, [q4] on $3 million of assets, [q5] and that's $180,000. [ok] The sales growth doesn't matter. [x1] If you got a negative 60, you compared the 8% margin to the 10%. The margin is what it keeps from each sale, not what it earns on its assets. [x2] $300,000 is the charge that you were supposed to subtract. [x3] And $480,000 is the operating income, before you took the charge off.

## Where to go next (outro)

So when a smart person makes a strange decision, look at how they're graded. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that grades a company's divisions. [next] In the next video, we'll work a whole simulation. A company is about to break a promise to its bank, it has two ideas to fix that before the year ends, and only one of them works. [date] See you there.
