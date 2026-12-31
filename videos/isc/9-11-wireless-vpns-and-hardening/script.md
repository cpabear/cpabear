---
number: 9.11
title: Wireless networks, VPNs, // and hardened machines
subtitle: Closing a network one opening at a time
bear: laptop
voice: Rob
spoken: shine
strip: Wireless | VPNs | Hardening | Allowlist
links: Security Mitigation: the chapter, practice questions, and a simulation
---

## Three openings past the firewall (hook)

```screen
# A perimeter firewall __@ti1 cannot close every opening__
[left 38]
image firewall-shield-wall 1:1 w=460
[right]
big Beyond the perimeter
list plain
- @air Wi-Fi signals __@b1 pass through walls__
- @rem Remote laptops cross __@b2 public networks__
- @srv New servers ship with __@b3 extra services__ on
- @all All three need __@b4* preventive controls__
--- @three
# __@ti2 Three layers__ that close a network step by step
cards h=210
- @c1 ![phone-tower] __@c1+0.2 Wireless security__ ;; WPA3, 802.1X, and // guest VLAN isolation
- @c2 ![two-key-encryption] __@c2+0.2 VPN tunnels__ ;; Encrypted links for // remote staff and branches
- @c3 ![servers] __@c3+0.2 Hardened machines__ ;; Baseline images, CIS rules, // and allowlisting
text @job Ask as an auditor: does each setting __@job+0.3* truly block__ intruders or only hide?
```

A perimeter firewall guards the main gate, but [ti1] it cannot close every opening on a modern network. [air] Wireless signals [b1] cross office walls into hallways and parking lots. [rem] Remote laptops travel across [b2] hotel and home networks every day. [srv] And brand-new servers arrive from vendors with [b3] extra services and default accounts switched on. [all] Every control we cover here is a [b4] preventive control: it closes an opening before an attack arrives. [three] We will lock down [ti2] three layers in order. [c1] First, wireless security: strong encryption, per-user sign-in, and guest isolation. [c2] Second, virtual private networks, or VPNs: encrypted tunnels for remote staff and branch offices, plus the split-tunnel trap. [c3] Third, system hardening and allowlisting: stripping unneeded services off new servers and denying unknown apps by default. [job] Throughout, separate controls that genuinely block intruders from shortcuts that only hide. [title] In this video, we secure [wifi] office Wi-Fi, spot [rogue] wireless traps and rogue access points, and configure [vpn] remote and site-to-site VPNs. Then we compare [split] split versus full tunneling, apply [hardening] system hardening and baseline images, and finish with [allowlist] allowlisting and endpoint defenses.

## WPA3, 802.1X, and guest VLANs (wifi)

```screen
strip 1
# Upgrade Wi-Fi from shared passwords to __@ti1 WPA3__
[left 38]
image phone-tower 1:1 w=460
[right]
big Polar Inc.'s office Wi-Fi
list plain
- @wep __@wep+0.2 WEP__: obsolete and __@w2=yellow broken__
- @wpa2 __@wpa2+0.2 WPA2__ with one shared password: // __@yr3=yellow three years__ of former staff know it
- @wpa3 __@wpa3+0.2* WPA3__: current, stronger // encryption standard
--- @auth
# Authenticate __@ti2 each person__, and isolate guests
buckets h=180
- @x1 ![zero-trust-keycard] __@x1+0.2* 802.1X authentication__
  - @x1a Each user or device signs in // to a __@x1a+0.2 central server__
  - @x1b Revoke access __@x1b+0.3 person by person__ // when staff leave
  - @x1c Certificates let laptops verify // the __@x1c+0.3 real office network__
- @gst ![keys] __@gst+0.2* Separate guest VLAN__
  - @g1 Visitors get internet access // on a __@g1+0.2 separate segment__
  - @g2 Blocked from reaching // __@g2+0.3 corporate servers__
  - @g3 Keeps infected guest devices // __@g3+0.3 off internal systems__
```

Follow Polar Inc. as it closes its network one layer at a time. Radio signals travel straight through walls, so someone parked outside Polar's office can probe its Wi-Fi. [ti1] Start with encryption. [wep] Wired Equivalent Privacy, or {WEP|wep}, is completely [w2] broken and obsolete. [wpa2] Polar runs {WPA2|W P A two} with one shared password unchanged for [yr3] three years, meaning every employee and contractor who left still knows it. [wpa3] Polar should upgrade to {WPA3|W P A three}, the current, stronger encryption standard. [auth] Better encryption still fails if hundreds of people share one password, so add [ti2] two more controls. [x1] First, {802.1X|eight oh two dot one X} authentication. [x1a] Every user or device authenticates individually to a central server before joining. [x1b] When someone leaves, IT revokes that one login without touching anyone else. [x1c] With certificates, each laptop also verifies it is joining Polar's real network. [gst] Second, a separate guest virtual local area network, or VLAN. [g1] Visitors get internet access on an isolated segment, [g2] blocked by firewall rules from corporate servers and accounting systems. [g3] Even an infected guest laptop stays safely off Polar's internal network.

## Obscurity traps and rogue access points (rogue)

```screen
# __@ti1 Hidden SSIDs and MAC filters__ add only obscurity
[left 38]
image dark-office 1:1 w=460
[right]
big What fails on the exam
list
- (x@ssid) @ssid __@ssid+0.2=yellow* Hidden SSID__: devices still // broadcast the name
- (x@mac) @mac __@mac+0.2=yellow* MAC address filtering__: // addresses are easily __@spf spoofed__
- (x@wall) @wall Moving access points inward: // shared password __@in2 still works__
--- @rog
strip done 1 @rctl WPA3 + 802.1X
# __@ti2 Rogue access points__ and evil twins bypass Wi-Fi
svg h=430
<building x="20" y="16" width="660" height="310" />
<text x="56" y="70" font-weight="500">Polar Inc. office</text>
<g data-at="corp" data-fx="fade"><icon name="wifi" x="210" y="114" size="58" class="green" /><text x="210" y="212" text-anchor="middle" class="sm">Official AP</text><text x="210" y="250" text-anchor="middle" class="ax sm">802.1X cert</text></g>
<g data-at="rap" data-fx="fade"><icon name="radio" x="500" y="114" size="58" /><text x="500" y="212" text-anchor="middle" class="sm" hl="rap">Rogue AP</text><text x="500" y="250" text-anchor="middle" class="ax sm">Unapproved jack</text></g>
<g data-at="ev" data-fx="fade"><icon name="wifi" x="1160" y="114" size="58" /><text x="1160" y="212" text-anchor="middle" class="sm" hl="ev">Evil twin</text><text x="1160" y="250" text-anchor="middle" class="ax sm">Outside, same SSID</text></g>
<road y="144" from="720" to="1040" data-at="ev" />
<arrow x="20" y="346" width="1540" height="76" class="green" data-at="rctl" text="Stop both ;; Port security & wireless IDS spot rogue APs; 802.1X certs beat evil twins" />
```

Now watch the wireless shortcuts the exam loves to test. Polar's administrator suggests two quick fixes on the old {WPA2|W P A two} network. [ti1] Both add thin obscurity, not real protection. [ssid] First, hiding the network name, or {SSID|S S I D}. Configured laptops still call out the hidden {SSID|S S I D}, so an attacker spots it right away. [mac] Second, Media Access Control, or {MAC|mack}, address filtering, which lists approved device addresses. Attackers easily copy an approved address and [spf] spoof it, and registering visitor devices only adds paperwork. [wall] Even moving access points away from exterior walls fails if anyone within range who knows the shared password [in2] can still connect. [rog] Wireless networks also face [ti2] two unauthorized access point threats. [corp] Polar's official access points run {802.1X|eight oh two dot one X} certificates. [rap] A rogue access point is an unapproved router plugged straight into an office wall jack, opening an unmonitored back door. [ev] An evil twin sits outside broadcasting Polar's {SSID|S S I D} to intercept laptops. [rctl] Switch port security and wireless intrusion detection, or IDS, catch rogue devices inside, while {802.1X|eight oh two dot one X} certificates stop laptops from trusting an evil twin.

## VPN tunnels: remote and site-to-site (vpn)

```screen
strip 2
# A __@ti1 VPN__ builds an encrypted tunnel across public links
[left 42]
image two-key-encryption 3:2 w=520
[right]
big Virtual Private Network (VPN)
list plain
- @enc Strong encryption: __@ipsec* IPsec__ or __@tls* TLS__
- @mfa __@mfa+0.2* MFA__ required on every VPN sign-in
- @off __@off+0.2* Revoke promptly__ when staff // or contractors leave
--- @kinds
# __@ti2 Two VPN designs__ for two different jobs
cards h=220
- @rem ![laptop] __@rem+0.2* Remote access VPN__ ;; One employee from // home or a hotel
- @s2s ![office] __@s2s+0.2* Site-to-site VPN__ ;; Whole branch office // linked to headquarters
text @br Opening a 30-person branch? Use a __@br+0.3* site-to-site VPN__, not 30 manual clients
```

Next, secure traffic crossing the public internet. [ti1] A virtual private network, or VPN, creates an encrypted tunnel across an untrusted network so outsiders see only scrambled packets. [enc] Strong VPN security rests on three rules. First, use strong encryption protocols: [ipsec] Internet Protocol Security, or {IPsec|I P sec}, or [tls] Transport Layer Security, or TLS. [mfa] Second, require multi-factor authentication, or MFA, on every login so a phished password never opens a tunnel. [off] Third, revoke VPN access immediately when an employee or contractor leaves, closing a classic insider gap. [kinds] Distinguish [ti2] two VPN designs on the exam. [rem] A remote access VPN installs client software on one laptop or phone so an employee working from home or a hotel reaches headquarters safely. [s2s] A site-to-site VPN runs between network gateways, linking two entire offices continuously across the internet. [br] So when Polar opens a branch office for 30 employees who use headquarters' accounting system all day, deploy a site-to-site VPN rather than asking 30 people to connect manually every morning.

## Split tunnel vs. full tunnel (split)

```screen
# __@ti1 Split tunneling__ lets web browsing skip corporate defenses
svg h=430
<text x="0" y="30" font-weight="500" data-at="full">Full tunnel: all traffic flows through Polar Inc.'s VPN</text>
<g data-at="full" data-fx="fade"><icon name="laptop" x="95" y="64" size="56" class="green" /><text x="95" y="152" text-anchor="middle" class="sm">Remote laptop</text></g>
<road y="92" from="210" to="740" class="green" data-at="f1" />
<g data-at="f1" data-fx="fade"><icon name="shield" x="860" y="64" size="56" class="green" /><text x="860" y="152" text-anchor="middle" class="sm">Polar Inc. VPN</text><text x="860" y="188" text-anchor="middle" class="ax sm">Filter + IPS</text></g>
<road y="92" from="980" to="1380" class="green" data-at="f2" />
<g data-at="f2" data-fx="fade"><icon name="database" x="1475" y="64" size="56" /><text x="1475" y="152" text-anchor="middle" class="sm">ERP & web</text></g>
<wave y="218" data-at="sp" />
<text x="0" y="272" font-weight="500" data-at="sp">Split tunnel: corporate stays in tunnel; browsing goes direct</text>
<g data-at="sp" data-fx="fade"><icon name="laptop" x="95" y="314" size="56" /><text x="95" y="402" text-anchor="middle" class="sm">Remote laptop</text></g>
<road y="316" from="220" to="740" class="green" data-at="sp1" />
<g data-at="sp1" data-fx="fade"><icon name="server" x="860" y="286" size="52" class="green" /><text x="1035" y="324" class="sm">Corporate tunnel</text></g>
<road y="384" from="220" to="740" data-at="sp2" />
<g data-at="sp2" data-fx="fade"><icon name="alert-triangle" x="860" y="356" size="52" /><text x="1035" y="394" class="sm" hl="sp2">Direct open web</text></g>
--- @cmp
strip done 2 @comp Compensate on device
# Comparing __@ti2 full tunnel__ and __@ti3 split tunnel__
table tight Feature | Full tunnel | Split tunnel
- @t1 Corporate data | __@t1a Encrypted in tunnel__ | __@t1b Encrypted in tunnel__
- @t2 Web browsing | Checked by web filter // & IPS | __@t2b=yellow* Bypasses corporate__ // __@t2c=yellow network defenses__
- @t3 Trade-off | Uses more VPN // bandwidth | Saves bandwidth; // __@t4b=yellow malware rides tunnel in__
text @comp If split tunneling is allowed, compensate with __@comp+0.3* EDR and a host-based firewall__
```

Now watch the favorite VPN trap: [ti1] split tunneling. Compare two ways to route a remote laptop. [full] Under a full tunnel, every packet enters the encrypted tunnel. [f1] Both corporate traffic and general web browsing pass through Polar's VPN gateway, web filters, and intrusion prevention system, or IPS, [f2] before reaching ERP servers or websites. [sp] Under a split tunnel, the paths fork right at the laptop. [sp1] Corporate traffic still travels encrypted inside the tunnel, [sp2] while all other web browsing goes directly to the open internet. [cmp] Put [ti2] full tunnel and [ti3] split tunnel side by side. [t1] Notice what is not the problem: [t1a] in both designs, [t1b] corporate data stays encrypted inside the tunnel. [t2] The danger is general web browsing: under split tunneling, browsing [t2b] completely bypasses [t2c] Polar's web filters, IPS, and monitoring. [t3] Companies allow split tunneling to save bandwidth, but if a laptop picks up malware on an unfiltered website, [t4b] it can carry that infection straight through the open tunnel into Polar's network. [comp] When split tunneling is permitted, compensate with controls on the laptop itself: endpoint detection and response, or {EDR|E D R}, and a host-based firewall.

## Hardening servers before launch (hardening)

```screen
strip 3
# __@ti1 System hardening__ strips away everything unneeded
[left 34]
image servers 1:1 w=420
[right]
doc Polar Inc. ;; New portal server checklist
- @h1 (hl@h1) Unused ports | Disable file sharing & RDP
- @h2 (hl@h2) Default logins | Remove default accounts
- @h3 (hl@h3) Extra apps | Uninstall; restrict admin
- @h4 (hl@h4) Logs & patches | Enable logs; patch first
--- @base
strip done 3 @cis CIS Benchmarks
# Build servers from a __@ti2 hardened baseline image__
[left 42]
image cicd-release-gate 3:2 w=520
[right]
big Standardized, not configured by hand
list plain
- @img Deploy from one __@img+0.3* hardened golden image__
- @cis Follow a secure standard such as // the __@cis+0.3* CIS Benchmarks__
- @not Not hardening: IDS __@n1 detects__, // second server adds __@n2 availability__, // encrypted backups protect __@n3 data at rest__
```

Move from the network to the machines themselves. Suppose Polar unboxes a new web server for its customer portal. From the vendor, file sharing, remote desktop, sample apps, and default accounts are all switched on. [ti1] System hardening shrinks a system's attack surface by removing everything it does not need before it ever joins production. Walk down Polar's pre-launch checklist. [h1] Disable unused services and close open ports like file sharing and remote desktop, or {RDP|R D P}. [h2] Remove default accounts and change every factory password. [h3] Uninstall unneeded software and restrict administrator rights. [h4] Turn on security logging and apply current patches. [base] Doing this manually on dozens of servers invites mistakes. [img] Instead, Polar deploys every new server from one [ti2] hardened baseline image already stripped and patched. [cis] IT matches that image to a recognized secure configuration guide like the Center for Internet Security Benchmarks, or CIS Benchmarks. [not] Watch the exam distinction: hardening shrinks attack surface before launch. Adding an IDS [n1] detects traffic, adding a backup server improves [n2] availability, and encrypting backups protects [n3] data at rest. All useful controls, but none of them is system hardening.

## Allowlisting and endpoint hardening (allowlist)

```screen
strip 4
# __@ti1 Allowlisting__ blocks unknown malware by default
[left 38]
image shield 1:1 w=460
[right]
big Default deny vs. default allow
list plain
- @deny __@deny+0.2 Denylisting__: blocks known bad, // lets __@d2=yellow everything else run__
- @miss Misses __@m2=yellow brand-new ransomware__ // with no signature yet
- @allw __@allw+0.2* Allowlisting__: runs only approved apps; // __@def* unknown apps denied__
--- @endp
strip done 4 @ep Five endpoint controls
# Five __@ti2 endpoint controls__ for laptops on the road
table tight Endpoint control | Main job
- @e1 __@e1+0.2* Host-based firewall__ | Blocks unwanted __@e1b incoming connections__ on hotel Wi-Fi
- @e2 __@e2+0.2* Application allowlisting__ | Stops unapproved or __@e2b brand-new programs__
- @e3 __@e3+0.2* EDR__ | Monitors __@e3b behavior live__ and responds automatically
- @e4 __@e4+0.2* Device encryption__ | Protects stored files if laptop is __@e4b lost or stolen__
- @e5 __@e5+0.2* MDM__ | Enforces settings and __@e5b remote wipe__ on phones
```

One last preventive control locks down what can execute on hardened machines: [ti1] allowlisting, also called whitelisting. [deny] Traditional antivirus relies on denylisting: it blocks known-bad signatures and lets [d2] everything else run. [miss] When [m2] brand-new ransomware arrives before any vendor catalogs it, a denylist lets it run. [allw] Application allowlisting flips the default: IT approves a set of trusted programs, and [def] anything else is denied by default, stopping malware nobody has ever seen. [endp] Finish by keeping all [ep] five [ti2] endpoint controls distinct for Polar's traveling sales laptops. [e1] If a laptop on hotel Wi-Fi already has encryption and antivirus and now needs IT rules that block [e1b] incoming connections from strangers on that network, that is a host-based firewall. [e2] Stopping [e2b] unknown or unapproved software from executing is application allowlisting. [e3] Watching [e3b] live suspicious behavior and isolating the endpoint automatically is {EDR|E D R}. [e4] Protecting stored files if a laptop is [e4b] lost or stolen is full-disk device encryption. [e5] And enforcing passcodes, updates, and [e5b] remote wipe on mobile devices is mobile device management, or {MDM|M D M}.

## Closing every opening on one screen (recap)

```screen
# Wireless, VPNs, and hardening, layer by layer
recap
- @r1 :wifi: Office Wi-Fi | @r1b __@z1* WPA3__, __@z1b* 802.1X__ per user, and guest VLAN
- @r2 :ban: Obscurity traps | @r2b Hidden __@z2=yellow* SSIDs__ & __@z2b=yellow* MAC filters__ fail
- @r3 :lock: VPN tunnels | @r3b __@z3* IPsec__ or __@z3b TLS__ with MFA; site-to-site branches
- @r4 :git-branch: Split tunnel | @r4b Browsing __@z4=yellow* skips web filters & IPS__
- @r5 :server: Hardening | @r5b Strip unused ports; use __@z5* CIS baseline images__
- @r6 :shield: Endpoints | @r6b __@z6* Allowlisting__, host firewall, EDR, encryption, MDM
```

Here is the whole network closed on one screen. [r1] On office Wi-Fi, [r1b] pair [z1] {WPA3|W P A three} with [z1b] {802.1X|eight oh two dot one X} per-user authentication and an isolated guest VLAN. [r2] Never rely on [r2b] hidden [z2] {SSIDs|S S I Ds} or [z2b] {MAC|mack} filters, which attackers bypass easily. [r3] Across public links, [r3b] build VPN tunnels with [z3] {IPsec|I P sec} or [z3b] TLS plus MFA, using site-to-site tunnels for branch offices. [r4] Watch split tunneling: [r4b] direct browsing [z4] skips corporate web filters and IPS unless device controls travel with the laptop. [r5] Before servers go live, [r5b] strip unused ports, services, and defaults using [z5] CIS Benchmarks baseline images. [r6] And lock down endpoints with [r6b] [z6] allowlisting by default, host-based firewalls, {EDR|E D R}, device encryption, and {MDM|M D M}.

## Where to go next (outro)

Every control we covered tries to stop intruders at the door. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on security mitigation. [next] In the next video, we watch what happens when someone gets past those doors: intrusion detection, intrusion prevention, SIEM correlation, and reading a real attack from the logs. [date] See you there.
