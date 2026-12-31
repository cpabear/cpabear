---
number: 11.2
title: The trust services criteria, drawn as a tree
subtitle: One trunk that is always there, and four branches
bear: jumping-for-joy
question: MCQ-ISC-00613
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Three promises on a website (hook)

```screen
# Polar makes three promises
[left 50]
doc Polar Ledger ;; Your books, in the cloud
- @p1 Up 99.95% of every month
- @p2 Your bank transactions, posted completely and correctly every day
- @p3 Nobody sees your books unless you say so
[right]
image @img bakery 1:1 w=430
```

Polar sells accounting software that runs in the cloud, and its website makes three promises. [p1] It'll be running 99.95 percent of every month. [p2] Your bank transactions will be posted completely and correctly, every day. [p3] And nobody sees your books unless you say so. [img] Say you own a bakery, and you're about to move your whole business onto it. You'd like somebody to check those promises first. But check them against what? [title] In this video, we'll draw the criteria for a {SOC 2|sock two} as a tree, hang Polar's three promises on it, and see how much of the tree they bring in.

## From a promise to a criterion (promise)

```screen
# A promise turns into something you can test
svg h=330
<trail y="150" stops="s1 210, s2 630, s3 1050, s4 1470" />
<g data-at="s1"><icon name="handshake" x="210" y="50" size="64" /><text x="210" y="226" text-anchor="middle">Up 99.95%</text><text x="210" y="274" class="ax" text-anchor="middle">Service<tspan x="210" dy="44">commitment</tspan></text></g>
<g data-at="s2"><icon name="server" x="630" y="50" size="64" /><text x="630" y="226" text-anchor="middle">Two data centers</text><text x="630" y="274" class="ax" text-anchor="middle">System<tspan x="630" dy="44">requirement</tspan></text></g>
<g data-at="s3"><icon name="ruler" x="1050" y="50" size="64" /><text x="1050" y="226" text-anchor="middle">Availability</text><text x="1050" y="274" class="ax" text-anchor="middle">Trust services<tspan x="1050" dy="44">criteria</tspan></text></g>
<g data-at="s4"><icon name="search" x="1470" y="50" size="64" /><text x="1470" y="226" text-anchor="middle">Polar's controls</text><text x="1470" y="274" class="ax" text-anchor="middle">What you<tspan x="1470" dy="44">test</tspan></text></g>
note @why Polar's own promises are the target ;; The criteria are the same for every company
```

[s1] Take the first one, up 99.95 percent of the month. When management promises something to customers, in a contract or on a website, that's a service commitment. [s2] To keep it, Polar needs things from its system, like two data centers, and a way to switch between them. Those are system requirements. [s3] Then there's the ruler you measure with, the trust services criteria. They come from the {AICPA|A I C P A}. [s4] And you test Polar's controls against them. [why] So the criteria are the same for everybody, but they always ask about this company's own promises. Now, which criteria do you need? That's where the tree comes in.

## The trunk (trunk)

```screen
# Nine groups are in every SOC 2
svg h=700
<rect data-at="low+0.00" data-fx="fade" x="35" y="640" width="250" height="60" rx="8" fill="var(--building)" />
<g data-at="r1"><text x="350" y="683" font-weight="500">CC1</text><text x="460" y="683">Control environment</text></g>
<rect data-at="low+0.25" data-fx="fade" x="40" y="568" width="240" height="60" rx="8" fill="var(--building)" />
<g data-at="r2"><text x="350" y="611" font-weight="500">CC2</text><text x="460" y="611">Communication and information</text></g>
<rect data-at="low+0.50" data-fx="fade" x="45" y="496" width="230" height="60" rx="8" fill="var(--building)" />
<g data-at="r3"><text x="350" y="539" font-weight="500">CC3</text><text x="460" y="539">Risk assessment</text></g>
<rect data-at="low+0.75" data-fx="fade" x="50" y="424" width="220" height="60" rx="8" fill="var(--building)" />
<g data-at="r4"><text x="350" y="467" font-weight="500">CC4</text><text x="460" y="467">Monitoring</text></g>
<rect data-at="low+1.00" data-fx="fade" x="55" y="352" width="210" height="60" rx="8" fill="var(--building)" />
<g data-at="r5"><text x="350" y="395" font-weight="500">CC5</text><text x="460" y="395">Control activities</text></g>
<rect data-at="c6" data-fx="fade" x="60" y="280" width="200" height="60" rx="8" fill="var(--marker)" />
<g data-at="c6"><text x="350" y="323" font-weight="500">CC6</text><text x="460" y="323">Access</text></g>
<g data-at="c6+0.6"><text x="810" y="323" class="ax">Is that login gone?</text></g>
<rect data-at="c7" data-fx="fade" x="65" y="208" width="190" height="60" rx="8" fill="var(--marker)" />
<g data-at="c7"><text x="350" y="251" font-weight="500">CC7</text><text x="460" y="251">Operations</text></g>
<g data-at="c7+0.6"><text x="810" y="251" class="ax">Would anybody notice?</text></g>
<rect data-at="c8" data-fx="fade" x="70" y="136" width="180" height="60" rx="8" fill="var(--marker)" />
<g data-at="c8"><text x="350" y="179" font-weight="500">CC8</text><text x="460" y="179">Changes</text></g>
<g data-at="c8+0.6"><text x="810" y="179" class="ax">Who approved it?</text></g>
<rect data-at="c9" data-fx="fade" x="75" y="64" width="170" height="60" rx="8" fill="var(--marker)" />
<g data-at="c9"><text x="350" y="107" font-weight="500">CC9</text><text x="460" y="107">Risk mitigation</text></g>
<g data-at="c9+0.6"><text x="810" y="107" class="ax">What if a vendor fails?</text></g>
<g data-at="p17"><text x="1320" y="520" font-weight="500">From COSO</text><text x="1320" y="566" class="ax">Its 17 principles</text></g>
<g data-at="top"><text x="1320" y="180" font-weight="500">About the system</text><text x="1320" y="226" class="ax">Four more groups</text></g>
<g data-at="sec"><text x="1320" y="350" font-weight="500">All nine</text><text x="1320" y="396" class="ax">Security</text></g>
<rect data-at="sec!" data-fx="fade" x="35" y="640" width="250" height="60" rx="8" fill="var(--marker)" /><rect data-at="sec!" data-fx="fade" x="40" y="568" width="240" height="60" rx="8" fill="var(--marker)" /><rect data-at="sec!" data-fx="fade" x="45" y="496" width="230" height="60" rx="8" fill="var(--marker)" /><rect data-at="sec!" data-fx="fade" x="50" y="424" width="220" height="60" rx="8" fill="var(--marker)" /><rect data-at="sec!" data-fx="fade" x="55" y="352" width="210" height="60" rx="8" fill="var(--marker)" />
```

Here's the trunk. It's nine groups, called the common criteria, and they're in every {SOC 2|sock two}. [low] You already know the bottom five. They're {COSO|koso}: [r1] control environment, [r2] communication and information, [r3] risk assessment, [r4] monitoring, [r5] and control activities. [p17] Each of its 17 principles shows up here as a criterion. [top] The top four are more about the system. Say that a programmer leaves Polar on Friday. [c6] {CC6|C C six} is access: is that login gone? [c7] {CC7|C C seven} is operations: if somebody used it on Sunday, would anybody notice? [c8] {CC8|C C eight} is changes: if they'd put new code into the software, who approved it? [c9] And {CC9|C C nine} is risk mitigation: what if the company that runs the data centers has a bad day? [sec] Together, these nine are the whole of the security category. So if somebody says "a {SOC 2|sock two} on security," they mean the trunk.

## The first promise (up)

```screen
# "Up 99.95% of every month"
[left 54]
svg h=700
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="av!" data-fx="draw" data-d="0.9" d="M452 352C452 290 300 290 104 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--ahead)" /><circle data-at="av!+0.70" data-fx="pop" cx="66" cy="160" r="15" fill="var(--green)" /><circle cx="104" cy="150" r="15" fill="var(--ahead)" /><circle data-at="av!+0.78" data-fx="pop" cx="104" cy="150" r="15" fill="var(--green)" /><circle cx="142" cy="160" r="15" fill="var(--ahead)" /><circle data-at="av!+0.86" data-fx="pop" cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" class="ax">Processing</text>
<text x="334" y="78" text-anchor="middle" class="ax">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--ahead)" /><circle cx="296" cy="112" r="15" fill="var(--ahead)" /><circle cx="334" cy="108" r="15" fill="var(--ahead)" /><circle cx="372" cy="112" r="15" fill="var(--ahead)" /><circle cx="410" cy="120" r="15" fill="var(--ahead)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" class="ax">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" /><circle cx="603" cy="110" r="15" fill="var(--ahead)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" /><circle cx="783" cy="150" r="15" fill="var(--ahead)" /><circle cx="821" cy="150" r="15" fill="var(--ahead)" /><circle cx="859" cy="160" r="15" fill="var(--ahead)" /><circle cx="745" cy="122" r="15" fill="var(--ahead)" /><circle cx="783" cy="112" r="15" fill="var(--ahead)" /><circle cx="821" cy="112" r="15" fill="var(--ahead)" /><circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
note @av Availability, A1 ;; @av1 Can customers use it when they need it?
note @tr The trunk is still there ;; @tr1 A branch never stands alone
image disaster-hot-site 1:1 w=280
```

Now for the branches. There are four, and they're gray, because nobody has asked for them yet. Hang up the first promise. [av] It's about whether the system's running, so it brings in availability. [av1] That's three more criteria, and they ask if customers can use the system when they need it. [tr] And look at what happened to the trunk. Nothing. [tr1] A branch comes on top of the common criteria, and it never replaces them. A site can't stay up if any stranger can walk in and switch it off.

## The second promise (posted)

```screen
# "Posted completely and correctly"
[left 54]
svg h=700
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" /><circle cx="104" cy="150" r="15" fill="var(--green)" /><circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="pi!" data-fx="draw" data-d="0.9" d="M452 352C452 250 372 230 334 158" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.70" data-fx="pop" cx="258" cy="120" r="15" fill="var(--green)" /><circle cx="296" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.78" data-fx="pop" cx="296" cy="112" r="15" fill="var(--green)" /><circle cx="334" cy="108" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.86" data-fx="pop" cx="334" cy="108" r="15" fill="var(--green)" /><circle cx="372" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pi!+0.94" data-fx="pop" cx="372" cy="112" r="15" fill="var(--green)" /><circle cx="410" cy="120" r="15" fill="var(--ahead)" /><circle data-at="pi!+1.02" data-fx="pop" cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" class="ax">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" /><circle cx="603" cy="110" r="15" fill="var(--ahead)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" /><circle cx="783" cy="150" r="15" fill="var(--ahead)" /><circle cx="821" cy="150" r="15" fill="var(--ahead)" /><circle cx="859" cy="160" r="15" fill="var(--ahead)" /><circle cx="745" cy="122" r="15" fill="var(--ahead)" /><circle cx="783" cy="112" r="15" fill="var(--ahead)" /><circle cx="821" cy="112" r="15" fill="var(--ahead)" /><circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
note @pi Processing integrity, PI1 ;; @pi1 Is what comes out complete, accurate, and on time?
note @tw Up all year ;; @tw1 And a payment is still posted twice
image servers 1:1 w=280
```

The second promise: bank transactions, posted completely and correctly. Is that availability, too? [pause 1] [pi] No. This one's processing integrity, with five criteria. [pi1] It asks if what comes out of the system is complete, accurate, and on time. [tw] The exam likes to mix up these two, so keep a picture of it. The software can be up all year, without a single minute of downtime, [tw1] and still post the bakery's rent twice. The system was available. The processing was wrong.

## The third promise (books)

```screen
# "Nobody sees your books"
[left 54]
svg h=700
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" /><circle cx="104" cy="150" r="15" fill="var(--green)" /><circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--green)" /><circle cx="296" cy="112" r="15" fill="var(--green)" /><circle cx="334" cy="108" r="15" fill="var(--green)" /><circle cx="372" cy="112" r="15" fill="var(--green)" /><circle cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="co!" data-fx="draw" data-d="0.9" d="M452 352C452 250 540 230 584 158" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="584" y="60" text-anchor="middle" font-weight="500">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--ahead)" /><circle data-at="co!+0.70" data-fx="pop" cx="565" cy="110" r="15" fill="var(--green)" /><circle cx="603" cy="110" r="15" fill="var(--ahead)" /><circle data-at="co!+0.78" data-fx="pop" cx="603" cy="110" r="15" fill="var(--green)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" class="ax">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" /><circle cx="783" cy="150" r="15" fill="var(--ahead)" /><circle cx="821" cy="150" r="15" fill="var(--ahead)" /><circle cx="859" cy="160" r="15" fill="var(--ahead)" /><circle cx="745" cy="122" r="15" fill="var(--ahead)" /><circle cx="783" cy="112" r="15" fill="var(--ahead)" /><circle cx="821" cy="112" r="15" fill="var(--ahead)" /><circle cx="859" cy="122" r="15" fill="var(--ahead)" />
<rect x="364" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
note @co Confidentiality, C1 ;; @co1 Is it kept from the wrong people?
note @in It doesn't have to be about people ;; @in1 Books, prices, business plans
image alarm-watch 1:1 w=280
--- @new
# Somebody in sales adds a fourth promise
[left 54]
doc Polar Ledger ;; Your books, in the cloud
- Up 99.95% of every month
- Your bank transactions, posted completely and correctly every day
- Nobody sees your books unless you say so
- (hl@new1) @new If you leave, we delete your data within 90 days
[right]
note @c12 Confidentiality again ;; @c12b C1.2: get rid of it, as you said you would
note @pub On the website ;; @pub1 So it's a service commitment, too
image cloud-shared-layers 1:1 w=280
```

And the third: nobody sees your books unless you say so. [co] That's confidentiality. It has only two criteria. [co1] The first one asks if you know what's confidential, and keep it safe. We'll get to the second. [in] It covers any information that's been marked confidential, [in1] such as a customer's books, its prices, or its plans for next year. [new] Then, in the spring, somebody in sales adds a line to the website. [new1] If you leave, we delete your data within 90 days. Which branch does that belong on? [pause 1] [c12] It's confidentiality again. [c12b] The second of its two criteria is about getting rid of information, the way you said you would. [pub] And it doesn't matter that nobody asked the auditors first. Polar has published it, [pub1] so it's a commitment, and now somebody has to have a control for it.

## The branch that Polar leaves gray (people)

```screen
# Privacy is about people
[left 54]
svg h=700
<path d="M452 352C452 290 300 290 104 206" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="104" y="104" text-anchor="middle" font-weight="500">Availability</text>
<circle cx="66" cy="160" r="15" fill="var(--green)" /><circle cx="104" cy="150" r="15" fill="var(--green)" /><circle cx="142" cy="160" r="15" fill="var(--green)" />
<path d="M452 352C452 250 372 230 334 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="334" y="34" text-anchor="middle" font-weight="500">Processing</text>
<text x="334" y="78" text-anchor="middle" font-weight="500">integrity</text>
<circle cx="258" cy="120" r="15" fill="var(--green)" /><circle cx="296" cy="112" r="15" fill="var(--green)" /><circle cx="334" cy="108" r="15" fill="var(--green)" /><circle cx="372" cy="112" r="15" fill="var(--green)" /><circle cx="410" cy="120" r="15" fill="var(--green)" />
<path d="M452 352C452 250 540 230 584 158" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<rect data-at="pr" data-fx="sweep" x="457" y="48" width="254" height="15" fill="var(--marker)" />
<text x="584" y="60" text-anchor="middle" font-weight="500">Confidentiality</text>
<circle cx="565" cy="110" r="15" fill="var(--green)" /><circle cx="603" cy="110" r="15" fill="var(--green)" />
<path d="M452 352C452 290 610 290 802 206" fill="none" stroke="var(--ahead)" stroke-width="11" stroke-linecap="round" />
<path data-at="pay!" data-fx="draw" data-d="0.9" d="M452 352C452 290 610 290 802 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="11" stroke-linecap="round" />
<text x="802" y="64" text-anchor="middle" font-weight="500">Privacy</text>
<circle cx="745" cy="160" r="15" fill="var(--ahead)" /><circle data-at="pay!+0.70" data-fx="pop" cx="745" cy="160" r="15" fill="var(--green)" /><circle cx="783" cy="150" r="15" fill="var(--ahead)" /><circle data-at="pay!+0.78" data-fx="pop" cx="783" cy="150" r="15" fill="var(--green)" /><circle cx="821" cy="150" r="15" fill="var(--ahead)" /><circle data-at="pay!+0.86" data-fx="pop" cx="821" cy="150" r="15" fill="var(--green)" /><circle cx="859" cy="160" r="15" fill="var(--ahead)" /><circle data-at="pay!+0.94" data-fx="pop" cx="859" cy="160" r="15" fill="var(--green)" /><circle cx="745" cy="122" r="15" fill="var(--ahead)" /><circle data-at="pay!+1.02" data-fx="pop" cx="745" cy="122" r="15" fill="var(--green)" /><circle cx="783" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pay!+1.10" data-fx="pop" cx="783" cy="112" r="15" fill="var(--green)" /><circle cx="821" cy="112" r="15" fill="var(--ahead)" /><circle data-at="pay!+1.18" data-fx="pop" cx="821" cy="112" r="15" fill="var(--green)" /><circle cx="859" cy="122" r="15" fill="var(--ahead)" /><circle data-at="pay!+1.26" data-fx="pop" cx="859" cy="122" r="15" fill="var(--green)" />
<rect x="364" y="664" width="176" height="32" rx="6" fill="var(--marker)" />
<rect x="368.5" y="626" width="167" height="32" rx="6" fill="var(--marker)" />
<rect x="373" y="588" width="158" height="32" rx="6" fill="var(--marker)" />
<rect x="377.5" y="550" width="149" height="32" rx="6" fill="var(--marker)" />
<rect x="382" y="512" width="140" height="32" rx="6" fill="var(--marker)" />
<rect x="386.5" y="474" width="131" height="32" rx="6" fill="var(--marker)" />
<rect x="391" y="436" width="122" height="32" rx="6" fill="var(--marker)" />
<rect x="395.5" y="398" width="113" height="32" rx="6" fill="var(--marker)" />
<rect x="400" y="360" width="104" height="32" rx="6" fill="var(--marker)" />
<path class="gr" d="M150 702H754" />
<text x="572" y="600" font-weight="500">CC1 to CC9</text><text x="572" y="646" class="ax">Always</text>
[right]
note @pv Privacy, P1 to P8 ;; @pv1 Personal information about individuals
note @who Who decides? ;; @who1 Polar's management
note @pay When it adds payroll ;; @pay1 It holds people's names and pay
image hourglass 1:1 w=280
```

So what's the last branch? [pv] That's privacy, and it has eight groups of its own. [pv1] It's about people: what you collect about them, whether they were told, and how you get rid of it. [pr] The bakery's prices aren't about a person, so they're confidential, but they don't belong here. And right now, Polar holds very little about individual people. [who] So its management decides to leave privacy out, and it's allowed to. [who1] Management picks the branches, and it goes by what it has promised. [pay] But say that Polar starts running payroll for the bakery. [pay1] Then it has every baker's name, and address, and pay. If it makes promises about those, it's time to add the branch.

## A list that isn't a rule (points)

```screen
# A point of focus is a hint, and not a criterion
[left 52]
doc CC6: access ;; Points of focus that come with it
- @k1 Take away old logins | Yes
- @k2 Review who has access | Yes
- @k3 Lock up paper records | @k3a! No paper
[right]
note @cr The criterion ;; @cr1 It has to be met
note @po A point of focus ;; @po1 It helps you decide
image zero-trust-keycard 1:1 w=280
```

One more thing on the tree. Each criterion comes with a short list, called points of focus. [k1] [k2] They're things that often matter for that criterion. [k3] Now say that one of them doesn't fit, [k3a] because Polar doesn't keep anything on paper. Did it miss the criterion? [pause 1] No. [cr] [cr1] It's the criterion that has to be met. [po] [po1] The points of focus are there to help you think about it, and a company can meet a criterion without every one of them.

## Which branch? (try)

```screen
# Three bad days at Polar
[left 58]
list numbers
- @d1 A bank's file is loaded twice
- @d2 The site is down for a whole afternoon
- @d3 A support agent sends one bakery's prices to another bakery
[right]
countdown Which branch is each one on?
image soc-trust-boundary 1:1 w=280
--- @ans
# Each bad day breaks a different promise
table What happened | Branch | The promise
- @a1 A file is loaded twice | Processing integrity | Posted correctly
- @a2 The site is down | Availability | Up 99.95%
- @a3 The wrong bakery sees prices | Confidentiality | Nobody sees your books
```

Your turn. Polar has three bad days. [d1] On one, a bank's file gets loaded twice. [d2] On another, the site's down for a whole afternoon. [d3] And on the third, a support agent sends one bakery's prices to another bakery. Which branch is each one on? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] The file that's loaded twice is processing integrity. Everything was running, and the answer came out wrong. [a2] The site that's down is availability. [a3] And the prices are confidentiality. They're a company's secret, and they're not about a person, so it isn't privacy.

## One from the book (question)

This one's from the book, and it's about Polar again. This time, its customers care mostly about one promise, and management has an idea that would save some work. Before you look at the choices, decide which parts of the tree belong in the report. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The branch needs the trunk
[left 32]
note @b1 The branch: A1 ;; Promised, so it's in
note @b2 The trunk: CC1 to CC9 ;; It's in every SOC 2
image audit 1:1 w=260
[right]
answers
- @x1 Criteria A1.1 to A1.3, without the common criteria ;; A branch with no trunk
- @x2 The common criteria, without criteria A1.1 to A1.3 ;; That's security alone
- @ok The common criteria together with criteria A1.1 to A1.3
- @x3 All of the criteria in the five Trust Services categories ;; Nobody asked for the other three
```

Management wants to cover availability, and it doesn't see a need for security. [b1] The branch is easy. [x2] It wants availability, so leaving out A1 can't be right. [b2] But can it leave out the trunk? [x1] No. The A1 criteria are never used by themselves, because they only add to the common criteria. [x3] And does it need all five categories? No, only the ones that match its promises. [ok] So it's the common criteria, together with A1.1 to A1.3. That means that this report covers security, too, whether management asked for it or not.

## Where to go next (outro)

So when you get a promise, find its branch, and remember that the trunk comes with it. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, we'll look at four companies that work for Polar, and decide which of them belong in that {SOC 2|sock two} report. [date] See you there.
