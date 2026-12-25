---
number: 9.3
title: Simulation: review a firewall's rules
subtitle: Harlow Brook Medical Billing, ten rules and two packets
bear: isc
strip: One rule at a time | The order | Two packets
links: This simulation, more on security, and the chapter
---

## The last rule (hook)

```screen
# One word was changed on August 2
[left 48]
doc Rule 10, the last one ;; Harlow Brook's firewall
- @s Source | Any
- @d Destination | Any
- @v Service | Any
- (hl@act+0.5) @act Action | Permit
[right]
image @img gate-at-night 4:3 ;; The security gate of an office building stands wide open at night, with nobody at the desk
```

Harlow Brook Medical Billing has a firewall with ten rules. The last one is for anything that the first nine don't cover. [s] Any source, [d] any destination, [v] any service. [act] And since August 2, what it says is, permit. [img] So if no other rule mentions you, come on in. Now it's September 30, and you're the {IT|I T} auditor who gets to read all ten. [title] Let's work the whole simulation, first one rule at a time, and then the way the firewall reads them, in order.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2010,230,936,1400 ;; 1
- @colb box 799,1030,1030,660 ;; 2
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; Pick one finding for each rule
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @wide
# Make the window wider, or you will miss two columns
[left 68]
shot rule-base.png
- @win (until@log) box 1110,230,1842,1400 ;; none
- @log box 2521,426,110,885 ;; 1
- @hits box 2631,426,280,885 ;; 2
[right]
list numbers
- @log Log ;; On or off
- @hits Hits ;; How often a rule was used
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are three exhibits: the company's network security standard, a list of what's on the network, and the firewall's rules. [open] Click one, and it opens beside the task. [colb] In column B, you pick one finding for each rule, from a list. It either complies, or it fails for one reason. Then part 2 gives you two packets, and asks what the firewall does with them. One thing before you start. [wide] The table of rules is wider than its window. [win] So move the window to the left, and drag its corner until you see everything. If you don't, you'll never see that there's [log] a column for logging, [hits] and a count of how often each rule was used. And you'll need both.

## A standard, a map, and a list (plan)

```screen
# One exhibit says what should be, and one says what is
table Exhibit | <What it gives you
- @x1 Network Security Standard | <What should be true
- @x2 Network Objects | <What the names mean
- @x3 Firewall Rule Base | <What is true
--- @map
# Put the names on a map first
svg h=562
<text data-at="n2" data-fx="fade" class="sm ax" x="600" y="28" text-anchor="middle">DMZ</text>
<text data-at="n3" data-fx="fade" class="sm ax" x="1090" y="28" text-anchor="middle">Server subnet</text>
<g data-at="n1" data-fx="fade"><icon name="globe" x="100" y="300" size="52" /><text class="sm" x="100" y="396" text-anchor="middle">Internet</text></g>
<g data-at="n2" data-fx="fade"><icon name="panels-top-left" x="600" y="66" size="52" /><text class="sm" x="600" y="162" text-anchor="middle">Web server</text></g>
<g data-at="n2+0.6" data-fx="fade"><icon name="folder-up" x="600" y="462" size="52" /><text class="sm" x="600" y="558" text-anchor="middle">File server</text></g>
<g data-at="n3" data-fx="fade"><icon name="database" x="1090" y="300" size="52" /><text class="sm" x="1090" y="396" text-anchor="middle">Claims database</text></g>
<g data-at="n3+0.6" data-fx="fade"><icon name="server" x="1090" y="462" size="52" /><text class="sm" x="1090" y="558" text-anchor="middle">Application server</text></g>
<g data-at="n4" data-fx="fade"><icon name="key-round" x="1570" y="66" size="52" /><text class="sm" x="1570" y="162" text-anchor="middle">Jump host</text></g>
<g data-at="n4+0.6" data-fx="fade"><icon name="users" x="1570" y="300" size="52" /><text class="sm" x="1570" y="396" text-anchor="middle">IT staff</text></g>
text @ask Every rule is a line on this map
```

What's each exhibit for? [x1] The standard is what should be true. [x2] The network objects tell you what the names mean. [x3] And the rule base is what's true today. You're comparing the last one with the first. But a name like {DB-01|D B one} won't tell you much, so before you compare anything, [map] put the names on a map. [n1] Out here is the internet. [n2] Next is the {DMZ|D M Z}, a zone for the servers that outsiders are supposed to reach. There's a web server, and a file server. [n3] Behind that is the server subnet, with the claims database and an application server. Outsiders have no business in there. [n4] And over here are the people who run it all: the jump host, and the {IT|I T} staff's own computers. [ask] Every rule is a line from one of these to another. So most of the standard comes down to one question. Should that line be there?

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish both parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Three that pass (clean)

```screen
strip 1
# Three rules go where the standard lets them
svg h=562
<rect data-at="sub" data-fx="sweep" data-hide="1" x="979.8" y="16.5" width="220.5" height="13.5" fill="var(--marker)" />
<text class="sm ax" x="600" y="28" text-anchor="middle">DMZ</text>
<text data-at="sub" data-fx="fade" class="sm" x="1090" y="28" text-anchor="middle">Server subnet</text>
<g><icon name="globe" x="100" y="300" size="52" /><text class="sm" x="100" y="396" text-anchor="middle">Internet</text></g>
<g><icon name="panels-top-left" x="600" y="66" size="52" /><text class="sm" x="600" y="162" text-anchor="middle">Web server</text></g>
<g><icon name="folder-up" x="600" y="462" size="52" /><text class="sm" x="600" y="558" text-anchor="middle">File server</text></g>
<g><icon name="database" x="1090" y="300" size="52" /><text class="sm" x="1090" y="396" text-anchor="middle">Claims database</text></g>
<g><icon name="server" x="1090" y="462" size="52" /><text class="sm" x="1090" y="558" text-anchor="middle">Application server</text></g>
<g><icon name="key-round" x="1570" y="66" size="52" /><text class="sm" x="1570" y="162" text-anchor="middle">Jump host</text></g>
<g><icon name="users" x="1570" y="300" size="52" /><text class="sm" x="1570" y="396" text-anchor="middle">IT staff</text></g>
<path d="M188.6 284.0L191.7 274.1L181.6 271.8M209.4 272.0L212.5 262.1L202.4 259.8M230.2 260.0L233.3 250.1L223.2 247.8M251.0 248.0L254.1 238.1L244.0 235.8M271.8 236.0L274.9 226.1L264.8 223.8M292.6 224.0L295.7 214.1L285.6 211.8M313.4 212.0L316.5 202.1L306.4 199.8M334.2 200.0L337.3 190.1L327.2 187.8M355.0 188.0L358.1 178.1L348.0 175.8M375.8 176.0L378.9 166.1L368.8 163.8M396.6 164.0L399.7 154.1L389.6 151.8M417.4 152.0L420.5 142.1L410.4 139.8M438.2 140.0L441.3 130.1L431.2 127.8M459.0 128.0L462.1 118.1L452.0 115.8M479.8 116.0L482.9 106.1L472.8 103.8" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><mask id="rule-1" maskUnits="userSpaceOnUse" x="158" y="82" width="352" height="220"><path data-at="p1" data-fx="draw" data-d="0.9" data-hide="1" d="M178 282L490 102" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rule-1)"><path d="M188.6 284.0L191.7 274.1L181.6 271.8M209.4 272.0L212.5 262.1L202.4 259.8M230.2 260.0L233.3 250.1L223.2 247.8M251.0 248.0L254.1 238.1L244.0 235.8M271.8 236.0L274.9 226.1L264.8 223.8M292.6 224.0L295.7 214.1L285.6 211.8M313.4 212.0L316.5 202.1L306.4 199.8M334.2 200.0L337.3 190.1L327.2 187.8M355.0 188.0L358.1 178.1L348.0 175.8M375.8 176.0L378.9 166.1L368.8 163.8M396.6 164.0L399.7 154.1L389.6 151.8M417.4 152.0L420.5 142.1L410.4 139.8M438.2 140.0L441.3 130.1L431.2 127.8M459.0 128.0L462.1 118.1L452.0 115.8M479.8 116.0L482.9 106.1L472.8 103.8" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><text data-at="p1" data-fx="fade" class="sm" x="258" y="72" text-anchor="middle">Rule 1</text><text data-at="a1" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="258" y="110" text-anchor="middle">3.4: complies</text><path d="M219.9 381.7L229.5 377.7L224.8 368.5M243.8 390.5L253.3 386.6L248.6 377.4M267.6 399.3L277.1 395.4L272.5 386.2M291.4 408.2L301.0 404.2L296.3 395.0M315.3 417.0L324.8 413.1L320.1 403.9M339.1 425.8L348.6 421.9L344.0 412.7M362.9 434.7L372.5 430.7L367.8 421.5M386.8 443.5L396.3 439.6L391.6 430.4M410.6 452.3L420.1 448.4L415.5 439.2M434.4 461.2L444.0 457.2L439.3 448.0M458.3 470.0L467.8 466.1L463.1 456.9M482.1 478.8L491.6 474.9L487.0 465.7" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><mask id="rule-2" maskUnits="userSpaceOnUse" x="194" y="352" width="326" height="146"><path data-at="p2" data-fx="draw" data-d="0.9" data-hide="1" d="M214 372L500 478" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rule-2)"><path d="M219.9 381.7L229.5 377.7L224.8 368.5M243.8 390.5L253.3 386.6L248.6 377.4M267.6 399.3L277.1 395.4L272.5 386.2M291.4 408.2L301.0 404.2L296.3 395.0M315.3 417.0L324.8 413.1L320.1 403.9M339.1 425.8L348.6 421.9L344.0 412.7M362.9 434.7L372.5 430.7L367.8 421.5M386.8 443.5L396.3 439.6L391.6 430.4M410.6 452.3L420.1 448.4L415.5 439.2M434.4 461.2L444.0 457.2L439.3 448.0M458.3 470.0L467.8 466.1L463.1 456.9M482.1 478.8L491.6 474.9L487.0 465.7" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><text data-at="p2" data-fx="fade" class="sm" x="142" y="512">Rule 2</text><text data-at="port" data-fx="fade" data-hide="1" class="sm" x="236" y="512">, port 22</text><text data-at="n34" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="142" y="550">3.4:</text><text data-at="a2" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="209" y="550">complies</text><path d="M1438.7 103.0L1436.1 113.0L1446.3 114.7M1417.3 116.8L1414.7 126.8L1424.9 128.6M1395.9 130.7L1393.3 140.7L1403.5 142.4M1374.5 144.5L1372.0 154.5L1382.1 156.3M1353.2 158.4L1350.6 168.4L1360.8 170.1M1331.8 172.2L1329.2 182.2L1339.4 184.0M1310.4 186.1L1307.8 196.1L1318.0 197.8M1289.0 199.9L1286.4 209.9L1296.6 211.7M1267.6 213.8L1265.0 223.8L1275.2 225.5M1246.2 227.6L1243.7 237.6L1253.8 239.3M1224.8 241.4L1222.3 251.4L1232.5 253.2M1203.5 255.3L1200.9 265.3L1211.1 267.0M1182.1 269.1L1179.5 279.1L1189.7 280.9" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><mask id="rule-3" maskUnits="userSpaceOnUse" x="1152" y="84" width="318" height="220"><path data-at="p4" data-fx="draw" data-d="0.9" data-hide="1" d="M1450 104L1172 284" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rule-3)"><path d="M1438.7 103.0L1436.1 113.0L1446.3 114.7M1417.3 116.8L1414.7 126.8L1424.9 128.6M1395.9 130.7L1393.3 140.7L1403.5 142.4M1374.5 144.5L1372.0 154.5L1382.1 156.3M1353.2 158.4L1350.6 168.4L1360.8 170.1M1331.8 172.2L1329.2 182.2L1339.4 184.0M1310.4 186.1L1307.8 196.1L1318.0 197.8M1289.0 199.9L1286.4 209.9L1296.6 211.7M1267.6 213.8L1265.0 223.8L1275.2 225.5M1246.2 227.6L1243.7 237.6L1253.8 239.3M1224.8 241.4L1222.3 251.4L1232.5 253.2M1203.5 255.3L1200.9 265.3L1211.1 267.0M1182.1 269.1L1179.5 279.1L1189.7 280.9" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><text data-at="p4" data-fx="fade" class="sm" x="1200" y="96" text-anchor="middle">Rule 4</text><text data-at="a4" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="1200" y="134" text-anchor="middle">3.5: complies</text>
```

Welcome back. Start with the rules that are where they should be. [p1] Rule 1 lets the internet reach the web server, on the port for secure web pages. Requirement 3.4 names exactly that one, [a1] so it complies. [p2] Rule 2 lets the internet reach the file server, on port 22. That one might make you nervous, because [port] port 22 is also how administrators sign in to servers. So go back to the standard. [n34] 3.4 names this, too, since that's how the doctors' offices send in their claims. And 3.5, the one on administrators, [sub] only covers the server subnet. This server isn't in it. [a2] Rule 2 complies. Rule 4 [p4] goes from the jump host to the servers. A jump host is one guarded door for administrators, and to get through it, you need more than a password. 3.5 says to come in that way, [a4] so rule 4 complies.

## Two lines that should not be there (lines)

```screen
strip 1
# Two lines that should not be on the map
svg h=562
<rect data-at="every" data-fx="sweep" data-hide="1" x="37.1" y="384.5" width="125.7" height="13.5" fill="var(--marker)" />
<text class="sm ax" x="600" y="28" text-anchor="middle">DMZ</text>
<text class="sm ax" x="1090" y="28" text-anchor="middle">Server subnet</text>
<g><icon name="globe" x="100" y="300" size="52" /><text class="sm" x="100" y="396" text-anchor="middle">Internet</text></g>
<g><icon name="panels-top-left" x="600" y="66" size="52" /><text class="sm" x="600" y="162" text-anchor="middle">Web server</text></g>
<g><icon name="folder-up" x="600" y="462" size="52" /><text class="sm" x="600" y="558" text-anchor="middle">File server</text></g>
<g><icon name="database" x="1090" y="300" size="52" /><text class="sm" x="1090" y="396" text-anchor="middle">Claims database</text></g>
<g><icon name="server" x="1090" y="462" size="52" /><text class="sm" x="1090" y="558" text-anchor="middle">Application server</text></g>
<g><icon name="key-round" x="1570" y="66" size="52" /><text class="sm" x="1570" y="162" text-anchor="middle">Jump host</text></g>
<g><icon name="users" x="1570" y="300" size="52" /><text class="sm" x="1570" y="396" text-anchor="middle">IT staff</text></g>
<path d="M1479.3 316.0L1471.7 323.0L1479.3 330.0M1454.2 316.0L1446.6 323.0L1454.2 330.0M1429.1 316.0L1421.5 323.0L1429.1 330.0M1404.0 316.0L1396.4 323.0L1404.0 330.0M1379.0 316.0L1371.4 323.0L1379.0 330.0M1353.9 316.0L1346.3 323.0L1353.9 330.0M1328.8 316.0L1321.2 323.0L1328.8 330.0M1303.7 316.0L1296.1 323.0L1303.7 330.0M1278.6 316.0L1271.0 323.0L1278.6 330.0M1253.6 316.0L1246.0 323.0L1253.6 330.0M1228.5 316.0L1220.9 323.0L1228.5 330.0M1203.4 316.0L1195.8 323.0L1203.4 330.0M1178.3 316.0L1170.7 323.0L1178.3 330.0" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><mask id="rule-4" maskUnits="userSpaceOnUse" x="1142" y="303" width="366" height="40"><path data-at="p5" data-fx="draw" data-d="0.9" data-hide="1" d="M1488 323L1162 323" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rule-4)"><path d="M1479.3 316.0L1471.7 323.0L1479.3 330.0M1454.2 316.0L1446.6 323.0L1454.2 330.0M1429.1 316.0L1421.5 323.0L1429.1 330.0M1404.0 316.0L1396.4 323.0L1404.0 330.0M1379.0 316.0L1371.4 323.0L1379.0 330.0M1353.9 316.0L1346.3 323.0L1353.9 330.0M1328.8 316.0L1321.2 323.0L1328.8 330.0M1303.7 316.0L1296.1 323.0L1303.7 330.0M1278.6 316.0L1271.0 323.0L1278.6 330.0M1253.6 316.0L1246.0 323.0L1253.6 330.0M1228.5 316.0L1220.9 323.0L1228.5 330.0M1203.4 316.0L1195.8 323.0L1203.4 330.0M1178.3 316.0L1170.7 323.0L1178.3 330.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><text data-at="p5" data-fx="fade" class="sm" x="1324" y="222" text-anchor="middle">Rule 5</text><text data-at="a5" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="1324" y="260" text-anchor="middle">3.5: no jump host</text><path d="M178.7 330.0L186.3 323.0L178.7 316.0M203.6 330.0L211.2 323.0L203.6 316.0M228.6 330.0L236.2 323.0L228.6 316.0M253.5 330.0L261.1 323.0L253.5 316.0M278.4 330.0L286.0 323.0L278.4 316.0M303.4 330.0L311.0 323.0L303.4 316.0M328.3 330.0L335.9 323.0L328.3 316.0M353.3 330.0L360.9 323.0L353.3 316.0M378.2 330.0L385.8 323.0L378.2 316.0M403.1 330.0L410.7 323.0L403.1 316.0M428.1 330.0L435.7 323.0L428.1 316.0M453.0 330.0L460.6 323.0L453.0 316.0M478.0 330.0L485.6 323.0L478.0 316.0M502.9 330.0L510.5 323.0L502.9 316.0M527.8 330.0L535.4 323.0L527.8 316.0M552.8 330.0L560.4 323.0L552.8 316.0M577.7 330.0L585.3 323.0L577.7 316.0M602.7 330.0L610.3 323.0L602.7 316.0M627.6 330.0L635.2 323.0L627.6 316.0M652.6 330.0L660.2 323.0L652.6 316.0M677.5 330.0L685.1 323.0L677.5 316.0M702.4 330.0L710.0 323.0L702.4 316.0M727.4 330.0L735.0 323.0L727.4 316.0M752.3 330.0L759.9 323.0L752.3 316.0M777.3 330.0L784.9 323.0L777.3 316.0M802.2 330.0L809.8 323.0L802.2 316.0M827.1 330.0L834.7 323.0L827.1 316.0M852.1 330.0L859.7 323.0L852.1 316.0M877.0 330.0L884.6 323.0L877.0 316.0M902.0 330.0L909.6 323.0L902.0 316.0M926.9 330.0L934.5 323.0L926.9 316.0M951.8 330.0L959.4 323.0L951.8 316.0M976.8 330.0L984.4 323.0L976.8 316.0M1001.7 330.0L1009.3 323.0L1001.7 316.0" fill="none" stroke="var(--ahead)" stroke-width="2.5" /><mask id="rule-5" maskUnits="userSpaceOnUse" x="150" y="303" width="888" height="40"><path data-at="p6" data-fx="draw" data-d="0.9" data-hide="1" d="M170 323L1018 323" stroke="#fff" stroke-width="24" pathLength="1000" stroke-dasharray="1000" /></mask><g mask="url(#rule-5)"><path d="M178.7 330.0L186.3 323.0L178.7 316.0M203.6 330.0L211.2 323.0L203.6 316.0M228.6 330.0L236.2 323.0L228.6 316.0M253.5 330.0L261.1 323.0L253.5 316.0M278.4 330.0L286.0 323.0L278.4 316.0M303.4 330.0L311.0 323.0L303.4 316.0M328.3 330.0L335.9 323.0L328.3 316.0M353.3 330.0L360.9 323.0L353.3 316.0M378.2 330.0L385.8 323.0L378.2 316.0M403.1 330.0L410.7 323.0L403.1 316.0M428.1 330.0L435.7 323.0L428.1 316.0M453.0 330.0L460.6 323.0L453.0 316.0M478.0 330.0L485.6 323.0L478.0 316.0M502.9 330.0L510.5 323.0L502.9 316.0M527.8 330.0L535.4 323.0L527.8 316.0M552.8 330.0L560.4 323.0L552.8 316.0M577.7 330.0L585.3 323.0L577.7 316.0M602.7 330.0L610.3 323.0L602.7 316.0M627.6 330.0L635.2 323.0L627.6 316.0M652.6 330.0L660.2 323.0L652.6 316.0M677.5 330.0L685.1 323.0L677.5 316.0M702.4 330.0L710.0 323.0L702.4 316.0M727.4 330.0L735.0 323.0L727.4 316.0M752.3 330.0L759.9 323.0L752.3 316.0M777.3 330.0L784.9 323.0L777.3 316.0M802.2 330.0L809.8 323.0L802.2 316.0M827.1 330.0L834.7 323.0L827.1 316.0M852.1 330.0L859.7 323.0L852.1 316.0M877.0 330.0L884.6 323.0L877.0 316.0M902.0 330.0L909.6 323.0L902.0 316.0M926.9 330.0L934.5 323.0L926.9 316.0M951.8 330.0L959.4 323.0L951.8 316.0M976.8 330.0L984.4 323.0L976.8 316.0M1001.7 330.0L1009.3 323.0L1001.7 316.0" fill="none" stroke="var(--text)" stroke-width="2.5" /></g><text data-at="p6" data-fx="fade" class="sm" x="322" y="222" text-anchor="middle">Rule 6</text><text data-at="a6" data-fx="fade" data-hide="1" class="sm" font-weight="500" x="322" y="260" text-anchor="middle">3.4: not allowed</text>
```

Now compare that with rule 5. [p5] It goes to the same servers, but straight from the {IT|I T} staff's own computers. They're allowed to do the work. They just aren't using the guarded door. That's 3.5 again, [a5] and the finding is administrative access from a source other than the jump host. Then there's rule 6. Look at where that line goes. [p6] It runs from the internet, right through the {DMZ|D M Z}, to the claims database. The name says clearinghouse, so somebody probably meant it for one partner. But the rule doesn't say one partner. [every] It says internet, and that's everybody. 3.4 allows two servers, and this isn't either of them. [a6] So it admits internet traffic that the standard doesn't allow. And don't pick "uses Any" here. Internet is an object with a name, and Any is something else.

## Right place, wrong detail (detail)

```screen
strip 1
# Right source, right destination, and still wrong
table Rule | <From | <To | <Service | <Log | <Finding
- @r3 3 | <Web server | <Database | <TCP 1433 | <==@h3 Off== | <@a3! Not logged
- @r7 7 | <Jump host | <Switches | <==@h7 TCP 23== | <On | <@a7! Cleartext
- @r8 8 | <Vendor | <Application | <==@h8 Any== | <On | <@a8! Uses Any
```

The next three have a good line on the map, so you need to read the whole row. [r3] Rule 3 goes from the web server to the database. It names both of them, and one port, just as 3.7 asks. Is it fine? [pause 1.5] [h3] Its log is off. That rule was used 1.9 million times in 90 days, and the firewall kept no log of any of it. [a3] That's 3.8. [r7] Rule 7 comes from the jump host, which is good. [h7] But port 23 is Telnet, and Telnet sends passwords in cleartext, so anybody listening can read them. [a7] 3.6 doesn't allow it from anywhere. [r8] Rule 8 lets a vendor's support server reach one application server. [h8] On any service at all. A vendor needs a few ports, and not every one there is. [a8] The standard allows Any in one place only, and that's the last rule.

## The rule that never runs (order)

```screen
strip done 1 @five 3 comply, 5 do not
# The first rule that fits is the only one that counts
svg h=190
<path d="M80.8 63L88.4 70L80.8 77M105.3 63L112.9 70L105.3 77M129.9 63L137.5 70L129.9 77M154.5 63L162.1 70L154.5 77M179.1 63L186.7 70L179.1 77M203.6 63L211.2 70L203.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M252.8 63L260.4 70L252.8 77M277.3 63L284.9 70L277.3 77M301.9 63L309.5 70L301.9 77M326.5 63L334.1 70L326.5 77M351.1 63L358.7 70L351.1 77M375.6 63L383.2 70L375.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M424.8 63L432.4 70L424.8 77M449.3 63L456.9 70L449.3 77M473.9 63L481.5 70L473.9 77M498.5 63L506.1 70L498.5 77M523.1 63L530.7 70L523.1 77M547.6 63L555.2 70L547.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M596.8 63L604.4 70L596.8 77M621.3 63L628.9 70L621.3 77M645.9 63L653.5 70L645.9 77M670.5 63L678.1 70L670.5 77M695.1 63L702.7 70L695.1 77M719.6 63L727.2 70L719.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M768.8 63L776.4 70L768.8 77M793.3 63L800.9 70L793.3 77M817.9 63L825.5 70L817.9 77M842.5 63L850.1 70L842.5 77M867.1 63L874.7 70L867.1 77M891.6 63L899.2 70L891.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M940.8 63L948.4 70L940.8 77M965.3 63L972.9 70L965.3 77M989.9 63L997.5 70L989.9 77M1014.5 63L1022.1 70L1014.5 77M1039.1 63L1046.7 70L1039.1 77M1063.6 63L1071.2 70L1063.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M1112.8 63L1120.4 70L1112.8 77M1137.3 63L1144.9 70L1137.3 77M1161.9 63L1169.5 70L1161.9 77M1186.5 63L1194.1 70L1186.5 77M1211.1 63L1218.7 70L1211.1 77M1235.6 63L1243.2 70L1235.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M1284.8 63L1292.4 70L1284.8 77M1309.3 63L1316.9 70L1309.3 77M1333.9 63L1341.5 70L1333.9 77M1358.5 63L1366.1 70L1358.5 77M1383.1 63L1390.7 70L1383.1 77M1407.6 63L1415.2 70L1407.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<path d="M1456.8 63L1464.4 70L1456.8 77M1481.3 63L1488.9 70L1481.3 77M1505.9 63L1513.5 70L1505.9 77M1530.5 63L1538.1 70L1530.5 77M1555.1 63L1562.7 70L1555.1 77M1579.6 63L1587.2 70L1579.6 77" fill="none" stroke="var(--ahead)" stroke-width="2.5" />
<circle cx="60" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="60" y="34" text-anchor="middle">1</text>
<circle cx="232" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="232" y="34" text-anchor="middle">2</text>
<circle cx="404" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="404" y="34" text-anchor="middle">3</text>
<circle cx="576" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="576" y="34" text-anchor="middle">4</text>
<circle cx="748" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="748" y="34" text-anchor="middle">5</text>
<circle cx="920" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="920" y="34" text-anchor="middle">6</text>
<circle cx="1092" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="1092" y="34" text-anchor="middle">7</text>
<circle cx="1264" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="1264" y="34" text-anchor="middle">8</text>
<circle cx="1436" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="1436" y="34" text-anchor="middle">9</text>
<circle cx="1608" cy="70" r="8" fill="var(--ahead)" /><text class="sm" x="1608" y="34" text-anchor="middle">10</text>
<circle cx="60" cy="70" r="8" fill="var(--text)" data-at="t" data-fx="fade" data-hide="1" />
<g data-at="one" data-fx="fade"><text class="sm" x="60" y="122" text-anchor="middle">Permits</text><text class="sm" x="60" y="160" text-anchor="middle">internet</text></g>
<g data-at="nine" data-fx="fade"><text class="sm" x="1436" y="122" text-anchor="middle">Denies</text><text class="sm" x="1436" y="160" text-anchor="middle">threat list</text></g>
table tight
- @bad An address on the threat list | <@pb! Permitted by rule 1
- @zero Rule 9 in the last 90 days | <@z0! 0 hits
```

[five] So of the first eight, three comply, and five don't. The last two are about the order. A firewall starts at the top, and it stops at the first rule that fits. [nine] Rule 9 blocks the addresses on a threat list. Good idea. [bad] So send something from one of those addresses to the web server. What happens? [t] The firewall starts with rule 1. [one] And rule 1 lets in the internet. A bad address is still an internet address, so it fits, [pb] and it's permitted. [zero] Nobody ever asks rule 9. And there's your evidence, in the last column. In 90 days, how many times was it used? [z0] Zero. So the finding is that it never takes effect. Somebody has to move it above rule 1. And you've just answered the first packet in part 2, as well.

## The last rule (last)

```screen
strip 2
# The last rule should say no to everything
table Rule 10 | <The standard, 3.2 | <The firewall
- @w Source, destination, service | <Any | <Any
- @act Action | <@dn Deny | <==@pm Permit==
note @aug Changed on August 2 ;; @days 59 days open, and counting
```

Now rule 10. [w] It says Any, Any, and Any, and in the last rule, that's right. It's there to catch whatever the other nine missed. [act] But look at what it does with them. [dn] The standard says, deny. That way, if you forget something, it's blocked. [pm] Here, it says permit. So if you forget something, it gets in. [aug] An engineer changed it on August 2, to track down a connection problem, and never changed it back. [days] By September 30, that's 59 days. So the finding is that the rules end without denying all other traffic.

## Follow the packet (trace)

```screen
strip done 2 @both 2 more fail
# Go down the list until something fits
svg h=190
<trail y="70" stops="s1 60, s2 232, s3 404, s3+0.9 576, s3+1.8 748, s6 920, s7 1092, s8 1264, s9 1436, s10 1608" />
<g data-at="s1" data-fx="fade"><text class="sm" x="60" y="122" text-anchor="middle">Wrong</text><text class="sm" x="60" y="160" text-anchor="middle">server</text></g>
<g data-at="s2" data-fx="fade"><text class="sm" x="232" y="122" text-anchor="middle">Wrong</text><text class="sm" x="232" y="160" text-anchor="middle">server</text></g>
<g data-at="s3" data-fx="fade"><text class="sm" x="404" y="122" text-anchor="middle">Wrong</text><text class="sm" x="404" y="160" text-anchor="middle">source</text></g>
<g data-at="s3+0.9" data-fx="fade"><text class="sm" x="576" y="122" text-anchor="middle">Wrong</text><text class="sm" x="576" y="160" text-anchor="middle">source</text></g>
<g data-at="s3+1.8" data-fx="fade"><text class="sm" x="748" y="122" text-anchor="middle">Wrong</text><text class="sm" x="748" y="160" text-anchor="middle">source</text></g>
<g data-at="s6" data-fx="fade"><text class="sm" x="920" y="122" text-anchor="middle">Wrong</text><text class="sm" x="920" y="160" text-anchor="middle">server</text></g>
<g data-at="s7" data-fx="fade"><text class="sm" x="1092" y="122" text-anchor="middle">Wrong</text><text class="sm" x="1092" y="160" text-anchor="middle">source</text></g>
<g data-at="s8" data-fx="fade"><text class="sm" x="1264" y="122" text-anchor="middle">Wrong</text><text class="sm" x="1264" y="160" text-anchor="middle">source</text></g>
<g data-at="s9" data-fx="fade"><text class="sm" x="1436" y="122" text-anchor="middle">Wrong</text><text class="sm" x="1436" y="160" text-anchor="middle">source</text></g>
<text data-at="yes" data-fx="fade" data-hide="1" class="sm" x="1608" y="122" text-anchor="middle">Fits</text>
<text class="sm" x="60" y="34" text-anchor="middle">1</text>
<text class="sm" x="232" y="34" text-anchor="middle">2</text>
<text class="sm" x="404" y="34" text-anchor="middle">3</text>
<text class="sm" x="576" y="34" text-anchor="middle">4</text>
<text class="sm" x="748" y="34" text-anchor="middle">5</text>
<text class="sm" x="920" y="34" text-anchor="middle">6</text>
<text class="sm" x="1092" y="34" text-anchor="middle">7</text>
<text class="sm" x="1264" y="34" text-anchor="middle">8</text>
<text class="sm" x="1436" y="34" text-anchor="middle">9</text>
<text class="sm" x="1608" y="34" text-anchor="middle">10</text>
table tight
- @src From | <An ordinary internet address
- @dst To | <The application server, for remote desktop
- @res Result | <@yes! Permitted by rule 10
```

[both] So those two fail, as well. That leaves the second packet. [src] It comes from an ordinary internet address, [dst] and it wants remote desktop on the application server. You'd hope that nothing lets it through. Go down the list, and compare the source and the destination each time. [s1] Rule 1 goes to the web server. That's not it. [s2] Rule 2, the file server. No. [s3] Rules 3, 4, and 5 all start on the company's own side. [s6] Rule 6 does start on the internet, but it goes to the database. [s7] Rule 7 is the jump host again. [s8] Rule 8 has the right server, but only for the vendor. [s9] Rule 9 is the threat list, and this address isn't on it. [s10] And then there's rule 10, which takes anybody. [res] So the answer [yes] is, permitted by rule 10. Remote desktop on an internal server is open to the whole internet, and no rule's name tells you that. You only see it when you walk down the list.

## What you would report (report)

```screen
strip done 3 @tr Rules 1 and 10
# Seven findings, and they are not equal
buckets
- @g1 Open to the internet ;; Fix today
  - @g1a Rule 6: remove it
  - @g1b Rule 10: back to deny
- @g2 A weaker control ;; Fix soon
  - @g2a 3: turn the log on
  - @g2b 5: use the jump host
  - @g2c 7: no Telnet
  - @g2d 8: name the ports
- @g3 Does nothing ;; Easy to fix
  - @g3a Rule 9: move it up
--- @how
# Then ask how rule 10 stayed that way
[left 50]
list numbers
- @h1 Who approved the change?
- @h2 Was it meant to be temporary?
- @h3 Who checked afterward?
[right]
image one-line 4:3 ;; An auditor and a network engineer look at a long printed list, and the engineer points at the last line with one hand over their mouth
```

[tr] That's every cell. But in a real review, you'd also say what matters most. [g1] Two of the seven open the inside to the whole internet. [g1a] Take rule 6 out, [g1b] and set rule 10 back to deny, today. [g2] Four of them make a control weaker. [g2a] Turn on the log for rule 3. [g2b] Send the {IT|I T} staff through the jump host. [g2c] Replace Telnet with something encrypted, [g2d] and give the vendor only the ports it needs. [g3] And one does nothing. [g3a] Move rule 9 to the top. [how] Then go one step further, because a bad rule is usually a sign of something else. Rule 10 had a ticket. [h1] So who approved that change? [h2] Was it supposed to be temporary, and who was going to change it back? [h3] And in 59 days, did anybody check? A firewall rule is a change like any other, and it needs the same controls.

## The habits to keep (recap)

```screen
# Five habits for any list of rules
recap
- @r1 Put the names on a map | @r1b Then ask about each line
- @r2 Read the whole row | @r2b The log on rule 3
- @r3 Find the requirement first | @r3b Port 22 was allowed
- @r4 Read them in order | @r4b Rule 9 never ran
- @r5 Use the count as evidence | @r5b Zero hits in 90 days
```

Here's what to take to the next one. [r1] Put the names on a map, [r1b] and ask whether each line should be there. [r2] Read the whole row, [r2b] all the way to the log. [r3] Before you call something wrong, find the requirement, [r3b] because port 22 looked bad, and it was fine. [r4] Read the rules in order, the way the firewall does, [r4b] or you'll miss the one that never runs. [r5] And when there's a count, [r5b] use it. It's evidence that nobody had to write for you.

## Where to go next (outro)

That's one whole simulation, and at Harlow Brook, somebody does this review twice a year. [links] It's free on cpabear.com, along with others on security, and the full chapter. [next] In the next video, we'll look at a real breach, where one patch was missed, and the layers behind it didn't work. [date] See you there.
