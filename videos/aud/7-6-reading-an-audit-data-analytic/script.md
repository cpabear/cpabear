---
number: 7.6
title: Reading // an audit data analytic
subtitle: Sixty sales on one chart, and four that do not belong
bear: idea
question: MCQ-AUD-00552
---

## Four dots (hook)

```screen
# Every dot is one of Polar's sales
svg h=660
<text x="0" y="30" class="ax">Amount recorded</text>
<path class="gr" d="M170 590H1050" />
<text x="140" y="603" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M170 423H1050" />
<text x="140" y="436" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M170 257H1050" />
<text x="140" y="270" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M170 90H1050" />
<text x="140" y="103" text-anchor="end" class="ax">$60,000</text>
<text x="212" y="650" text-anchor="middle" class="ax">0</text>
<text x="378" y="650" text-anchor="middle" class="ax">100</text>
<text x="544" y="650" text-anchor="middle" class="ax">200</text>
<text x="710" y="650" text-anchor="middle" class="ax">300</text>
<text x="876" y="650" text-anchor="middle" class="ax">400</text>
<text x="1042" y="650" text-anchor="middle" class="ax">500 units</text>
<g fill="var(--quiet)"><circle cx="645" cy="319" r="8" /><circle cx="924" cy="180" r="8" /><circle cx="657" cy="337" r="8" /><circle cx="423" cy="461" r="8" /><circle cx="783" cy="257" r="8" /><circle cx="936" cy="148" r="8" /><circle cx="381" cy="485" r="8" /><circle cx="338" cy="519" r="8" /><circle cx="800" cy="241" r="8" /><circle cx="297" cy="540" r="8" /><circle cx="816" cy="227" r="8" /><circle cx="791" cy="256" r="8" /><circle cx="273" cy="553" r="8" /><circle cx="702" cy="294" r="8" /><circle cx="265" cy="557" r="8" /><circle cx="825" cy="207" r="8" /><circle cx="607" cy="347" r="8" /><circle cx="730" cy="260" r="8" /><circle cx="863" cy="199" r="8" /><circle cx="478" cy="431" r="8" /><circle cx="506" cy="409" r="8" /><circle cx="287" cy="543" r="8" /><circle cx="353" cy="504" r="8" /><circle cx="981" cy="131" r="8" /><circle cx="305" cy="535" r="8" /><circle cx="617" cy="338" r="8" /><circle cx="323" cy="524" r="8" /><circle cx="834" cy="218" r="8" /><circle cx="491" cy="424" r="8" /><circle cx="675" cy="306" r="8" /><circle cx="693" cy="295" r="8" /><circle cx="373" cy="489" r="8" /><circle cx="441" cy="444" r="8" /><circle cx="944" cy="149" r="8" /><circle cx="765" cy="264" r="8" /><circle cx="752" cy="241" r="8" /><circle cx="637" cy="335" r="8" /><circle cx="541" cy="382" r="8" /><circle cx="967" cy="137" r="8" /><circle cx="574" cy="377" r="8" /><circle cx="589" cy="366" r="8" /><circle cx="454" cy="447" r="8" /><circle cx="956" cy="159" r="8" /><circle cx="396" cy="482" r="8" /><circle cx="889" cy="193" r="8" /><circle cx="844" cy="220" r="8" /><circle cx="464" cy="438" r="8" /><circle cx="410" cy="462" r="8" /><circle cx="898" cy="167" r="8" /><circle cx="712" cy="293" r="8" /><circle cx="566" cy="377" r="8" /><circle cx="526" cy="400" r="8" /><circle cx="551" cy="396" r="8" /><circle cx="1002" cy="93" r="8" /><circle cx="722" cy="270" r="8" /><circle cx="854" cy="188" r="8" /></g>
<circle cx="278" cy="190" r="9" fill="var(--text)" />
<g data-at="four" data-fx="fade" data-hide="1"><circle cx="278" cy="190" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="322" y="203" font-weight="500">1</text></g>
<circle cx="212" cy="440" r="9" fill="var(--text)" />
<g data-at="four" data-fx="fade" data-hide="1"><circle cx="212" cy="440" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="256" y="453" font-weight="500">2</text></g>
<circle cx="876" cy="390" r="9" fill="var(--text)" />
<g data-at="four" data-fx="fade" data-hide="1"><circle cx="876" cy="390" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="920" y="403" font-weight="500">3</text></g>
<circle cx="212" cy="290" r="9" fill="var(--text)" />
<g data-at="four" data-fx="fade" data-hide="1"><circle cx="212" cy="290" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="256" y="303" font-weight="500">4</text></g>
<g data-at="four" data-fx="fade"><text x="1150" y="330" font-weight="500">Four sales</text><text x="1150" y="376" class="ax">Away from all the others</text></g>
```

This is a whole year of sales at Polar Inc., and it's all on one chart. Every dot is one sale. There are 60 of them, and you didn't take a sample. You've got everything. Most of them fall along a line. [four] But four of them don't. So here's the question. Did you just find four mistakes? A lot of people would say yes, and they'd be wrong about two of them. [title] In this video, we'll read the chart, and then we'll find out what each one of those four dots really is.

## Why a line? (line)

```screen
# Know what you expect before you look
svg h=660
<text x="0" y="30" class="ax">Amount recorded</text>
<path class="gr" d="M170 590H1050" />
<text x="140" y="603" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M170 423H1050" />
<text x="140" y="436" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M170 257H1050" />
<text x="140" y="270" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M170 90H1050" />
<text x="140" y="103" text-anchor="end" class="ax">$60,000</text>
<text x="212" y="650" text-anchor="middle" class="ax">0</text>
<text x="378" y="650" text-anchor="middle" class="ax">100</text>
<text x="544" y="650" text-anchor="middle" class="ax">200</text>
<text x="710" y="650" text-anchor="middle" class="ax">300</text>
<text x="876" y="650" text-anchor="middle" class="ax">400</text>
<text x="1042" y="650" text-anchor="middle" class="ax">500 units</text>
<path data-at="ln" data-fx="draw" data-d="1" d="M212 590L1042 90" stroke="var(--green)" stroke-width="5" fill="none" pathLength="1000" style="stroke-dasharray:1000 1000" />
<g fill="var(--quiet)"><circle cx="645" cy="319" r="8" /><circle cx="924" cy="180" r="8" /><circle cx="657" cy="337" r="8" /><circle cx="423" cy="461" r="8" /><circle cx="783" cy="257" r="8" /><circle cx="936" cy="148" r="8" /><circle cx="381" cy="485" r="8" /><circle cx="338" cy="519" r="8" /><circle cx="800" cy="241" r="8" /><circle cx="297" cy="540" r="8" /><circle cx="816" cy="227" r="8" /><circle cx="791" cy="256" r="8" /><circle cx="273" cy="553" r="8" /><circle cx="702" cy="294" r="8" /><circle cx="265" cy="557" r="8" /><circle cx="825" cy="207" r="8" /><circle cx="607" cy="347" r="8" /><circle cx="730" cy="260" r="8" /><circle cx="863" cy="199" r="8" /><circle cx="478" cy="431" r="8" /><circle cx="506" cy="409" r="8" /><circle cx="287" cy="543" r="8" /><circle cx="353" cy="504" r="8" /><circle cx="981" cy="131" r="8" /><circle cx="305" cy="535" r="8" /><circle cx="617" cy="338" r="8" /><circle cx="323" cy="524" r="8" /><circle cx="834" cy="218" r="8" /><circle cx="491" cy="424" r="8" /><circle cx="675" cy="306" r="8" /><circle cx="693" cy="295" r="8" /><circle cx="373" cy="489" r="8" /><circle cx="441" cy="444" r="8" /><circle cx="944" cy="149" r="8" /><circle cx="765" cy="264" r="8" /><circle cx="752" cy="241" r="8" /><circle cx="637" cy="335" r="8" /><circle cx="541" cy="382" r="8" /><circle cx="967" cy="137" r="8" /><circle cx="574" cy="377" r="8" /><circle cx="589" cy="366" r="8" /><circle cx="454" cy="447" r="8" /><circle cx="956" cy="159" r="8" /><circle cx="396" cy="482" r="8" /><circle cx="889" cy="193" r="8" /><circle cx="844" cy="220" r="8" /><circle cx="464" cy="438" r="8" /><circle cx="410" cy="462" r="8" /><circle cx="898" cy="167" r="8" /><circle cx="712" cy="293" r="8" /><circle cx="566" cy="377" r="8" /><circle cx="526" cy="400" r="8" /><circle cx="551" cy="396" r="8" /><circle cx="1002" cy="93" r="8" /><circle cx="722" cy="270" r="8" /><circle cx="854" cy="188" r="8" /></g>
<circle cx="278" cy="190" r="9" fill="var(--text)" />
<circle cx="212" cy="440" r="9" fill="var(--text)" />
<circle cx="876" cy="390" r="9" fill="var(--text)" />
<circle cx="212" cy="290" r="9" fill="var(--text)" />
<g data-at="ex" data-fx="fade" data-hide="1"><circle cx="378" cy="490" r="9" fill="var(--text)" /><circle cx="378" cy="490" r="25" fill="none" stroke="var(--green)" stroke-width="5" /></g>
<g data-at="ex" data-fx="fade"><text x="1150" y="330" font-weight="500">100 units, $12,000</text><text x="1150" y="376" class="ax">$120 for each one</text></g>
```

Before you look at the odd ones, ask why the others line up. Polar sells one thing, a cooler, for $120. Along the bottom is how many were shipped, and that comes from the warehouse. Up the side is how much was recorded, and that comes from accounting. [ex] So if the warehouse shipped 100 of them, accounting should have about $12,000. [ln] Every sale should be close to this line, give or take a small discount or a delivery charge. That's your expectation. And it's a good test, because the two numbers come from two different places. If you don't know what you expect to see, a chart is only a picture.

## Pick the right chart (five)

```screen
# Each chart is good at one thing
svg h=440
<g data-at="bar" data-fx="fade">
<rect x="24" y="100" width="44" height="120" rx="3" fill="var(--quiet)" />
<rect x="86" y="40" width="44" height="180" rx="3" fill="var(--quiet)" />
<rect x="148" y="136" width="44" height="84" rx="3" fill="var(--quiet)" />
<rect x="210" y="70" width="44" height="150" rx="3" fill="var(--quiet)" />
<path d="M10 221.5H270" stroke="var(--text)" stroke-width="3" />
<text x="140" y="296" text-anchor="middle" font-weight="500">Bar chart</text>
<text x="140" y="348" text-anchor="middle" class="ax">Compare</text>
<text x="140" y="390" text-anchor="middle" class="ax">groups</text>
</g>
<g data-at="lin" data-fx="fade">
<path d="M370 170L418 140L466 152L514 96L562 108L610 44" fill="none" stroke="var(--quiet)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
<path d="M360 221.5H620" stroke="var(--text)" stroke-width="3" />
<text x="490" y="296" text-anchor="middle" font-weight="500">Line chart</text>
<text x="490" y="348" text-anchor="middle" class="ax">Follow it</text>
<text x="490" y="390" text-anchor="middle" class="ax">over time</text>
</g>
<g data-at="sca" data-fx="fade">
<circle cx="734" cy="192" r="8" fill="var(--quiet)" />
<circle cx="762" cy="166" r="8" fill="var(--quiet)" />
<circle cx="784" cy="172" r="8" fill="var(--quiet)" />
<circle cx="814" cy="138" r="8" fill="var(--quiet)" />
<circle cx="838" cy="146" r="8" fill="var(--quiet)" />
<circle cx="860" cy="112" r="8" fill="var(--quiet)" />
<circle cx="892" cy="98" r="8" fill="var(--quiet)" />
<circle cx="916" cy="84" r="8" fill="var(--quiet)" />
<circle cx="946" cy="52" r="8" fill="var(--quiet)" />
<circle cx="772" cy="66" r="9" fill="var(--text)" /><circle cx="772" cy="66" r="24" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M710 221.5H970" stroke="var(--text)" stroke-width="3" />
<text x="840" y="296" text-anchor="middle" font-weight="500">Scatter plot</text>
<text x="840" y="348" text-anchor="middle" class="ax">Find the one</text>
<text x="840" y="390" text-anchor="middle" class="ax">that is odd</text>
</g>
<g data-at="his" data-fx="fade">
<rect x="1068" y="192" width="32" height="28" rx="2" fill="var(--quiet)" />
<rect x="1103" y="142" width="32" height="78" rx="2" fill="var(--quiet)" />
<rect x="1138" y="70" width="32" height="150" rx="2" fill="var(--quiet)" />
<rect x="1173" y="36" width="32" height="184" rx="2" fill="var(--quiet)" />
<rect x="1208" y="92" width="32" height="128" rx="2" fill="var(--quiet)" />
<rect x="1243" y="158" width="32" height="62" rx="2" fill="var(--quiet)" />
<rect x="1278" y="198" width="32" height="22" rx="2" fill="var(--quiet)" />
<path d="M1060 221.5H1320" stroke="var(--text)" stroke-width="3" />
<text x="1190" y="296" text-anchor="middle" font-weight="500">Histogram</text>
<text x="1190" y="348" text-anchor="middle" class="ax">See how it</text>
<text x="1190" y="390" text-anchor="middle" class="ax">spreads out</text>
</g>
<g data-at="hea" data-fx="fade">
<rect x="1418" y="28" width="44" height="44" rx="4" fill="var(--text)" opacity="0.12" />
<rect x="1467" y="28" width="44" height="44" rx="4" fill="var(--text)" opacity="0.2" />
<rect x="1516" y="28" width="44" height="44" rx="4" fill="var(--text)" opacity="0.2" />
<rect x="1565" y="28" width="44" height="44" rx="4" fill="var(--text)" opacity="0.14" />
<rect x="1614" y="28" width="44" height="44" rx="4" fill="var(--text)" opacity="0.1" />
<rect x="1418" y="77" width="44" height="44" rx="4" fill="var(--text)" opacity="0.2" />
<rect x="1467" y="77" width="44" height="44" rx="4" fill="var(--text)" opacity="0.5" />
<rect x="1516" y="77" width="44" height="44" rx="4" fill="var(--text)" opacity="0.62" />
<rect x="1565" y="77" width="44" height="44" rx="4" fill="var(--text)" opacity="0.3" />
<rect x="1614" y="77" width="44" height="44" rx="4" fill="var(--text)" opacity="0.14" />
<rect x="1418" y="126" width="44" height="44" rx="4" fill="var(--text)" opacity="0.14" />
<rect x="1467" y="126" width="44" height="44" rx="4" fill="var(--text)" opacity="0.36" />
<rect x="1516" y="126" width="44" height="44" rx="4" fill="var(--text)" opacity="0.9" />
<rect x="1565" y="126" width="44" height="44" rx="4" fill="var(--text)" opacity="0.5" />
<rect x="1614" y="126" width="44" height="44" rx="4" fill="var(--text)" opacity="0.18" />
<rect x="1418" y="175" width="44" height="44" rx="4" fill="var(--text)" opacity="0.1" />
<rect x="1467" y="175" width="44" height="44" rx="4" fill="var(--text)" opacity="0.16" />
<rect x="1516" y="175" width="44" height="44" rx="4" fill="var(--text)" opacity="0.28" />
<rect x="1565" y="175" width="44" height="44" rx="4" fill="var(--text)" opacity="0.2" />
<rect x="1614" y="175" width="44" height="44" rx="4" fill="var(--text)" opacity="0.1" />
<text x="1540" y="296" text-anchor="middle" font-weight="500">Heat map</text>
<text x="1540" y="348" text-anchor="middle" class="ax">See where</text>
<text x="1540" y="390" text-anchor="middle" class="ax">it piles up</text>
</g>
```

Why this chart, and not another one? Because each one is good at something different. [bar] A bar chart compares groups, like sales by product. [lin] A line chart shows how something changes over time, like sales by month. [sca] A scatter plot puts two facts about each item together, and it's the best one for finding something that doesn't fit. [his] A histogram takes one number, like the size of a payment, and shows you how many are small, and how many are big. [hea] And a heat map shows you where things pile up, like which people post entries, and at what time of day. So start with your question, and then pick the chart.

## What happened to these four? (causes)

```screen
# Go and find out what happened to each one
svg h=660
<text x="0" y="30" class="ax">Amount recorded</text>
<path class="gr" d="M170 590H1050" />
<text x="140" y="603" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M170 423H1050" />
<text x="140" y="436" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M170 257H1050" />
<text x="140" y="270" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M170 90H1050" />
<text x="140" y="103" text-anchor="end" class="ax">$60,000</text>
<text x="212" y="650" text-anchor="middle" class="ax">0</text>
<text x="378" y="650" text-anchor="middle" class="ax">100</text>
<text x="544" y="650" text-anchor="middle" class="ax">200</text>
<text x="710" y="650" text-anchor="middle" class="ax">300</text>
<text x="876" y="650" text-anchor="middle" class="ax">400</text>
<text x="1042" y="650" text-anchor="middle" class="ax">500 units</text>
<g fill="var(--quiet)"><circle cx="645" cy="319" r="8" /><circle cx="924" cy="180" r="8" /><circle cx="657" cy="337" r="8" /><circle cx="423" cy="461" r="8" /><circle cx="783" cy="257" r="8" /><circle cx="936" cy="148" r="8" /><circle cx="381" cy="485" r="8" /><circle cx="338" cy="519" r="8" /><circle cx="800" cy="241" r="8" /><circle cx="297" cy="540" r="8" /><circle cx="816" cy="227" r="8" /><circle cx="791" cy="256" r="8" /><circle cx="273" cy="553" r="8" /><circle cx="702" cy="294" r="8" /><circle cx="265" cy="557" r="8" /><circle cx="825" cy="207" r="8" /><circle cx="607" cy="347" r="8" /><circle cx="730" cy="260" r="8" /><circle cx="863" cy="199" r="8" /><circle cx="478" cy="431" r="8" /><circle cx="506" cy="409" r="8" /><circle cx="287" cy="543" r="8" /><circle cx="353" cy="504" r="8" /><circle cx="981" cy="131" r="8" /><circle cx="305" cy="535" r="8" /><circle cx="617" cy="338" r="8" /><circle cx="323" cy="524" r="8" /><circle cx="834" cy="218" r="8" /><circle cx="491" cy="424" r="8" /><circle cx="675" cy="306" r="8" /><circle cx="693" cy="295" r="8" /><circle cx="373" cy="489" r="8" /><circle cx="441" cy="444" r="8" /><circle cx="944" cy="149" r="8" /><circle cx="765" cy="264" r="8" /><circle cx="752" cy="241" r="8" /><circle cx="637" cy="335" r="8" /><circle cx="541" cy="382" r="8" /><circle cx="967" cy="137" r="8" /><circle cx="574" cy="377" r="8" /><circle cx="589" cy="366" r="8" /><circle cx="454" cy="447" r="8" /><circle cx="956" cy="159" r="8" /><circle cx="396" cy="482" r="8" /><circle cx="889" cy="193" r="8" /><circle cx="844" cy="220" r="8" /><circle cx="464" cy="438" r="8" /><circle cx="410" cy="462" r="8" /><circle cx="898" cy="167" r="8" /><circle cx="712" cy="293" r="8" /><circle cx="566" cy="377" r="8" /><circle cx="526" cy="400" r="8" /><circle cx="551" cy="396" r="8" /><circle cx="1002" cy="93" r="8" /><circle cx="722" cy="270" r="8" /><circle cx="854" cy="188" r="8" /></g>
<circle cx="278" cy="190" r="9" fill="var(--text)" />
<g data-at="o1" data-fx="fade" data-hide="1"><circle cx="278" cy="190" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="322" y="203" font-weight="500">1</text></g>
<circle cx="212" cy="440" r="9" fill="var(--text)" />
<g data-at="o2" data-fx="fade" data-hide="1"><circle cx="212" cy="440" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="256" y="453" font-weight="500">2</text></g>
<circle cx="876" cy="390" r="9" fill="var(--text)" />
<g data-at="o3" data-fx="fade" data-hide="1"><circle cx="876" cy="390" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="920" y="403" font-weight="500">3</text></g>
<circle cx="212" cy="290" r="9" fill="var(--text)" />
<g data-at="o4" data-fx="fade" data-hide="1"><circle cx="212" cy="290" r="25" fill="none" stroke="var(--green)" stroke-width="5" /><text x="256" y="303" font-weight="500">4</text></g>
<g data-at="o1" data-fx="fade"><text x="1150" y="100" font-weight="500">1  Typed with an extra zero</text><text x="1150" y="146" class="ax">40 units, so $4,800</text></g>
<g data-at="o2" data-fx="fade"><text x="1150" y="235" font-weight="500">2  Shipped on January 3</text><text x="1150" y="281" class="ax">Recorded in December</text></g>
<g data-at="o3" data-fx="fade"><text x="1150" y="370" font-weight="500">3  A clearance price</text><text x="1150" y="416" class="ax">Approved, at $60 each</text></g>
<g data-at="o4" data-fx="fade"><text x="1150" y="505" font-weight="500">4  Units left blank</text><text x="1150" y="551" class="ax">300 units, in the warehouse</text></g>
--- @sort
# Two of them are mistakes in the books
buckets
- @mis Misstatement
  - @m1 1: An extra zero
  - @m2 2: Recorded too early
- @odd Unusual, but right
  - @m3 3: Clearance price
- @dat Data problem
  - @m4 4: A blank field
```

Now the four dots. The chart can't tell you what they are. It only tells you where to look, so you go and pull the papers. [o1] Number one is 40 units, for $48,000. At $120 each, that's $4,800. Somebody typed an extra zero. [o2] Number two is $18,000, and nothing was shipped. Well, it was shipped, but on January 3. [o3] Number three is 400 units for only $24,000. That's half price. But it was a clearance sale, and the sales director approved it in writing. [o4] And number four is $36,000 with no units, so it looks just like number two. But the warehouse did ship it, 300 units, in June. The field was left blank in your file. [sort] So when something stands out, it's one of three things. [mis] It's a misstatement, [m1] like the extra zero, [m2] or the sale that was recorded too early. [odd] It's unusual, but there's a good reason for it, [m3] like the clearance sale. [dat] Or there's something wrong with your data, [m4] like that blank. Look at two and four again. They looked the same on the chart, and they had nothing to do with each other.

## How bad is it? (weigh)

```screen
# Then ask how big it is, and whether there is more
table Dot | What went wrong | Assertion | Sales too high by
- @a1 1 | An extra zero | Accuracy | $43,200
- @a2 2 | Recorded too early | Cutoff | $18,000
- (total) @a3 Both | | | $61,200
note @tol Tolerable misstatement is $50,000 ;; So this is already too much
```

So two of them are real mistakes. How bad is it? [a1] The first one put sales $43,200 too high, and that's about accuracy. [a2] The second one is $18,000, and that's cutoff. It belongs in next year. [a3] Together, it's $61,200. [tol] Your tolerable misstatement for sales is $50,000, so you're already over it. But don't stop at the total. Ask if there could be more like these. An extra zero is probably one person on one bad day. But if one sale was recorded before it was shipped, there could be others, so you look at every sale from the end of December. And then you decide if you've got enough, or if you need to do more work.

## What if there were no odd dots? (zero)

```screen
# A clean chart is not proof
svg h=660
<text x="0" y="30" class="ax">Amount recorded</text>
<path class="gr" d="M170 590H1050" />
<text x="140" y="603" text-anchor="end" class="ax">$0</text>
<path class="gr" d="M170 423H1050" />
<text x="140" y="436" text-anchor="end" class="ax">$20,000</text>
<path class="gr" d="M170 257H1050" />
<text x="140" y="270" text-anchor="end" class="ax">$40,000</text>
<path class="gr" d="M170 90H1050" />
<text x="140" y="103" text-anchor="end" class="ax">$60,000</text>
<text x="212" y="650" text-anchor="middle" class="ax">0</text>
<text x="378" y="650" text-anchor="middle" class="ax">100</text>
<text x="544" y="650" text-anchor="middle" class="ax">200</text>
<text x="710" y="650" text-anchor="middle" class="ax">300</text>
<text x="876" y="650" text-anchor="middle" class="ax">400</text>
<text x="1042" y="650" text-anchor="middle" class="ax">500 units</text>
<g fill="var(--quiet)"><circle cx="645" cy="319" r="8" /><circle cx="924" cy="180" r="8" /><circle cx="657" cy="337" r="8" /><circle cx="423" cy="461" r="8" /><circle cx="783" cy="257" r="8" /><circle cx="936" cy="148" r="8" /><circle cx="381" cy="485" r="8" /><circle cx="338" cy="519" r="8" /><circle cx="800" cy="241" r="8" /><circle cx="297" cy="540" r="8" /><circle cx="816" cy="227" r="8" /><circle cx="791" cy="256" r="8" /><circle cx="273" cy="553" r="8" /><circle cx="702" cy="294" r="8" /><circle cx="265" cy="557" r="8" /><circle cx="825" cy="207" r="8" /><circle cx="607" cy="347" r="8" /><circle cx="730" cy="260" r="8" /><circle cx="863" cy="199" r="8" /><circle cx="478" cy="431" r="8" /><circle cx="506" cy="409" r="8" /><circle cx="287" cy="543" r="8" /><circle cx="353" cy="504" r="8" /><circle cx="981" cy="131" r="8" /><circle cx="305" cy="535" r="8" /><circle cx="617" cy="338" r="8" /><circle cx="323" cy="524" r="8" /><circle cx="834" cy="218" r="8" /><circle cx="491" cy="424" r="8" /><circle cx="675" cy="306" r="8" /><circle cx="693" cy="295" r="8" /><circle cx="373" cy="489" r="8" /><circle cx="441" cy="444" r="8" /><circle cx="944" cy="149" r="8" /><circle cx="765" cy="264" r="8" /><circle cx="752" cy="241" r="8" /><circle cx="637" cy="335" r="8" /><circle cx="541" cy="382" r="8" /><circle cx="967" cy="137" r="8" /><circle cx="574" cy="377" r="8" /><circle cx="589" cy="366" r="8" /><circle cx="454" cy="447" r="8" /><circle cx="956" cy="159" r="8" /><circle cx="396" cy="482" r="8" /><circle cx="889" cy="193" r="8" /><circle cx="844" cy="220" r="8" /><circle cx="464" cy="438" r="8" /><circle cx="410" cy="462" r="8" /><circle cx="898" cy="167" r="8" /><circle cx="712" cy="293" r="8" /><circle cx="566" cy="377" r="8" /><circle cx="526" cy="400" r="8" /><circle cx="551" cy="396" r="8" /><circle cx="1002" cy="93" r="8" /><circle cx="722" cy="270" r="8" /><circle cx="854" cy="188" r="8" /></g>
<g data-at="fk" data-fx="fade" data-hide="1"><circle cx="544" cy="390" r="9" fill="var(--text)" /><circle cx="544" cy="390" r="25" fill="none" stroke="var(--green)" stroke-width="5" /></g>
<g data-at="fk" data-fx="fade"><text x="1150" y="330" font-weight="500">A sale that never happened</text><text x="1150" y="376" class="ax">200 units, $24,000</text></g>
```

Now, what if all 60 dots were on the line? Would you be done? It's tempting to say yes. But say that somebody made up a sale. They wrote up 200 units, at the normal price, and they faked the shipping record to go with it. Where does that dot go? [fk] It goes right on the line, with all of the honest ones. This chart looks for amounts that don't fit what was shipped, and this one fits perfectly. So when a test finds nothing, ask if it could have found the thing that you're worried about. And ask if the data was any good. No exceptions doesn't mean no misstatements.

## Four kinds of questions (kinds)

```screen
# Which question does each one answer?
[left 62]
table tight  | At Polar, you
- @t1 1 | <Model next year's bad debts
- @t2 2 | <Add up December sales by customer
- @t3 3 | <Use risk scores to choose what to test
- @t4 4 | <Dig into why one customer doubled
[right]
countdown
--- @done
# The question gives you the name
table The question | The name | At Polar
- @r2 What happened? | @w2 Descriptive | December sales
- @r4 Why did it happen? | @w4 Diagnostic | One customer doubled
- @r1 What is likely to happen? | @w1 Predictive | Bad debts
- @r3 What should we do? | @w3 Prescriptive | What to test
```

One last thing, and the exam likes this one. Analytics come in four kinds, and each kind answers a question. What happened? Why did it happen? What's likely to happen? And what should we do about it? Here are four jobs. [t1] You build a model of next year's bad debts. [t2] You add up December's sales for each customer. [t3] You use risk scores to choose what to test. [t4] And you dig into why one customer doubled. Match each one to its question. [stop] Stop the video here, and work it out. [pause 8] [done] [r2] Adding up December sales tells you what happened, [w2] and that's descriptive. [r4] Asking why one customer doubled [w4] is diagnostic, the way a doctor finds out why you're sick. [r1] Looking ahead to next year's bad debts [w1] is predictive. [r3] And using scores to decide what to test [w3] is prescriptive, because it tells you what to do. Most of what auditors do today is one of the first two.

## Before you answer (recap)

```screen
# A chart shows you where, and you find out why
recap
- @r1 Before you look | Know what you expect
- @r2 Which chart? | The one that fits your question
- @r3 What is an odd dot? | A mistake, a good reason, or bad data
- @r4 How big, and are there more? | Add it up, and look for others
- @r5 No odd dots? | Ask if the test could have found any
```

So here's how to read one of these. [r1] Know what you expect before you look. [r2] Pick the chart that fits your question. [r3] When something stands out, find out why, because it isn't always a mistake. [r4] If it is, add it up, and ask if there are more. [r5] And if nothing stands out, ask if this test could have found it.

## One from the book (question)

Here's one from the chapter. The auditor wants to find invoices that took a long time to get paid, for how big they are. Four charts to pick from. Ask how many facts you need about each invoice. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Slow for its size takes two facts about each invoice
[left 40]
cap What the chart has to show
list ticks
- (v@k1) @k1 Every invoice
- (v@k2) @k2 How big it is
- (v@k3) @k3 How long it took
[right]
answers
- @ok A scatter plot of amount against days to pay
- @x1 A line chart of total collections by month ;; Only totals
- @x2 A bar chart of total receivables by customer ;; Only totals
- @x3 A histogram of days to payment for every invoice ;; Leaves out the size
```

[k1] You need to see every invoice, [k2] and how big it is, [k3] and how long it took. [ok] That's two facts for each one, so it's a scatter plot. An invoice that's slow for its size will sit away from the others, just like our four dots. [x3] The histogram is the close one. It does have every invoice, and it shows you which ones were slow. But it leaves out the size, so you can't tell if a slow one was unusual. [x1] [x2] And the other two only show you totals. Once you've added the invoices together, you can't see any one of them.

## Where to go next (outro)

So let the chart show you where to look, and let the papers tell you what happened. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll put this unit to work in a simulation, and test a whole year of journal entries. [date] See you there.
