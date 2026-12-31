---
uid: isc-mitigation
description: "Firewalls, access controls, zero trust, least privilege, and vulnerability management. Free ISC chapter with practice questions."
---

# Security Mitigation

<Picture name="siem-log-radar" />

The previous chapter described who attacks and how. This one describes the defenses. No single control stops every attack, so organizations combine people, processes, and technology in layers, each designed to **prevent, detect, or correct** a security event. A CPA evaluating a security program needs to know what each control does, which threat it answers, and whether it fits the situation.

The chapter starts with protecting networks and remote access, then vulnerability management, layered security, and the core access principles (least privilege, zero trust, allowlisting, and need to know). It covers acceptable use policies and how COSO's frameworks apply to cyber risk, then classifies controls as preventive, detective, or corrective. It ends with identification, authentication, authorization, and managing access over time. Encryption, which appears in many of these layers, is explained in the [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) chapter. Many exam questions here are Application-level: given a scenario, choose the right control, authentication method, or authorization model.

---

## Protecting Networks and Remote Access {/* #protecting-networks-and-remote-access */}

### Segmentation and Isolation {/* #segmentation-and-isolation */}

**Network segmentation** divides a network into smaller zones, each with its own access rules. If an attacker gets into one zone, segmentation keeps them from moving freely to the others (lateral movement).

| Technique | Description | Example |
|---|---|---|
| **VLANs** | Virtual LANs separate traffic logically on the same physical network | Accounting systems on one VLAN, guest Wi-Fi on another |
| **DMZ (demilitarized zone)** | A perimeter network between the internet and the internal network for public-facing services | Web servers in the DMZ, database servers inside |
| **Air gap** | Complete physical isolation from other networks | Highly sensitive industrial control systems |
| **Microsegmentation** | Fine-grained segmentation around individual workloads, common in cloud environments | Each virtual machine or container with its own security policy |

**Example:** **Kingfisher Industries** separates its finance systems from the network on its manufacturing floor. When malware infects a machine on the factory network, segmentation keeps it from spreading to the systems that hold financial data.

```drawing
# Network segmentation: flat network blast radius vs. DMZ, VLANs, and zero trust
text: Side-by-side comparison of a flat network and a segmented network. On the left, a flat network lets one compromised host (such as a factory workstation or public web server) move laterally directly to the Finance ERP, Customer Database, and Payroll servers. On the right, a segmented network isolates public-facing web servers in a DMZ behind a firewall, separates Finance and Factory systems on distinct VLANs, and applies microsegmentation and zero trust verification so a compromised machine in one zone cannot reach sensitive data in another.
svg h=556
<rect x="4" y="4" width="796" height="544" rx="14" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="54" font-weight="500">Flat network: wide blast radius</text>
<text class="ax sm" x="32" y="94">One compromised device reaches every system</text>
<rect x="212" y="128" width="380" height="86" rx="10" fill="var(--page)" stroke="var(--red)" stroke-width="4" />
<text class="sm" x="402" y="166" text-anchor="middle" font-weight="500" fill="var(--red)">Compromised host</text>
<text class="ax sm" x="402" y="200" text-anchor="middle">Factory PC or web server</text>
<path d="M310 218L150 302M152 284L150 302L168 300" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M402 218V302M390 288L402 302L414 288" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M494 218L654 302M636 300L654 302L652 284" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="32" y="312" width="230" height="114" rx="10" fill="var(--page)" stroke="var(--red)" stroke-width="3" />
<text class="sm" x="147" y="362" text-anchor="middle" font-weight="500">Finance ERP</text>
<text class="sm" x="147" y="402" text-anchor="middle" fill="var(--red)">Exposed</text>
<rect x="287" y="312" width="230" height="114" rx="10" fill="var(--page)" stroke="var(--red)" stroke-width="3" />
<text class="sm" x="402" y="362" text-anchor="middle" font-weight="500">Customer DB</text>
<text class="sm" x="402" y="402" text-anchor="middle" fill="var(--red)">Exposed</text>
<rect x="542" y="312" width="230" height="114" rx="10" fill="var(--page)" stroke="var(--red)" stroke-width="3" />
<text class="sm" x="657" y="362" text-anchor="middle" font-weight="500">Payroll</text>
<text class="sm" x="657" y="402" text-anchor="middle" fill="var(--red)">Exposed</text>
<text class="ax sm" x="32" y="502">No internal boundaries to stop lateral movement</text>
<rect x="832" y="4" width="844" height="544" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="860" y="54" font-weight="500">Segmented: DMZ, VLANs, zero trust</text>
<text class="sm" x="860" y="94" fill="var(--on-tint)">Breach stays trapped in one isolated zone</text>
<rect x="860" y="132" width="224" height="294" rx="10" fill="var(--page)" stroke="var(--red)" stroke-width="4" />
<text class="sm" x="972" y="182" text-anchor="middle" font-weight="500">DMZ</text>
<text class="ax sm" x="972" y="226" text-anchor="middle">Public web</text>
<text class="ax sm" x="972" y="264" text-anchor="middle">server</text>
<text class="sm" x="972" y="352" text-anchor="middle" fill="var(--red)" font-weight="500">Contained</text>
<text class="ax sm" x="972" y="390" text-anchor="middle">here only</text>
<path d="M1114 132V426" stroke="var(--green)" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" />
<rect x="1144" y="132" width="244" height="136" rx="10" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="1266" y="188" text-anchor="middle" font-weight="500">Finance VLAN</text>
<text class="sm" x="1266" y="232" text-anchor="middle" fill="var(--green-text)">ERP + Database</text>
<rect x="1144" y="290" width="244" height="136" rx="10" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="1266" y="346" text-anchor="middle" font-weight="500">Factory VLAN</text>
<text class="ax sm" x="1266" y="390" text-anchor="middle">Isolated devices</text>
<rect x="1410" y="132" width="238" height="294" rx="10" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="1529" y="188" text-anchor="middle" font-weight="500">Zero trust</text>
<text class="ax sm" x="1529" y="238" text-anchor="middle">Micro-</text>
<text class="ax sm" x="1529" y="276" text-anchor="middle">segmentation</text>
<text class="sm" x="1529" y="348" text-anchor="middle" fill="var(--green-text)">Verify every</text>
<text class="sm" x="1529" y="388" text-anchor="middle" fill="var(--green-text)">request</text>
<text class="sm" x="860" y="502" font-weight="500">Firewalls and VLAN rules block lateral movement</text>
[phone]
svg h=900 w=760
<rect x="4" y="4" width="752" height="360" rx="14" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="54" font-weight="500">Flat network: wide blast radius</text>
<rect x="28" y="84" width="704" height="72" rx="8" fill="var(--page)" stroke="var(--red)" stroke-width="4" />
<text class="sm" x="380" y="130" text-anchor="middle" font-weight="500" fill="var(--red)">Compromised host (factory or web)</text>
<path d="M380 162V208M368 194L380 208L392 194" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="28" y="218" width="704" height="76" rx="8" fill="var(--page)" stroke="var(--red)" stroke-width="3" />
<text class="sm" x="380" y="266" text-anchor="middle">Reaches Finance, Database, Payroll directly</text>
<text class="ax sm" x="28" y="338">No boundaries stop lateral movement</text>
<rect x="4" y="390" width="752" height="502" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="440" font-weight="500">Segmented: DMZ, VLANs, zero trust</text>
<rect x="28" y="472" width="704" height="86" rx="8" fill="var(--page)" stroke="var(--red)" stroke-width="3" />
<text class="sm" x="50" y="526"><tspan font-weight="500">DMZ:</tspan> public web server (breach trapped)</text>
<path d="M28 584H732" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 10" />
<rect x="28" y="610" width="704" height="86" rx="8" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="50" y="664"><tspan font-weight="500">VLANs:</tspan> Finance isolated from Factory</text>
<rect x="28" y="716" width="704" height="86" rx="8" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="50" y="770"><tspan font-weight="500">Zero trust:</tspan> verify every workload request</text>
<text class="sm" x="28" y="862" fill="var(--on-tint)" font-weight="500">Limits damage to a single zone</text>
```

<MultipleChoice id="MCQ-ISC-00466">

Bear Co. is launching a customer ordering website. The web server must accept connections from anyone on the internet, and it reads from a database server that holds customer and order data. Bear wants to limit the damage if an attacker takes control of the web server. Where should Bear place the web server and the database server, respectively?

- Internal network; internal network
  > With the web server on the internal network, internet traffic has to be let into the internal network, and an attacker who takes over the web server is already inside, next to the database.
- DMZ; DMZ
  > The DMZ is for services the public must reach. The database server needs to talk only to the web server, so putting it in the DMZ exposes customer data to the same risks as the web server.
- [o] DMZ; internal network
  > A public-facing web server belongs in the DMZ, a perimeter network between the internet and the internal network. The database stays inside, so an attacker who takes over the web server still has to get past another firewall to reach the data.
- Air-gapped network; internal network
  > An air gap is complete physical isolation from other networks. An air-gapped web server could not accept connections from the internet at all.

A DMZ (demilitarized zone) is a separate network segment for services the public must reach, such as web and email servers. Firewalls let internet traffic reach only the DMZ and let the web server reach the internal database only through the connection it needs. If the web server is compromised, segmentation keeps the attacker from moving freely to the systems that hold the data, which is why the database server stays on the internal network.

</MultipleChoice>

### Virtual Private Networks (VPNs) {/* #virtual-private-networks-vpns */}

<Picture name="firewall-shield-wall" />

A **virtual private network (VPN)** creates an encrypted tunnel across a public network, usually the internet. A **remote access VPN** connects an individual user, such as an employee working from home, to the organization's network. A **site-to-site VPN** connects two whole networks, such as headquarters and a branch office. VPN security depends on strong encryption protocols (such as IPsec or TLS), multi-factor authentication for every VPN login, prompt removal of departed users, and attention to **split tunneling**, a setting that lets a connected device reach the internet directly instead of through the corporate network, bypassing corporate defenses.

<MultipleChoice id="MCQ-ISC-00467">

Kingfisher Industries sets its remote access VPN, which uses TLS and requires multi-factor authentication, so that only employees' traffic to corporate systems goes through the encrypted tunnel. Their other web browsing goes straight to the internet. Which of the following risks does this configuration create?

- Corporate data crosses the internet without encryption
  > Traffic bound for corporate systems still goes through the encrypted tunnel. Only the employees' other browsing leaves the tunnel.
- [o] Web browsing bypasses the corporate network's defenses
  > This is split tunneling. Browsing that goes straight to the internet skips the corporate web filtering and monitoring, so a laptop infected while browsing can then carry the malware through the tunnel into the network.
- Former employees keep their VPN access after they leave
  > Removing departed users is a separate VPN control. The routing setting does not affect who can log in.
- A stolen password alone is enough to log in to the VPN
  > The VPN requires multi-factor authentication, so a password alone is not enough. The routing setting does not change that.

The setting described is split tunneling: a connected device reaches the internet directly instead of through the corporate network. It saves bandwidth, but the traffic that leaves the tunnel never passes through the organization's web filters, intrusion prevention, or monitoring, even though the same device is connected to the corporate network at the same time. Organizations that allow it usually compensate with endpoint protections that travel with the device; otherwise, they send all traffic through the tunnel.

</MultipleChoice>

### Wireless Network Security {/* #wireless-network-security */}

Wireless signals pass through walls, so wireless networks need extra protection:

- **Strong encryption**, preferably WPA3, the current standard, which replaces the weaker WPA2.
- **802.1X authentication**, which requires each user or device to authenticate to a central server before joining the network.
- **Separate guest networks**, which keep visitors off the corporate network.
- **Hidden network names (SSIDs)** and **MAC address filtering**, which add a little obscurity but are easily defeated (device addresses can be spoofed), so they should never be the main control.

<MultipleChoice id="MCQ-ISC-00468">

Polar Inc.'s office Wi-Fi uses WPA2 with one shared password that has not changed in three years. To tighten security, the network administrator hides the network name (SSID) and turns on MAC address filtering so that only registered devices can connect. A consultant says these steps add little. Which of the following changes would most improve the security of Polar's wireless network?

- [o] Using WPA3 with 802.1X authentication of each user
  > WPA3 is the current, stronger encryption standard, and 802.1X makes each user or device authenticate to a central server, so access no longer depends on one shared password and can be removed person by person.
- Hiding the name of the guest network as well
  > A hidden network name is easy to discover, because devices that connect still send it. It adds obscurity, not protection.
- Registering the MAC address of every visitor's laptop and phone
  > MAC address filtering is easily defeated, because an attacker can copy a registered device's address. More registrations add administration, not security.
- Moving the access points away from the building's outside walls
  > This reduces how far the signal reaches outside, but anyone within range who knows the shared password can still connect.

Hidden network names and MAC address filtering add a little obscurity but are easily defeated, so they should never be the main wireless control. Polar's real weaknesses are an older encryption standard and a single password known to everyone who has worked there in three years. Moving to WPA3 and requiring 802.1X authentication fixes both: traffic is better protected, and each person's access can be granted and revoked individually. A separate guest network then keeps visitors off the corporate network.

</MultipleChoice>

### Endpoint Security {/* #endpoint-security */}

**Endpoint security** protects the individual devices (laptops, desktops, phones, and servers) that connect to the network:

| Control | Purpose |
|---|---|
| **Endpoint detection and response (EDR)** | Monitors devices continuously for suspicious behavior and can respond automatically |
| **Antivirus and anti-malware** | Detects and removes malicious software using signatures and behavior analysis |
| **Host-based firewall** | Controls the traffic into and out of the individual device |
| **Device encryption** | Protects stored data if the device is lost or stolen |
| **Mobile device management (MDM)** | Enforces security settings on mobile devices and allows remote wipe |

<MultipleChoice id="MCQ-ISC-00469">

Polar Inc.'s sales laptops, often used on hotel and airport Wi-Fi, have antivirus software and full-disk encryption. Polar wants each laptop itself to refuse incoming connections from other devices, by rules that IT sets, wherever it is connected. Which of the following endpoint controls meets this need?

- Device encryption
  > Encryption protects the data stored on a laptop if it is lost or stolen. Polar already has it, and it does nothing about connections reaching a running laptop.
- Endpoint detection and response (EDR)
  > EDR watches a device continuously for suspicious behavior and responds to what it finds. It does not decide, by rule, which network connections may reach the laptop.
- [o] Host-based firewall
  > A host-based firewall controls the traffic into and out of the individual device, so it applies IT's rules on any network the laptop joins.
- Antivirus and anti-malware software
  > Antivirus detects and removes malicious software already on the device. It does not filter incoming network connections.

Endpoint security protects each device on its own, which matters most when the device leaves the protection of the corporate network. Each control has its own job: encryption protects stored data, antivirus removes malware, EDR watches for suspicious behavior and responds, and a host-based firewall controls the traffic into and out of the device. Only the host-based firewall blocks incoming connections by rule, so it is the control that protects a laptop on a hotel's network.

</MultipleChoice>

### System Hardening {/* #system-hardening */}

**System hardening** shrinks a system's attack surface by removing everything it does not need: disabling unused services and ports, removing default accounts and changing default passwords, uninstalling unneeded software, restricting administrator rights, turning on logging, and applying a secure configuration baseline such as the CIS Benchmarks.

**Example:** **Polar Inc.** builds every new server from a hardened image that disables non-essential services, removes default accounts, and applies current patches before the server is connected to the production network.

<MultipleChoice id="MCQ-ISC-00470">

Grizzly Inc. is preparing a new web server for its customer portal. The server arrived from the vendor with file-sharing and remote-desktop services turned on and several network ports open that the portal never uses. Before connecting the server to the production network, Grizzly's IT team considers four steps. Which of the following steps is an example of system hardening?

- [o] Disabling services and ports the server does not use
  > Hardening shrinks a system's attack surface by removing what it does not need, and unused services and open ports are ways in that the portal does not require.
- Installing an intrusion detection system on the server's segment
  > An IDS watches traffic and raises alerts about suspicious activity. It is a detective control that watches the attack surface rather than shrinking it.
- Adding a second server so the website stays available during outages
  > Redundancy keeps the portal running if one server fails. It adds another server to protect rather than removing anything from this one.
- Encrypting the backups the server writes each night
  > Encrypting backups protects the data in them. It does not change what the running server exposes to an attacker.

System hardening removes everything a system does not need: unused services and ports, default accounts and passwords, unneeded software, and excess administrator rights. It also turns on logging and applies a secure configuration baseline, such as the CIS Benchmarks. Each item removed is one less way for an attacker to get in. The other steps are sound controls of other kinds: an IDS detects, a second server supports availability, and encrypted backups protect data at rest.

</MultipleChoice>

### Intrusion Detection and Prevention {/* #intrusion-detection-and-prevention */}

| Feature | Intrusion Detection System (IDS) | Intrusion Prevention System (IPS) |
|---|---|---|
| **What it does** | Detects suspicious activity and raises an alert | Detects suspicious activity and **blocks** it |
| **Placement** | Passive: watches a copy of the traffic | Inline: sits directly in the traffic path |
| **Response** | Alerts people to investigate | Drops or blocks the traffic automatically |
| **Main risk** | Alerts that no one acts on in time | Blocking legitimate traffic (false positives) |

<Picture name="three-gates" />

Both can use **signature-based detection**, which compares traffic with known attack patterns and works well against known threats, and **anomaly-based detection**, which learns normal behavior and flags departures from it, catching some new (zero-day) attacks at the cost of more false positives.

:::tip[Exam Tip]

An IDS **detects and alerts**, so it is a detective control. An IPS **detects and blocks**, so it is a preventive control. If a question asks which control would stop an attack in progress, the answer is the IPS; if it asks which would notify the security team, the answer is the IDS.

:::

<MultipleChoice id="MCQ-ISC-00471">

Kingfisher Industries wants a device in the path of traffic entering its network that automatically drops traffic matching known attack signatures, even if it sometimes blocks legitimate traffic. Should it install an intrusion detection system (IDS) or an intrusion prevention system (IPS), and how is that device primarily classified, respectively?

- IDS; detective control
  > An IDS is detective, but it watches a copy of the traffic and only raises alerts. It cannot drop traffic before it reaches the servers.
- IDS; preventive control
  > An IDS detects and alerts; it does not block anything. It neither meets Kingfisher's requirement nor counts as a preventive control.
- IPS; detective control
  > An IPS does detect attacks, but because it blocks them before they reach the servers, its primary classification is preventive.
- [o] IPS; preventive control
  > An IPS sits inline and automatically blocks traffic that matches attack signatures, stopping the attack before it succeeds, which makes it a preventive control.

An IDS is passive: it watches a copy of the traffic and alerts people to investigate, so it is a detective control. An IPS is inline: it detects suspicious traffic and blocks it automatically, so it is a preventive control. The price of automatic blocking is the risk of false positives that stop legitimate traffic, which Kingfisher has accepted.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00472">

Kodiak Corp.'s intrusion detection system (IDS) relies only on signature-based detection, with daily signature updates. Attackers in its industry are using zero-day techniques that have no signatures yet, and Kodiak will accept more false alarms to catch them. Which of the following changes best addresses the concern?

- Updating the signature database every hour instead of daily
  > More frequent updates add signatures sooner, but a zero-day attack has no signature yet, however often the database is updated.
- Replacing the IDS with an inline IPS that uses the same signatures
  > An IPS can block what it detects, but with the same signatures it still detects only known attacks.
- [o] Adding anomaly-based detection to the IDS
  > Anomaly-based detection learns normal behavior and flags departures from it, so it can catch some new attacks that no signature describes, at the cost of more false positives.
- Adding a second sensor that uses the same signatures
  > A second sensor watches more of the network, but with the same signatures it misses the same new attacks.

Signature-based detection compares traffic with known attack patterns. It works well against known threats and produces few false alarms, but it cannot recognize an attack no one has described yet. Anomaly-based detection learns what normal traffic looks like and flags departures from it, which catches some zero-day attacks but also flags unusual legitimate activity. Kodiak has accepted that trade-off, so adding anomaly-based detection is the change that addresses new attacks.

</MultipleChoice>

### Firewall Types {/* #firewall-types */}

A **firewall** allows or blocks traffic between networks according to rules, and nearly every layer of a network's defenses uses one. Firewalls differ in how much of the traffic they examine:

| Type | What It Examines | Strength and Limit |
|---|---|---|
| **Packet-filtering** | Each packet's header (source and destination address, port, protocol), one packet at a time | Fast and simple, but keeps no record of connections and does not read content |
| **Stateful inspection** | Headers plus the state of each connection | Can admit replies to connections started from inside while refusing unsolicited traffic; still does not read content |
| **Application-level (proxy)** | The content of traffic for specific applications, which it relays on the user's behalf | Can block malicious content, but is slower |
| **Next-generation (NGFW)** | Stateful inspection plus awareness of applications and users, usually with intrusion prevention built in | Combines several layers in one device |
| **Web application firewall (WAF)** | The web requests sent to a particular application | Blocks attacks such as SQL injection and cross-site scripting that a network firewall lets through |

<Picture name="shield" />

Whatever the type, a sound rule set ends by denying anything not explicitly allowed, the same default-deny idea as allowlisting, described later in this chapter.

**Example:** **Bear Co.**'s ordering website must accept web traffic from anyone, so its network firewall leaves the web server's port open. An attacker who types database commands into the order form sends ordinary-looking web traffic through that open port, and the network firewall passes it. A WAF, which reads the content of each request, can recognize the attack and block it.

```drawing
# IDS vs. IPS traffic placement and top-down firewall rule evaluation
text: Two-panel network defense diagram. On the left, an IDS sits passively off to the side watching a copy of network traffic and alerting staff (a detective control), whereas an IPS sits inline in the traffic path and drops malicious packets automatically before they reach the server (a preventive control). On the right, a firewall evaluates its rule table from top to bottom and applies the first rule that matches (allowing HTTPS 443 to the DMZ web server, allowing database traffic only from the web server, denying Guest Wi-Fi to Finance), ending with an implicit deny-all rule that drops anything not explicitly allowed. A note adds that a WAF inspects web request content to block SQL injection inside allowed port 443 traffic.
svg h=592
<rect x="4" y="4" width="812" height="278" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="54" font-weight="500">IDS: passive (detective)</text>
<rect x="32" y="88" width="190" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="127" y="133" text-anchor="middle">Traffic</text>
<path d="M226 122H570M556 110L570 122L556 134" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="578" y="88" width="206" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="681" y="133" text-anchor="middle">Server</text>
<path d="M398 122V188M386 174L398 188L410 174" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" />
<rect x="276" y="196" width="244" height="64" rx="8" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="398" y="239" text-anchor="middle" font-weight="500">IDS alerts SOC</text>
<text class="ax sm" x="540" y="239">Copies only</text>
<rect x="4" y="308" width="812" height="278" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="32" y="358" font-weight="500">IPS: inline (preventive)</text>
<rect x="32" y="394" width="176" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="120" y="439" text-anchor="middle">Traffic</text>
<path d="M212 428H264M250 416L264 428L250 440" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="272" y="394" width="248" height="68" rx="8" fill="var(--page)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="396" y="439" text-anchor="middle" font-weight="500" fill="var(--green-text)">IPS inline</text>
<path d="M524 428H576M562 416L576 428L562 440" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="584" y="394" width="200" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="684" y="439" text-anchor="middle">Server</text>
<text class="sm" x="32" y="540" fill="var(--on-tint)">Drops attack traffic before it reaches the server</text>
<rect x="856" y="4" width="820" height="582" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="888" y="54" font-weight="500">Firewall rules: first-match top down</text>
<text class="ax sm" x="888" y="96">Evaluated in order; first matching rule wins</text>
<rect x="884" y="124" width="764" height="72" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="908" y="170" font-weight="500">1. Allow</text>
<text class="ax sm" x="1064" y="170">HTTPS (443) to DMZ web server</text>
<rect x="884" y="212" width="764" height="72" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="908" y="258" font-weight="500">2. Allow</text>
<text class="ax sm" x="1064" y="258">DB port from DMZ web to internal DB</text>
<rect x="884" y="300" width="764" height="72" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="908" y="346" font-weight="500">3. Deny</text>
<text class="ax sm" x="1064" y="346">Guest Wi-Fi to Finance VLAN</text>
<rect x="884" y="388" width="764" height="84" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="908" y="440" font-weight="500">Final: Implicit Deny All</text>
<text class="sm" x="1296" y="440" fill="var(--on-tint)">Block everything else</text>
<text class="ax sm" x="888" y="538">Add a WAF to inspect web content inside port 443</text>
[phone]
svg h=1060 w=760
<rect x="4" y="4" width="752" height="226" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="54" font-weight="500">IDS: passive (detective)</text>
<text class="ax sm" x="28" y="106">Watches a copy of traffic off to the side;</text>
<text class="ax sm" x="28" y="146">alerts people to investigate (cannot block)</text>
<text class="sm" x="28" y="198" font-weight="500">Risk: alerts nobody acts on in time</text>
<rect x="4" y="252" width="752" height="226" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="302" font-weight="500">IPS: inline (preventive)</text>
<text class="sm" x="28" y="354" fill="var(--on-tint)">Sits directly in the traffic path and drops</text>
<text class="sm" x="28" y="394" fill="var(--on-tint)">malicious traffic before it hits servers</text>
<text class="sm" x="28" y="446" font-weight="500">Risk: false positives blocking good traffic</text>
<rect x="4" y="504" width="752" height="546" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="556" font-weight="500">Firewall rules: first-match top down</text>
<rect x="24" y="586" width="712" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="44" y="630"><tspan font-weight="500">1. Allow</tspan> HTTPS (443) to DMZ web</text>
<rect x="24" y="670" width="712" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="44" y="714"><tspan font-weight="500">2. Allow</tspan> DMZ web to internal DB</text>
<rect x="24" y="754" width="712" height="68" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="44" y="798"><tspan font-weight="500">3. Deny</tspan> Guest Wi-Fi to Finance</text>
<rect x="24" y="838" width="712" height="84" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="44" y="890" font-weight="500">Final: Implicit Deny All (default deny)</text>
<text class="ax sm" x="28" y="982">WAF inspects web payloads inside port 443</text>
<text class="ax sm" x="28" y="1020">to catch SQL injection and XSS</text>
```

<MultipleChoice id="MCQ-ISC-00473">

Polar Inc.'s customer portal sits behind a stateful inspection firewall that allows web traffic to the portal's server and blocks all other traffic from the internet. A security test shows that an attacker can type database commands into the portal's search box and read other customers' records. Which control would best block this attack?

- A packet-filtering firewall in front of the existing firewall
  > A packet-filtering firewall examines only packet headers, such as addresses and ports. The attack travels as ordinary web traffic to a port the portal must keep open, so its headers look legitimate.
- Stricter port rules on the existing stateful firewall
  > The portal must accept web traffic, so the web port has to stay open. Stateful inspection tracks connections but does not read the content of the requests.
- A host-based firewall on the portal's server
  > A host-based firewall controls the traffic into and out of one device by rule. Like the network firewall, it must let web requests reach the portal, and it does not inspect what they contain.
- [o] A web application firewall in front of the portal
  > A web application firewall reads the content of each web request, so it can block attacks such as SQL injection that pass through an open web port.

Network firewalls, whether packet-filtering or stateful, decide by addresses, ports, and connection state. A portal has to accept web traffic, so an attack written into a web request, here SQL injection through the search box, passes those checks. A web application firewall examines the requests themselves and blocks known attack patterns. It supplements, rather than replaces, input validation in the application's own code.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00474">

Kingfisher Industries wants a perimeter firewall that lets employees' requests out to the internet and the replies back in, but refuses all other inbound traffic. It does not need the traffic's content examined. Which of the following is the simplest type of firewall that meets the need?

- Packet-filtering firewall
  > A packet-filtering firewall judges each packet on its own header and keeps no record of the connections in progress, so it cannot tell a genuine reply from unsolicited traffic.
- [o] Stateful inspection firewall
  > A stateful inspection firewall tracks each connection, so it admits replies to connections started from inside and refuses unsolicited inbound traffic, without reading content.
- Web application firewall
  > A WAF protects a particular web application by inspecting the requests sent to it. It is not built to manage employees' outbound connections.
- Application-level (proxy) firewall
  > A proxy firewall relays traffic and examines its content. It could do the job, but content inspection is more than Kingfisher needs, and it is slower.

Firewalls differ in how much of the traffic they examine. A packet-filtering firewall looks only at each packet's header, one packet at a time. A stateful inspection firewall also keeps track of each connection, which is exactly what Kingfisher's rule requires: replies to connections started from inside are admitted, and anything else arriving from outside is refused. Application-level and next-generation firewalls add content inspection, which Kingfisher has said it does not need.

</MultipleChoice>

---

## Vulnerability Management {/* #vulnerability-management */}

**Vulnerability management** is the ongoing process of finding, ranking, and fixing security weaknesses in systems and software. Its purpose is to shrink the window in which an attacker can exploit a known weakness. It runs as a cycle:

1. **Discover** the assets that need protecting, since you cannot scan what you do not know about.
2. **Scan** them for known vulnerabilities.
3. **Assess and prioritize** each finding by severity and by how important the affected system is.
4. **Remediate** by patching, reconfiguring, or adding a compensating control.
5. **Verify** that the fix worked, then start again.

**Vulnerability scanning** and **penetration testing** are often confused:

| Activity | Description | Approach | Frequency |
|---|---|---|---|
| **Vulnerability scanning** | Automated tools check systems for known weaknesses | Non-intrusive; lists potential weaknesses | Frequent (for example, weekly or monthly) |
| **Penetration testing** | Skilled testers try to exploit weaknesses as a real attacker would | Intrusive; shows what an attacker could actually do | Periodic (for example, annually) |

Two public resources help organizations prioritize. **CVE (Common Vulnerabilities and Exposures)** gives each publicly known vulnerability a standard identifier, such as CVE-2024-12345. The **Common Vulnerability Scoring System (CVSS)** rates severity from 0.0 to 10.0:

| CVSS Score | Severity |
|---|---|
| 0.0 | None |
| 0.1-3.9 | Low |
| 4.0-6.9 | Medium |
| 7.0-8.9 | High |
| 9.0-10.0 | Critical |

Most vulnerabilities are fixed by applying a vendor's patch, so vulnerability management depends on a sound patch management process, described in the [Change Management](../information-systems/change-management.md) chapter. A breach through a vulnerability whose patch had been available for weeks is a classic exam scenario. A good policy sets deadlines by severity, such as applying critical patches within days.

<MultipleChoice id="MCQ-ISC-00475">

Each week, Bear Co. scans every server in its asset inventory, patches critical findings within 7 days, and rescans to confirm the fixes. An attacker used a critical vulnerability in a file-sharing server missing from the inventory because the marketing department had never reported it to IT. Which step of Bear's vulnerability management cycle failed?

- [o] Discovering the assets that need protecting
  > The server was never in the inventory, so it was never scanned, prioritized, or patched. Vulnerability management cannot protect an asset the organization does not know about.
- Scanning the assets for known vulnerabilities
  > Bear scanned every inventoried server each week. The scans missed this server because it was never identified as an asset, which is an earlier step.
- Prioritizing each finding by severity and importance
  > No scan ever reported a finding on this server, so there was nothing to prioritize.
- Verifying that each fix worked
  > Verification follows remediation. This vulnerability was never found or fixed, so there was nothing to verify.

Vulnerability management runs as a cycle: discover assets, scan them, assess and prioritize the findings, remediate, and verify. Each step depends on the one before it, and discovery comes first because you cannot scan what you do not know about. Systems set up without IT's knowledge defeat an otherwise sound process; discovery tools that look for unknown devices on the network help close the gap.

</MultipleChoice>

### Credentialed and Uncredentialed Scans {/* #credentialed-and-uncredentialed-scans */}

<Picture name="cicd-release-gate" />

A vulnerability scanner can look at a system from outside or from inside. An **uncredentialed** (unauthenticated) scan probes the system over the network without signing in, so it sees roughly what an outside attacker would see: open ports, the services listening on them, and whatever those services reveal about their versions. A **credentialed** (authenticated) scan signs in with an account set up for the scanner, so it can read the installed software, patch levels, and configuration settings directly. Credentialed scans find far more vulnerabilities, such as an outdated browser or PDF reader that never listens on the network, and they report fewer false positives, because the scanner reads versions instead of guessing them from outside.

Each kind has a use. An uncredentialed scan from the internet shows what the organization exposes to outsiders, and a credentialed scan shows what remains to be patched on each system. The scanner's account usually has broad rights on every system it scans, so it is a privileged account and needs the same protection as one: a strong password kept in a vault, use limited to the scanner, and logging.

**Example:** **Kodiak Corp.** ran only uncredentialed scans of its 300 workstations, and the reports were nearly clean. When Kodiak gave the scanner an account and scanned again, the reports listed more than 2,000 missing patches, most of them in desktop applications that probes over the network could not see.

<MultipleChoice id="MCQ-ISC-00476">

Grizzly Inc.'s weekly vulnerability scans run from its internal network, using a scanner that has no account on the systems it scans. A penetration tester finds that most workstations run a PDF reader with a critical vulnerability that the scans never reported. Which change would best close this gap?

- Scanning every day instead of every week
  > More frequent scans repeat the same view from outside each system. A scanner that cannot see installed software misses the PDF reader however often it runs.
- [o] Giving the scanner an account so it scans with credentials
  > A credentialed scan signs in and reads installed software and patch levels directly, so it finds vulnerable applications, like the PDF reader, that never show themselves on the network.
- Running the same scans from the internet instead
  > A scan from the internet shows what outsiders can reach, which is even less than the internal scan sees. It would not reveal software installed on workstations.
- Replacing the weekly scans with an annual penetration test
  > A penetration test shows what an attacker could actually do, but it is periodic and selective. It does not replace frequent scanning of every system for known weaknesses.

An uncredentialed scan probes each system over the network, so it sees only the services that answer from outside. A PDF reader does not listen on the network, so the scan cannot tell which version is installed. A credentialed scan signs in with an account set up for the scanner and reads the installed software and patch levels, which is how it finds missing patches in desktop applications. Grizzly should protect the scanner's account as a privileged account.

</MultipleChoice>

---

## Layered Security and Defense in Depth {/* #layered-security-and-defense-in-depth */}

**Defense in depth** uses several layers of different controls so that if one layer fails, others still protect the asset. No single control is trusted to do the job alone. Controls in the layers come in three broad types:

| Type | What It Is | Examples |
|---|---|---|
| **Physical** | Controls over the physical environment | Locked doors, guards, cameras, badge readers |
| **Technical (logical)** | Controls built into technology | Firewalls, encryption, access controls, IDS and IPS, anti-malware |
| **Administrative** | Policies, procedures, and people controls | Security policies, training, background checks, segregation of duties |

The layers are often pictured from the outside in, with policies wrapped around everything and the data at the center:

```drawing
# Defense in depth: seven concentric layers wrapped around the data
text: Seven nested layers wrapping inward around the data at the center: 1. Policies and procedures (administrative), 2. Physical security (locks, badges, cameras), 3. Perimeter security (firewalls and IPS), 4. Network security (segmentation and VLANs), 5. Host security (hardening, EDR, antivirus), 6. Application security (input validation and WAF), and 7. Data security at the green core (encryption, DLP, access controls). Side panels group the layers into administrative, physical, and technical controls and note that diverse layers that fail in different ways protect far better than repeating the same control twice.
svg h=610
<rect x="4" y="4" width="1150" height="598" rx="18" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="30" y="50"><tspan font-weight="500">1. Policies and procedures</tspan> <tspan class="ax">(Administrative: rules, training, reviews)</tspan></text>
<rect x="30" y="72" width="1098" height="516" rx="16" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="56" y="118"><tspan font-weight="500">2. Physical security</tspan> <tspan class="ax">(Locks, guards, badge readers, cameras)</tspan></text>
<rect x="56" y="140" width="1046" height="434" rx="14" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="82" y="186"><tspan font-weight="500">3. Perimeter security</tspan> <tspan class="ax">(Firewalls, IPS, DDoS filtering)</tspan></text>
<rect x="82" y="208" width="994" height="352" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="108" y="254"><tspan font-weight="500">4. Network security</tspan> <tspan class="ax">(Segmentation, VLANs, DMZ)</tspan></text>
<rect x="108" y="276" width="942" height="270" rx="12" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="134" y="322"><tspan font-weight="500">5. Host security</tspan> <tspan class="ax">(Hardening, EDR, antivirus)</tspan></text>
<rect x="134" y="344" width="890" height="188" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="160" y="390"><tspan font-weight="500">6. Application security</tspan> <tspan class="ax">(Input validation, WAF)</tspan></text>
<rect x="160" y="412" width="838" height="106" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="579" y="458" text-anchor="middle" font-weight="500">7. Data security (the core)</text>
<text class="sm" x="579" y="498" text-anchor="middle" fill="var(--on-tint)">Encryption, DLP, and access controls</text>
<rect x="1190" y="4" width="486" height="316" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="1220" y="54" font-weight="500">Three control types</text>
<text class="sm" x="1220" y="102" font-weight="500">Administrative</text>
<text class="ax sm" x="1220" y="138">Policies, training, SoD</text>
<text class="sm" x="1220" y="188" font-weight="500">Physical</text>
<text class="ax sm" x="1220" y="224">Doors, badges, cameras</text>
<text class="sm" x="1220" y="274" font-weight="500">Technical</text>
<text class="ax sm" x="1220" y="308">Firewalls, EDR, encryption</text>
<rect x="1190" y="340" width="486" height="262" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="1220" y="390" font-weight="500">Diversity beats copies</text>
<text class="sm" x="1220" y="440" fill="var(--on-tint)">Two identical firewalls fail</text>
<text class="sm" x="1220" y="478" fill="var(--on-tint)">the same way.</text>
<text class="sm" x="1220" y="532" font-weight="500">Firewall + encryption +</text>
<text class="sm" x="1220" y="570" font-weight="500">monitoring fail differently.</text>
[phone]
svg h=790 w=760
<rect x="4" y="4" width="752" height="584" rx="16" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="24" y="48" font-weight="500">1. Policies and procedures</text>
<rect x="20" y="68" width="720" height="504" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="40" y="112" font-weight="500">2. Physical (locks, badges)</text>
<rect x="36" y="132" width="688" height="424" rx="14" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="56" y="176" font-weight="500">3. Perimeter (firewalls, IPS)</text>
<rect x="52" y="196" width="656" height="344" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="72" y="240" font-weight="500">4. Network (VLANs, DMZ)</text>
<rect x="68" y="260" width="624" height="264" rx="12" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="88" y="304" font-weight="500">5. Host (hardening, EDR)</text>
<rect x="84" y="324" width="592" height="184" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="104" y="368" font-weight="500">6. Application (WAF, input)</text>
<rect x="100" y="388" width="560" height="104" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="380" y="434" text-anchor="middle" font-weight="500">7. Data (the core)</text>
<text class="sm" x="380" y="474" text-anchor="middle" fill="var(--on-tint)">Encryption, DLP, access</text>
<rect x="4" y="616" width="752" height="164" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="28" y="666" font-weight="500">Combine controls that fail differently</text>
<text class="sm" x="28" y="714" fill="var(--on-tint)">Firewall + encryption + monitoring beats</text>
<text class="sm" x="28" y="754" fill="var(--on-tint)">two identical firewalls at the same layer</text>
```

**Example:** **Illini Security** protects its financial data with a locked server room (physical), a firewall and database encryption (technical), role-based access (technical), annual security training (administrative), and a policy of quarterly access reviews (administrative). An attacker who gets past the firewall still faces encryption, access controls, and monitoring.

Defense in depth does not mean repeating the same control. Two firewalls from the same vendor with the same rules add little; a firewall plus encryption plus monitoring adds a great deal, because each fails in a different way.

<MultipleChoice id="MCQ-ISC-00477">

Panda Industries protects the database that holds its customers' payment data with a perimeter firewall. If the firewall were misconfigured or bypassed, nothing else would stand between an attacker and the data. The security manager has budget for one more measure and wants the one that best applies defense in depth. Which measure should she choose?

- A second firewall from the same vendor, with the same rules
  > Two firewalls with the same rules fail in the same way. An attack that gets through one gets through the other, so the second adds little.
- [o] Encryption of the customer data in the database
  > Encryption protects the data itself and fails in a different way from a firewall, so an attacker who gets past the perimeter still faces data that is unreadable without the keys.
- Stricter rules on the existing perimeter firewall
  > Tightening the firewall improves a layer that already exists. If that layer is bypassed, the data is still unprotected.
- A standby firewall that takes over if the first one fails
  > A standby firewall keeps the perimeter running if the first one breaks down. It adds availability to the same layer, not a new layer of protection.

Defense in depth uses several layers of different controls, so that the failure of one does not expose the asset. Repeating or strengthening the same control adds less than adding a control that fails in a different way. Encrypting the data adds a layer at the center of the model, around the data itself, behind the perimeter.

</MultipleChoice>

---

## Least Privilege, Zero Trust, Allowlisting, and Need to Know {/* #least-privilege-zero-trust-allowlisting-and-need-to-know */}

These principles govern who gets access to what:

| Principle | Definition | Application |
|---|---|---|
| **Least privilege** | Users and systems get only the minimum access needed for their duties | An accounts payable clerk can enter and process invoices but cannot approve payments or see payroll |
| **Zero trust** | No user, device, or network location is trusted by default; every request is verified | Users inside the office must authenticate and be authorized for each resource, just like remote users |
| **Whitelisting (allowlisting)** | Only explicitly approved items (applications, IP addresses, email senders) are allowed; everything else is denied | Only approved software can run on company workstations |
| **Need to know** | Access to specific information is limited to people who need that information for their job | A tax accountant at **Bear Co.** can see client tax returns but not audit engagement files |

Least privilege and need to know are close cousins. Least privilege limits the **level** of access (read, change, approve); need to know limits **which information** a person can see.

Allowlisting is the opposite of a **denylist** (blacklist), which blocks known-bad items and lets everything else through. A denylist cannot stop malware it has never seen; an allowlist can, because anything not on the approved list is blocked by default.

<MultipleChoice id="MCQ-ISC-00478">

Polar Inc.'s antivirus software blocks programs that match its list of known malware, but a new strain of ransomware that no vendor had yet identified recently ran on several of its workstations. Polar wants to make sure that no program can run on a workstation unless IT has approved it in advance. Which of the following approaches meets this goal?

- [o] Allowlisting
  > An allowlist permits only explicitly approved programs. Anything not on the list, including malware no one has seen before, is blocked by default.
- Denylisting
  > A denylist blocks known-bad programs and lets everything else run. That is how Polar's antivirus already works, and it is why the new strain got through.
- Least privilege
  > Least privilege limits the level of access users and systems receive. It does not decide which programs are allowed to run.
- Need to know
  > Need to know limits which information a person can see. It does not control which programs run on a workstation.

The difference between the two list approaches is the default. A denylist allows everything not known to be bad, so it cannot stop malware it has never seen. An allowlist denies everything not explicitly approved, so new malware is blocked simply because it is not on the list. Application allowlisting is the control that meets Polar's goal.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00479">

Panda Industries has six HR generalists, each assigned to support certain departments. All six have the same rights in the HR system: they can view and update personnel files but cannot approve pay changes. Panda wants each generalist to see only the personnel files of employees in the departments that generalist supports. Which of the following principles does Panda want to apply?

- Least privilege
  > Least privilege limits the level of access, such as read, change, or approve. The generalists' level of access stays the same; what changes is which files each can see.
- Zero trust
  > Zero trust means no user, device, or location is trusted by default, so every request is verified. It concerns how each request is checked, not which employees' files a generalist's job requires.
- [o] Need to know
  > Need to know limits access to specific information to the people who need it for their jobs, here the files of the departments each generalist supports.
- Allowlisting
  > Allowlisting permits only explicitly approved items, such as applications, IP addresses, or email senders. It does not divide information among users.

Least privilege and need to know are close cousins, and the difference is what they limit. Least privilege sets the level of access a user gets, which Panda has already done by letting the generalists view and update files but not approve pay changes. Need to know sets which information a user can see at that level. Restricting each generalist to the files of the departments they support is need to know.

</MultipleChoice>

### Zero Trust {/* #zero-trust */}

<Picture name="zero-trust-keycard" />

Traditional security drew a hard perimeter and trusted everyone inside it, sometimes called the "castle and moat" approach. Once an attacker crossed the moat, they could move freely. **Zero trust** drops the idea of a trusted inside. It rests on three ideas:

- **Verify explicitly.** Authenticate and authorize every request using all available signals: identity, device health, location, and the resource requested.
- **Use least privilege.** Grant the minimum access, for the minimum time.
- **Assume breach.** Design as if an attacker is already inside, using segmentation, encryption, and continuous monitoring to limit the damage.

Zero trust is an approach to architecture, not a product you can buy. If a scenario describes verifying every access request regardless of whether the user is inside or outside the corporate network, the principle is zero trust.

<MultipleChoice id="MCQ-ISC-00480">

Grizzly Inc. is redesigning its network on zero trust principles. Its employees work both in its offices and from home, and its IT staff administer the servers. Which of the following practices would the new design include?

- Strong VPN encryption, so that remote users can be trusted like users in the office
  > Zero trust trusts no network location, inside or out. Making remote users as trusted as office users keeps the old idea of a trusted inside.
- A hardened perimeter firewall, with fewer checks on traffic already inside the network
  > That is the "castle and moat" approach zero trust replaces. Once an attacker crossed the perimeter, traffic inside would face little scrutiny.
- Permanent administrator rights for IT staff, so that they can respond quickly
  > Zero trust grants the minimum access for the minimum time. Standing administrator rights give an attacker who steals an IT account everything at once.
- [o] Verification of the user's identity and device health on each request
  > Verifying explicitly means authenticating and authorizing every request using all available signals, such as identity, device health, and location, whether the user is in the office or at home.

Zero trust rests on three ideas: verify explicitly, use least privilege, and assume breach. No user, device, or network location is trusted by default, so each request is checked on its own merits. The other three practices each trust something zero trust does not: a network location, the perimeter, or an account that keeps broad rights it needs only occasionally.

</MultipleChoice>

---

## Technology Acceptable Use Policies {/* #technology-acceptable-use-policies */}

A **technology acceptable use policy (AUP)** sets the rules for how employees and other users may use the organization's technology: computers, networks, email, internet access, and mobile devices. It sets clear expectations, reduces security and legal risk, supports compliance, and gives the organization a basis for discipline when the rules are broken.

| Section | What It Covers |
|---|---|
| **Scope** | Who the policy applies to (employees, contractors, vendors) and which systems |
| **Permitted use** | Business use and any allowed personal use |
| **Prohibited activities** | Such as installing unauthorized software, illegal downloads, harassment |
| **Security responsibilities** | Password rules, locking screens, reporting suspected incidents |
| **Monitoring** | Notice that the organization may monitor use of its systems |
| **Consequences** | Discipline for violations |

<MultipleChoice id="MCQ-ISC-00481">

Kodiak Corp. reviewed an employee's company email. She objects that she never agreed to this and that Kodiak's acceptable use policy, which applies to all employees and contractors, allows limited personal use. Which section of the policy should have told her that Kodiak may review her use of its systems?

- Scope
  > The scope section says who the policy applies to and which systems it covers, here all employees and contractors. It does not tell them their use may be watched.
- [o] Monitoring
  > The monitoring section gives notice that the organization may monitor use of its systems, including email, so users know not to expect privacy there.
- Permitted use
  > Permitted use says what business and personal use is allowed. Allowing some personal use does not make that use private; whether Kodiak may review it is a monitoring question.
- Consequences
  > The consequences section sets out discipline for violations. It applies after a review finds a violation and does not give notice of the review itself.

An acceptable use policy sets clear expectations for how people may use the organization's technology. Its sections each do a job: scope says who and what it covers, permitted use and prohibited activities set the rules, security responsibilities list the user's duties, monitoring gives notice that the organization may watch use of its systems, and consequences set the discipline. Notice of monitoring is what supports a review like Kodiak's, so the monitoring section is the one that should have told the employee her email could be reviewed.

</MultipleChoice>

### BYOD and Mobile Devices {/* #byod-and-mobile-devices */}

The blueprint asks specifically about mobile technology and **bring your own device (BYOD)** policies, which govern personal devices used for work. The organization controls these devices less, so the policy has to compensate:

| BYOD Risk | Policy Response |
|---|---|
| Data exposed when a personal device is lost or stolen | Require encryption, a passcode, and remote wipe |
| Personal and work data mixed together | Use containerization to keep work data in a separate, managed space |
| Outdated or insecure devices | Require a minimum operating system version and current updates before granting access |
| Unapproved apps reaching corporate data | Allow access to corporate data only through approved apps |
| Employee privacy concerns | State clearly what the organization can and cannot see or erase on a personal device |

**Example:** **Illini Entertainment** lets employees read email on personal phones only if they enroll in its MDM system, use at least a six-digit passcode, and keep encryption on. Company data is wiped remotely if the phone is reported lost or the employee leaves.

Containerization also makes a **selective wipe** possible: when a phone is lost or its owner leaves, the organization erases the work container and leaves the owner's photos, messages, and apps alone. That answers the main privacy objection employees raise to enrolling a personal device.

<MultipleChoice id="MCQ-ISC-00482">

Many Bear Co. employees refuse to enroll their personal phones in mobile device management, fearing that Bear could read or erase their personal data. Bear wants to erase its work data from any phone that is lost or whose owner leaves. Which of the following policy responses best meets both concerns?

- Requiring a six-digit passcode and encryption on every phone
  > A passcode and encryption protect data on a lost phone, but they give Bear no way to erase its data when an employee leaves.
- Erasing the entire phone whenever it is lost or its owner leaves
  > A full wipe protects Bear's data but destroys the employee's personal photos and messages, the very concern that keeps employees from enrolling.
- [o] Keeping work data in a managed container that Bear can wipe alone
  > Containerization separates work data from personal data, so Bear can erase the work container from a lost phone or a departing employee's phone without touching personal content.
- Requiring a minimum operating system version before granting access
  > A minimum operating system version addresses outdated, insecure devices. It does not let Bear erase its data or reassure employees about their privacy.

BYOD policies must protect the organization's data on devices it does not own while respecting the owner's privacy. Containerization keeps work email, files, and approved apps in a separate, managed space. The organization controls only that space: it can require a passcode for it, encrypt it, and wipe it remotely, while the employee's personal data stays out of reach. The policy should also say plainly what the organization can and cannot see or erase.

</MultipleChoice>

---

## COSO Frameworks for Cyber Risk {/* #coso-frameworks-for-cyber-risk */}

<Picture name="law-scale" />

The blueprint asks how the COSO frameworks can be used to assess cyber risks and controls. The References limit any COSO task to the two COSO guides they list. The one written for this task is *Managing Cyber Risk in a Digital Age* (2019), which applies the five components of COSO's 2017 enterprise risk management (ERM) framework to cyber risk; the other, *Enterprise Risk Management for Cloud Computing*, is covered in the [IT Infrastructure](../information-systems/it-infrastructure.md) chapter. The point is that cyber risk is a business risk, managed with the same discipline as any other, and not just an IT problem.

| ERM Component | Applied to Cyber Risk |
|---|---|
| **Governance and culture** | The board oversees cyber risk, and leadership builds a culture in which security is everyone's job |
| **Strategy and objective-setting** | Cyber risk is considered when setting strategy, and the organization defines how much cyber risk it will accept (its risk appetite) |
| **Performance** | Cyber risks are identified, assessed, and prioritized by severity, and responses are chosen and carried out |
| **Review and revision** | The organization watches for changes, such as new technology or new threats, that alter its cyber risk, and improves its approach |
| **Information, communication, and reporting** | Cyber risk information reaches the right people, including regular reporting to the board |

<Picture name="soc-trust-boundary" />

You will also meet COSO's *Internal Control - Integrated Framework* (2013) on this exam, by way of the Trust Services Criteria: their common criteria restate its 17 principles, grouped under its five components (control environment, risk assessment, control activities, information and communication, and monitoring activities). Those components apply to cybersecurity controls just as they apply to financial reporting controls, and one of the principles specifically calls for general controls over technology. Using COSO lets management and auditors evaluate cyber risk with a structure they already know.

<MultipleChoice id="MCQ-ISC-00483">

Bear Co. uses COSO's *Managing Cyber Risk in a Digital Age* to assess its cyber risk. While setting its strategy for expanding into online sales, Bear's board decides how much cyber risk the company is willing to accept in pursuing that strategy. Under the enterprise risk management components that the guide applies, which of the following components does this decision fall under?

- Governance and culture
  > Governance and culture covers the board's oversight of cyber risk and a culture in which security is everyone's job. The board is the one acting here, but defining risk appetite while setting strategy belongs to another component.
- [o] Strategy and objective-setting
  > This component covers considering cyber risk when setting strategy and defining how much risk the organization will accept, its risk appetite.
- Performance
  > Performance covers identifying, assessing, and prioritizing individual cyber risks and choosing responses, work that happens within the risk appetite already set.
- Information, communication, and reporting
  > This component covers getting cyber risk information to the right people, including reporting to the board. It does not set the appetite.

The guide applies the five components of COSO's enterprise risk management framework to cyber risk. Defining risk appetite, the amount of risk the organization will accept in pursuit of its strategy, belongs to strategy and objective-setting. The component depends on what the activity is, not on who carries it out, so a board decision can fall outside governance and culture.

</MultipleChoice>

### Choosing a Risk Response {/* #choosing-a-risk-response */}

Once a cyber risk has been assessed, the performance component of COSO's ERM framework has management choose a response to it. The framework names five:

| Response | What the Organization Does | Cyber Example |
|---|---|---|
| **Accept** | Takes no action to change the risk's severity | Leaving a low-rated weakness on an internal test server as it is |
| **Avoid** | Removes the risk, usually by exiting or not starting the activity | Dropping a planned online store whose cyber risk exceeds the appetite |
| **Pursue** | Takes on more risk to achieve better performance | Launching a mobile app that holds customer data, to grow sales |
| **Reduce** | Acts to lower the risk's likelihood or impact | Adding multi-factor authentication, encryption, or backups |
| **Share** | Transfers or shares part of the risk with another party | Buying cyber insurance, or outsourcing a function to a specialist provider |

<Picture name="board" />

Most of the controls in this chapter are ways to reduce risk. Many IT risk policies use only four responses and call reduce and share "mitigate" and "transfer"; COSO adds pursue for a deliberate decision to take on more risk for a better result.

The choice depends on the risk appetite set under strategy and objective-setting. A risk already within the appetite may simply be accepted; one beyond it must be reduced, shared, or avoided. Sharing moves part of the financial consequences, not the responsibility: an organization that outsources its card processing still answers to its customers if their data is exposed.

**Example:** **Kingfisher Industries** assesses the risk that ransomware halts its plants. It reduces the risk with segmentation and offline backups, shares part of the cost with a cyber insurance policy, and accepts the small risk that remains, because it is within the appetite the board has set.

<MultipleChoice id="MCQ-ISC-00484">

Panda Industries has assessed four cyber risks and chosen a response to each. Under COSO's enterprise risk management framework, which of the following actions is an example of sharing a risk?

- Requiring multi-factor authentication for all remote access
  > Multi-factor authentication lowers the likelihood that a stolen password leads to a breach. Acting to lower likelihood or impact is reducing the risk.
- [o] Buying a cyber insurance policy that covers breach costs
  > Insurance transfers part of the financial impact of an incident to the insurer, which is how COSO's framework describes sharing a risk.
- Canceling a planned customer portal whose risk exceeds appetite
  > Not going ahead with the activity removes the risk altogether. That is avoiding the risk.
- Leaving a low-rated weakness on a test server as it is
  > Taking no action to change a risk's severity is accepting it, which is reasonable when the risk is within the appetite.

COSO's framework names five responses: accept, avoid, pursue, reduce, and share. Sharing transfers or shares part of a risk with another party, as insurance does, though Panda keeps its responsibility to the people whose data it holds. Multi-factor authentication reduces a risk, canceling the portal avoids one, and leaving the test server alone accepts one.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00485">

A new mobile ordering app is expected to raise Bear Co.'s sales by 20% but would increase its exposure to cyber attacks. The added risk is within the cyber risk appetite the board has set, and Bear goes ahead. Under COSO's enterprise risk management framework, which risk response has Bear chosen?

- Accept
  > Accepting means taking no action to change the severity of a risk that already exists. Bear has deliberately taken on more risk in order to perform better.
- Avoid
  > Avoiding would mean declining the app so that the risk never arises. Bear went ahead with it.
- [o] Pursue
  > Pursuing means taking on more risk to achieve better performance, here higher sales, while staying within the risk appetite.
- Share
  > Sharing transfers part of a risk to another party, such as an insurer. Nothing in Bear's decision moves any of the risk to someone else.

Accept and pursue are easy to confuse, because in both the organization lives with a risk. Accepting leaves an existing risk as it is. Pursuing is a decision to take on more risk because the expected gain in performance is worth it, and it still has to fit within the risk appetite. Bear chose the app, and its added cyber risk, to grow sales.

</MultipleChoice>

---

## Preventive, Detective, and Corrective Controls {/* #preventive-detective-and-corrective-controls */}

Controls are also classified by **when** they act relative to a security event:

| Control Type | Purpose | Timing | Examples |
|---|---|---|---|
| **Preventive** | Stop the event from happening | Before | Firewalls, access controls, encryption, IPS, hardening, training |
| **Detective** | Discover that an event is happening or has happened | During or after | IDS, log analysis, security monitoring, audit trails |
| **Corrective** | Limit the damage and restore normal operations | After | Quarantining infected files, applying patches, restoring from backups, incident response |

| Control | Preventive | Detective | Corrective |
|---|---|---|---|
| Firewall | Yes | No | No |
| Intrusion prevention system | Yes | No | No |
| Intrusion detection system | No | Yes | No |
| Antivirus and anti-malware | Yes | Yes | Yes |
| System hardening | Yes | No | No |
| Log analysis and SIEM | No | Yes | No |
| Patches | No | No | Yes |
| Virus quarantining | No | No | Yes |
| Encryption | Yes | No | No |
| Security awareness training | Yes | No | No |
| Access control lists | Yes | No | No |
| Backup and recovery | No | No | Yes |

A single control can play more than one role. Anti-malware software **prevents** known malware from running, **detects** malware already present, and **quarantines** infected files. When a question asks for the primary classification, choose the control's main purpose. (Patches are listed as corrective because they fix a known flaw; applied before an attack, they also prevent it.)

**Example:** **Bear Co.** suffers a ransomware attack. Its preventive controls (email filtering and the firewall) fail to stop the phishing email. Its detective controls (EDR and a security information and event management, or SIEM, system) spot the mass encryption within minutes, and its corrective controls (isolating the affected machines and restoring from backups) limit the data loss to less than an hour of transactions.

```drawing
# Preventive, detective, and corrective controls across Bear Co.'s ransomware event
text: A timeline showing when each control type acts relative to an attack. Before the event, preventive controls such as email filtering, firewalls, MFA, IPS, and hardening try to stop the attack. Once phishing slips through and encryption begins, detective controls such as EDR, IDS, and SIEM log correlation spot the intrusion within minutes. After detection, corrective controls quarantine infected files, isolate affected hosts, apply patches, and restore data from backups.
timeline 0..12 pad=150
- span gray 0..4 Preventive (before)
- span green 4..8 Detective (during / after)
- span dark 8..12 Corrective (after)
- 0 w=290 Before event ;; Firewalls, MFA, IPS, training
- 4 w=310 Attack arrives ;; Phishing bypasses filter
- 8 w=310 Minutes later ;; EDR and SIEM spot encryption
- 12 w=300 Recovery ;; Isolate hosts, restore backups
```

<MultipleChoice id="MCQ-ISC-00486">

Bear Co.'s anti-malware software has just flagged ransomware files on three workstations. Before investigating how the malware got in, the security team wants to stop the files from running and spreading to other machines. Which control should the team use, and how is it classified, respectively?

- Hardening the workstations; preventive
  > Hardening shrinks the attack surface before an attack. The malware is already on the workstations, so a preventive control is too late to contain it.
- Analyzing the workstations' logs in the SIEM; detective
  > Log analysis can show how the malware arrived and where else it went, which helps the investigation, but it does not stop the files from running or spreading.
- Quarantining the infected files; detective
  > The anti-malware software's detection has already happened. Quarantining is the response that limits the damage, so it is corrective, not detective.
- [o] Quarantining the infected files; corrective
  > Quarantining isolates the malicious files so they cannot run or spread. It acts after the malware has arrived, to limit the damage, which makes it corrective.

Preventive controls act before an event (hardening, firewalls, IPS), detective controls find an event during or after it (IDS, log analysis), and corrective controls limit the damage and restore operations afterward (quarantining, patches, restoring from backups). Anti-malware software plays all three roles, but the action asked for here, isolating files already found, is corrective.

</MultipleChoice>

### Log Analysis and SIEM {/* #log-analysis-and-siem */}

<Picture name="search" />

Logs record what happens on a system: sign-ins and failed sign-in attempts, changes to accounts and permissions, administrators' actions, and traffic allowed or blocked. **Log analysis** is a detective control only if someone, or something, reviews the logs and acts on what they show. A log no one reads detects nothing.

Even a small organization produces far more log entries than people can read, so it collects them in one place. A **security information and event management (SIEM)** system gathers logs from firewalls, servers, applications, and endpoints, puts them in a common format, and **correlates** them: it applies rules that link events from different sources into one pattern and raises an alert when the pattern appears. Several failed VPN sign-ins from abroad, then a successful one, then a large download from the file server each look routine in their own system's log. Together they look like a stolen account.

Logs are evidence, so they must be trustworthy:

- **Synchronized time.** Every system's clock should follow a common time source, or events from different systems cannot be put in order.
- **Protection from change.** Logs should be sent as they are written to a central store that the people whose actions they record cannot alter or delete. An attacker covering their tracks goes for the local logs first, and so would an administrator hiding a misuse of rights.
- **Retention.** Logs must be kept long enough to investigate an incident that comes to light months later.

<MultipleChoice id="MCQ-ISC-00487">

After failed attempts from another country, an attacker used a stolen password to sign in to Kodiak Corp.'s VPN, copied much of its file server, and emailed files to an outside address. Each step looked routine in its own system's log, which is reviewed weekly. Which of the following controls would most likely have detected the attack while it was under way?

- Reviewing each system's log every day instead of weekly
  > More frequent reviews of separate logs would still examine each step on its own, where each looked routine. The pattern appears only when the logs are combined.
- Keeping each system's logs for seven years instead of one
  > Longer retention helps an investigation after the fact. It analyzes nothing, so it detects nothing while the attack is under way.
- [o] A SIEM that correlates events across the three systems
  > A SIEM collects the logs centrally and applies rules that link events from different sources, so the failed sign-ins, the download, and the forwarding can raise one alert as they happen.
- An intrusion prevention system at the network perimeter
  > The attacker signed in with a valid password over the VPN, so the traffic matched no attack signature. An IPS blocks known attack patterns; it does not link events across systems.

Log analysis detects only what someone looks for. Reviewing each system's log on its own misses an attack whose steps each look normal in isolation. A security information and event management system gathers the logs in one place and correlates them, so a pattern across systems (failed sign-ins from abroad, a successful sign-in, a large download, and outside forwarding) triggers an alert in time to respond.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00488">

Polar Inc.'s database administrators have full rights on the database server, including the right to change and delete the server's audit logs. Polar's internal auditors note that an administrator who misused those rights could also erase the record of doing so. Which of the following changes best addresses this concern?

- [o] Forwarding the logs at once to a store the administrators cannot alter
  > Copying each entry as it is written to a store outside the administrators' control keeps a record of their actions that they cannot change or delete, even with full rights on the server.
- Having each administrator review the audit log of his or her own work weekly
  > A review of one's own work is not independent, and an administrator hiding misuse could alter the log before reviewing it.
- Increasing the level of detail the database records in its audit log
  > More detail makes the log more useful, but it still sits on the server, where the administrators can change or delete it.
- Synchronizing the database server's clock with a central time source
  > Synchronized clocks let events from different systems be put in order. They do not stop anyone from editing the log.

Logs are evidence only if the people whose actions they record cannot change them. Administrators with full rights on a server can alter its local logs, so the logs should be sent, as they are written, to a central store under someone else's control, such as a SIEM or a write-once log server. Detail, time synchronization, and review all matter, but none of them protects the log from the people it records.

</MultipleChoice>

---

## Identification and Authentication {/* #identification-and-authentication */}

**Identification** is claiming an identity, such as entering a username. **Authentication** is proving the claim. Together they come before any decision about what the user may do.

| Factor | Category | Examples |
|---|---|---|
| **Something you know** | Knowledge | Passwords, PINs, answers to security questions |
| **Something you have** | Possession | Smart cards, hardware tokens, authenticator apps, digital certificates |
| **Something you are** | Inherence (biometrics) | Fingerprints, facial recognition, iris scans, voice |

**Multi-factor authentication (MFA)** requires two or more factors from **different categories**. A password plus a PIN is not MFA, because both are something you know.

The blueprint lists several techniques to choose among in a scenario:

| Technique | Description | Factor |
|---|---|---|
| **Password management** | Rules for password length, complexity, and reuse; password managers; locking accounts after repeated failures | Something you know |
| **Single sign-on (SSO)** | One authentication gives access to many applications, so users have fewer passwords to manage; a stolen SSO login exposes everything, so SSO should be paired with MFA | Depends on the method used |
| **Multi-factor authentication** | Combines factors from different categories | Two or more |
| **PIN management** | Short numeric codes, usually combined with something you have (a card plus a PIN) | Something you know |
| **Digital signatures** | Public key cryptography that proves who signed a message and that it has not changed | Something you have (the private key) |
| **Smart cards** | Cards with embedded chips that store credentials | Something you have |
| **Biometrics** | Physical or behavioral traits | Something you are |

Biometric systems are judged by their error rates. The **false acceptance rate (FAR)** is the share of unauthorized users wrongly let in, the **false rejection rate (FRR)** is the share of authorized users wrongly kept out, and the **crossover error rate (CER)** is the point where the two are equal. A lower CER means a more accurate system.

**Example:** **Illini Security** requires a password (something you know) and a fingerprint (something you are) to reach its financial reporting system. A stolen password alone is no longer enough.

<MultipleChoice id="MCQ-ISC-00489">

Kingfisher Industries wants to require multi-factor authentication for access to its treasury system. Which of the following combinations of credentials qualifies?

- [o] A smart card and a PIN
  > A smart card is something you have and a PIN is something you know, so the combination uses two different categories of factor.
- A password and a PIN
  > A password and a PIN are both something you know. Two credentials from the same category are still one factor.
- A fingerprint scan and a facial scan
  > Both are biometrics, something you are. Two traits from the same category do not make the login multi-factor.
- A password and the answer to a security question
  > Both are something you know, so an attacker who learns them both, as through phishing, gets in.

Multi-factor authentication requires factors from at least two different categories: something you know (knowledge), something you have (possession), and something you are (inherence). Adding a second credential from the same category makes logging in more tedious without adding a factor. Only the smart card and PIN combine two categories.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00490">

Bear Co. is choosing a fingerprint reader for its server room. The vendors report each reader's false acceptance rate (FAR) and false rejection rate (FRR) at its factory sensitivity setting, and its crossover error rate (CER):

| Reader | FAR at factory setting | FRR at factory setting | CER |
|---|---:|---:|---:|
| W | 0.5% | 6.0% | 2.4% |
| X | 2.8% | 4.0% | 3.2% |
| Y | 3.0% | 0.4% | 1.8% |
| Z | 1.2% | 1.5% | 1.3% |

Each reader's sensitivity can be adjusted after installation. Which reader is the most accurate?

- Reader W
  > Reader W lets in the fewest unauthorized users at its factory setting, but only by turning away 6.0% of authorized users. Its CER, 2.4%, is not the lowest.
- Reader X
  > Reader X has the highest CER, 3.2%. A lower CER, not a higher one, means a more accurate system.
- Reader Y
  > Reader Y turns away the fewest authorized users at its factory setting, but it lets in 3.0% of unauthorized users. Its CER, 1.8%, is higher than Reader Z's.
- [o] Reader Z
  > Reader Z has the lowest CER, 1.3%, the point at which its false acceptance and false rejection rates are equal. A lower CER means a more accurate system.

Adjusting a biometric reader's sensitivity trades one error for the other: a stricter setting lets in fewer unauthorized users but turns away more authorized ones. Comparing readers at their factory settings is misleading, because each vendor set its reader at a different point on that trade-off. The CER, where the two rates are equal, compares the readers on the same footing, and the lowest CER marks the most accurate reader: Reader Z at 1.3%, then Y at 1.8%, W at 2.4%, and X at 3.2%. Bear can then make Reader Z stricter for its server room if it would rather turn away an authorized user than let in an intruder.

</MultipleChoice>

### Unique User IDs and Accountability {/* #unique-user-ids-and-accountability */}

<Picture name="phone-tower" />

Identification does its job only if each user ID belongs to one person. Access control is often described as a chain: identification (who are you?), authentication (prove it), authorization (what may you do?), and **accountability**, which ties each action recorded in the logs to the person who took it. Accountability is what lets an organization investigate an incident, discipline misuse, and show an auditor who entered or approved a transaction.

**Shared or generic accounts** break the chain. If a whole shift signs in to the warehouse system as "warehouse", the log shows that "warehouse" changed a shipment, not which of eight people did it. Shared passwords also spread, are rarely changed, and cannot be withdrawn from one person who leaves without locking everyone else out.

The rule is one ID per person. Shared accounts are allowed only where a system requires one, such as a built-in administrator account, and then they are controlled: the password is kept in a vault, each person checks it out under his or her own ID, the vault records who had it and when, and the password is changed after each use.

**Example:** Three cashiers at a **Bear Co.** store share one login for the register. When a series of fake refunds turns up, the register's log shows only the shared login, so Bear cannot tell which cashier processed them.

<MultipleChoice id="MCQ-ISC-00491">

To save license fees, Grizzly Inc.'s four accounts payable (AP) clerks share one user ID, and each has its password and authenticator app. After a payment to a fictitious vendor, Grizzly cannot determine which clerk entered it. Which of the following controls would have allowed Grizzly to identify the clerk?

- [o] A separate user ID for each clerk
  > With one ID per person, the log records which clerk entered each payment. That accountability is what the shared ID gave up to save license fees.
- A longer and more complex shared password
  > A stronger password makes it harder for an outsider to sign in, but every clerk would still use the same ID, so the log still could not tell them apart.
- A hardware token in place of the authenticator app
  > A token changes how the clerks prove their identity. With one shared ID, the log would still record the account rather than the person.
- Longer retention of the system's sign-in logs
  > The log already records the payment. Keeping it longer cannot show which of the four clerks was using the shared ID.

Access control runs from identification through authentication and authorization to accountability, which ties each logged action to one person. Grizzly's sign-in is strong (a password plus an app code, two categories of factor), but because four people share one ID, the log identifies an account, not a person. Only unique user IDs restore accountability; strengthening authentication or keeping logs longer does not.

</MultipleChoice>

### Phishing-Resistant MFA {/* #phishing-resistant-mfa */}

<Picture name="keys" />

Multi-factor authentication defeats a stolen password, but not every second factor stands up to phishing. Codes sent by text message can be stolen by SIM swapping, as the [Threats and Attacks](./threats-and-attacks.md) chapter explains. Codes from an authenticator app avoid that, but a user can still type one into a fake sign-in page, and phishing kits now relay the password and the code to the real site within seconds and sign the attacker in. Push notifications have a weakness of their own: an attacker who has the password sends approval requests over and over until a tired or confused user taps Approve, a tactic called **MFA fatigue**. Requiring the user to type a number shown on the sign-in screen into the app (number matching) blunts it.

**Phishing-resistant MFA** removes the step a user can be tricked into. **FIDO2** security keys and passkeys, and smart cards that hold a private key issued under a public key infrastructure (PKI), prove possession with public key cryptography. A FIDO2 credential is tied to the site it was registered with, and the browser tells the authenticator the address of the site actually asking, so the key answers only the genuine site. A smart card's signature is similarly bound to the secure connection with the server actually asking, so a fake site in the middle cannot pass it on. Either way, a look-alike page gets nothing it can use, however convincing it looks. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) treats FIDO and PKI-based methods as the phishing-resistant forms of MFA.

**Example:** **Panda Industries** gives its finance staff FIDO2 security keys. When an employee follows a link to a fake sign-in page and enters her password, her key will not respond to the fake site, so the attacker holds a password and nothing more.

```drawing
# Authentication factors, true MFA, and phishing-resistant defense
text: Top row displays the three categories of authentication factors: Something you know (knowledge: passwords, PINs, security questions), Something you have (possession: smart cards, tokens, authenticator apps, FIDO2 keys), and Something you are (inherence: fingerprints, face, iris, compared by lowest crossover error rate). Bottom rows compare three strength levels: two items from the same category such as password plus PIN are not MFA; password plus SMS or app code is standard MFA that defeats stolen passwords but remains vulnerable to SIM swapping or real-time phishing relay; and FIDO2 keys, passkeys, or PKI smart cards are phishing-resistant MFA bound cryptographically to the genuine site.
svg h=600
<rect x="4" y="4" width="536" height="240" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="key-round" x="62" y="28" size="50" />
<text x="108" y="66" font-weight="500">Something you know</text>
<text class="ax sm" x="32" y="120">Knowledge factor</text>
<text class="sm" x="32" y="170">Passwords, PINs, security</text>
<text class="sm" x="32" y="210">questions</text>
<rect x="572" y="4" width="536" height="240" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="smartphone" x="630" y="28" size="50" />
<text x="676" y="66" font-weight="500">Something you have</text>
<text class="ax sm" x="600" y="120">Possession factor</text>
<text class="sm" x="600" y="170">Smart cards, tokens, apps,</text>
<text class="sm" x="600" y="210">FIDO2 security keys</text>
<rect x="1140" y="4" width="536" height="240" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="fingerprint-pattern" x="1198" y="28" size="50" />
<text x="1244" y="66" font-weight="500">Something you are</text>
<text class="ax sm" x="1168" y="120">Inherence (biometrics)</text>
<text class="sm" x="1168" y="170">Fingerprint, face, iris</text>
<text class="ax sm" x="1168" y="210">(lowest CER = most accurate)</text>
<rect x="4" y="276" width="1672" height="90" rx="10" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="332" font-weight="500">Not MFA:</text>
<text class="ax sm" x="214" y="332">Password + PIN (same category = still 1 factor; stolen or guessed together)</text>
<rect x="4" y="384" width="1672" height="90" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="440" font-weight="500">Standard MFA:</text>
<text class="ax sm" x="304" y="440">Password + SMS or app code (stops stolen logins; vulnerable to SIM swap or relay)</text>
<rect x="4" y="492" width="1672" height="98" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="32" y="550" font-weight="500">Phishing-resistant MFA:</text>
<text class="sm" x="460" y="550" fill="var(--on-tint)">FIDO2 security key, passkey, or PKI smart card (bound to genuine site)</text>
[phone]
svg h=1040 w=760
<rect x="4" y="8" width="752" height="142" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="key-round" x="56" y="28" size="46" />
<text x="98" y="62" font-weight="500">Knowledge (you know)</text>
<text class="ax sm" x="28" y="116">Passwords, PINs, security questions</text>
<rect x="4" y="170" width="752" height="142" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="smartphone" x="56" y="190" size="46" />
<text x="98" y="224" font-weight="500">Possession (you have)</text>
<text class="ax sm" x="28" y="278">Smart cards, tokens, apps, FIDO2 keys</text>
<rect x="4" y="332" width="752" height="142" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="fingerprint-pattern" x="56" y="352" size="46" />
<text x="98" y="386" font-weight="500">Inherence (you are)</text>
<text class="ax sm" x="28" y="440">Fingerprint, face, iris (lowest CER wins)</text>
<rect x="4" y="508" width="752" height="156" rx="12" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="558" font-weight="500">Not MFA (1 category)</text>
<text class="ax sm" x="28" y="608">Password + PIN are both knowledge,</text>
<text class="ax sm" x="28" y="644">so they count as only one factor</text>
<rect x="4" y="684" width="752" height="156" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="734" font-weight="500">Standard MFA (2+ categories)</text>
<text class="ax sm" x="28" y="784">Password + SMS or app code stops stolen</text>
<text class="ax sm" x="28" y="820">passwords, but fails on phishing relay</text>
<rect x="4" y="860" width="752" height="172" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="910" font-weight="500">Phishing-resistant MFA</text>
<text class="sm" x="28" y="960" fill="var(--on-tint)">FIDO2 keys, passkeys, PKI smart cards:</text>
<text class="sm" x="28" y="1000" fill="var(--on-tint)">cryptographically bound to the real site</text>
```

<MultipleChoice id="MCQ-ISC-00492">

A Kingfisher Industries employee clicked a link in a phishing email and entered her password and the six-digit code from her authenticator app on a convincing fake sign-in page. Within a minute, an attacker was reading her mailbox. Which authentication method would best prevent this kind of attack?

- Codes sent by text message instead of from the app
  > A text-message code can be typed into a fake page and relayed just like an app code, and it adds the risk of SIM swapping.
- Push notifications that the employee approves in the app
  > When the attacker relays her password to the real site, the real site sends a push request just as she expects one, so she is likely to approve it.
- Passwords of at least 16 characters
  > She typed her password into the fake page. A longer password is captured just as easily.
- [o] FIDO2 security keys tied to the genuine sign-in site
  > A FIDO2 key responds only to the site it was registered with, so a fake page cannot obtain anything that signs the attacker in, however convincing it looks.

The attack relayed both factors to the real site in real time, so any factor the user can type or approve can be stolen the same way. Phishing-resistant MFA, such as FIDO2 security keys, passkeys, or PKI-based smart cards, uses public key cryptography bound to the genuine site, so a look-alike page cannot obtain a response it can use. Text codes, app codes, and push approvals are all stronger than a password alone, but none of them resists this kind of phishing.

</MultipleChoice>

---

## Authorization Models {/* #authorization-models */}

Once a user is authenticated, **authorization** decides what that user may access and do. The blueprint names three models:

| Model | How Access Is Decided | Who Sets Permissions | Typical Use |
|---|---|---|---|
| **Discretionary access control (DAC)** | The owner of each resource decides who may use it | Individual resource owners | Small, flexible environments |
| **Role-based access control (RBAC)** | Permissions are attached to job roles, and users get the permissions of their roles | Administrators, based on job functions | Most business systems |
| **Mandatory access control (MAC)** | The system compares security labels on users (clearances) and data (classifications) | A central security policy the system enforces | Military, government, and other highly sensitive settings |

The models are put into effect through specific controls:

| Control | Description | Example |
|---|---|---|
| **Access control list (ACL)** | A list attached to a resource stating who may access it and how | A file share that gives the finance group read access and denies everyone else |
| **Account restrictions** | Limits on accounts to reduce risk | Login hours, session limits, lockout after failed attempts |
| **Physical barriers** | Physical controls on sensitive areas | Badge readers, mantraps, locked server rooms |

<Picture name="cabinet-guard" />

DAC is the most flexible but the least controlled, because each owner can grant access without oversight. MAC is the most restrictive and is impractical for most businesses. RBAC sits between them and is the most common model in business systems, so it is the one exam scenarios most often point to.

**Example:** **Polar Inc.** uses RBAC in its accounting system. The Staff Accountant role can enter journal entries but not approve them; the Controller role can approve entries but cannot change the chart of accounts. The roles themselves enforce segregation of duties.

Choosing a model is only the start. **Identity and access management (IAM)** keeps access right over time: access is **provisioned** only on an approved request, **reviewed** periodically by managers or system owners to confirm it is still needed, changed when people move jobs, and **removed** promptly when they leave. Administrator and other **privileged accounts** get tighter treatment: separate accounts used only for administrative work, MFA, logging of what they do, and access granted only for the time it is needed. These lifecycle steps are the access controls a service auditor most often tests, as the [Security Testing](./security-testing.md) chapter shows.

<MultipleChoice id="MCQ-ISC-00493">

A defense contractor's system gives each document a classification label and each user a clearance. The system grants access only when the clearance is at least as high as the label, and neither users nor document owners can change labels or share access. Which authorization model does the system use?

- Discretionary access control
  > Under discretionary access control, the owner of each resource decides who may use it. Here owners cannot grant access to anyone.
- [o] Mandatory access control
  > Mandatory access control enforces a central policy by comparing users' clearances with the classification labels on data, as this system does.
- Role-based access control
  > Role-based access control attaches permissions to job roles. Here access depends on clearances and labels, not on a person's role.
- Single sign-on
  > Single sign-on is an authentication technique that lets one login reach many applications. It decides how users prove who they are, not what they may access.

Authorization decides what an authenticated user may access. Under mandatory access control, the system compares security labels on users (clearances) with labels on data (classifications) and enforces the result; no user or owner can override it. That strictness suits military and government settings, while most businesses use role-based access control and small, flexible environments use discretionary access control.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00494">

Polar Inc.'s payroll system uses role-based access control and can be reached over the VPN at any hour. Payroll clerks work weekdays from 8 a.m. to 6 p.m., and Polar fears that an attacker could use a clerk's stolen password overnight or on a weekend. Which of the following controls best addresses this concern?

- An access control list on the payroll system's data files
  > An access control list states who may access a resource. The clerks are supposed to have access, so an attacker using a clerk's password passes the list.
- A badge reader on the door of the payroll office
  > A physical barrier keeps people out of the room, but the system can be reached over the VPN, so an attacker would not need to enter the office.
- Discretionary access control, with the payroll manager granting access
  > Switching to a model in which an owner grants access does not stop an attacker who holds a password the owner has already approved, and it gives up the central control of the role-based model.
- [o] Account restrictions allowing sign-ins only in working hours
  > Account restrictions limit when and how an account can be used. Blocking clerk sign-ins outside working hours means a stolen password cannot be used overnight or on weekends.

The role-based model decides what a clerk may do; the controls that implement it decide how, when, and where. Account restrictions, such as allowed sign-in hours, session limits, and lockout after failed attempts, narrow the window in which a stolen credential works. An access control list cannot tell a clerk from an attacker using the clerk's password, and a physical barrier does not stop remote access.

</MultipleChoice>

### Rule-Based and Attribute-Based Access Control {/* #rule-based-and-attribute-based-access-control */}

<Picture name="servers" />

The blueprint's three models are not the only ones; two more often appear in scenarios. **Rule-based access control** applies rules an administrator sets to every request, whoever makes it, such as a firewall's rule list or a rule that no one may sign in to the payroll system on weekends. Rule-based and role-based access control are both sometimes abbreviated RBAC, so read the scenario, not the acronym.

**Attribute-based access control (ABAC)** decides each request by evaluating a policy against attributes of the user (department, job level, approval limit), the resource (owner, classification, region), the action (read, approve, delete), and the environment (time, location, device health). A policy might say that a manager may approve an invoice if its cost center belongs to her department, the amount is within her approval limit, and the request comes from a company-managed device. Role-based access control would need a separate role for every combination of department and limit; ABAC states the same thing in one policy. Because it can weigh device health and location on every request, ABAC suits zero trust designs. The price is complexity: policies are harder to write, test, and review than a list of roles.

**Example:** **Panda Industries** lets regional sales managers see customer records only for their own region, and only from company-managed laptops. When a manager moves from the East region to the West, she sees the West's records as soon as HR updates her region attribute, with no new role to create.

```drawing
# Four authorization models, from owner choice to context-aware policy
text: Four models compared along a spectrum from most flexible to strictest and most context-aware. Discretionary access control (DAC) lets each resource owner grant access, fitting small flexible teams with minimal oversight. Role-based access control (RBAC) attaches permissions to job roles managed by administrators, fitting most business systems and enforcing segregation of duties. Mandatory access control (MAC) compares user clearances with data classification labels under a central policy no owner can override, fitting classified government environments. Attribute-based access control (ABAC) evaluates user, resource, action, and environment attributes in one policy, fitting zero trust designs at the cost of higher policy complexity.
svg h=570
<text class="ax sm" x="4" y="34">Most flexible</text>
<text class="ax sm" x="1676" y="34" text-anchor="end">Strictest / most granular</text>
<path d="M240 24H1250M1236 14L1250 24L1236 34" fill="none" stroke="var(--road)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="70" width="398" height="492" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="122" font-weight="500">DAC</text>
<text class="ax sm" x="32" y="164">Discretionary</text>
<path d="M32 190H374" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="32" y="236">Who decides</text>
<text class="sm" x="32" y="276" font-weight="500">Resource owner</text>
<text class="ax sm" x="32" y="340">How access works</text>
<text class="sm" x="32" y="380">Owner shares via ACL</text>
<text class="ax sm" x="32" y="444">Best fit and limit</text>
<text class="sm" x="32" y="484">Small teams; least</text>
<text class="sm" x="32" y="524">central oversight</text>
<rect x="430" y="70" width="398" height="492" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="458" y="122" font-weight="500">RBAC</text>
<text class="sm" x="458" y="164" fill="var(--on-tint)">Role-based (common)</text>
<path d="M458 190H800" stroke="var(--green)" stroke-width="2" />
<text class="sm" x="458" y="236" fill="var(--on-tint)">Who decides</text>
<text class="sm" x="458" y="276" font-weight="500">Administrators</text>
<text class="sm" x="458" y="340" fill="var(--on-tint)">How access works</text>
<text class="sm" x="458" y="380">Rights tied to job roles</text>
<text class="sm" x="458" y="444" fill="var(--on-tint)">Best fit and limit</text>
<text class="sm" x="458" y="484">Most business ERPs;</text>
<text class="sm" x="458" y="524">can multiply roles</text>
<rect x="856" y="70" width="398" height="492" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="884" y="122" font-weight="500">MAC</text>
<text class="ax sm" x="884" y="164">Mandatory</text>
<path d="M884 190H1226" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="884" y="236">Who decides</text>
<text class="sm" x="884" y="276" font-weight="500">Central policy only</text>
<text class="ax sm" x="884" y="340">How access works</text>
<text class="sm" x="884" y="380">Clearance vs. label</text>
<text class="ax sm" x="884" y="444">Best fit and limit</text>
<text class="sm" x="884" y="484">Classified data; too</text>
<text class="sm" x="884" y="524">rigid for most firms</text>
<rect x="1282" y="70" width="394" height="492" rx="12" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="1310" y="122" font-weight="500">ABAC</text>
<text class="ax sm" x="1310" y="164">Attribute-based</text>
<path d="M1310 190H1648" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="1310" y="236">Who decides</text>
<text class="sm" x="1310" y="276" font-weight="500">Central policy engine</text>
<text class="ax sm" x="1310" y="340">How access works</text>
<text class="sm" x="1310" y="380">User, resource, device</text>
<text class="ax sm" x="1310" y="444">Best fit and limit</text>
<text class="sm" x="1310" y="484">Zero trust; complex</text>
<text class="sm" x="1310" y="524">to write and audit</text>
[phone]
svg h=964 w=760
<rect x="4" y="8" width="752" height="220" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="56" font-weight="500">DAC (Discretionary)</text>
<text class="ax sm" x="28" y="106">Owner sets permissions via ACLs</text>
<text class="sm" x="28" y="154">Most flexible for small teams, but least</text>
<text class="sm" x="28" y="194">central oversight over who gets access</text>
<rect x="4" y="250" width="752" height="220" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="298" font-weight="500">RBAC (Role-based, most common)</text>
<text class="sm" x="28" y="348" fill="var(--on-tint)">Administrators tie permissions to job roles</text>
<text class="sm" x="28" y="396">Fits most business systems and enforces</text>
<text class="sm" x="28" y="436">segregation of duties cleanly</text>
<rect x="4" y="492" width="752" height="220" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="540" font-weight="500">MAC (Mandatory)</text>
<text class="ax sm" x="28" y="590">System compares clearance to data label</text>
<text class="sm" x="28" y="638">Strictest central policy; owners cannot</text>
<text class="sm" x="28" y="678">override it (military and government)</text>
<rect x="4" y="734" width="752" height="222" rx="12" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="782" font-weight="500">ABAC (Attribute-based)</text>
<text class="ax sm" x="28" y="832">One policy weighs user, data, device, time</text>
<text class="sm" x="28" y="880">Suits zero trust and avoids role sprawl,</text>
<text class="sm" x="28" y="920">but harder to design, test, and review</text>
```

<MultipleChoice id="MCQ-ISC-00495">

Kodiak Corp.'s expense system lets a user approve an expense report only if the submitter is in the user's department, the amount is within the user's approval limit, and the request comes from a company-managed device during business hours. Kodiak has 12 departments and five approval limits. Which authorization model does this describe?

- [o] Attribute-based, because one policy weighs facts about each request
  > Each decision weighs attributes of the user (department, approval limit), the resource (the submitter's department and the amount), and the environment (the device and the time) against one policy.
- Discretionary, because each department head decides who may approve
  > Under discretionary access control, the owner of each resource decides who may use it. No department head grants access here; a central policy evaluates each request.
- Mandatory, because the system enforces the policy centrally
  > Central enforcement is not enough to make a model mandatory. Mandatory access control compares a user's clearance with a classification label on the data, and Kodiak's policy weighs departments, amounts, devices, and time instead.
- Role-based, because approval rights depend on each user's job
  > Role-based access control grants the permissions attached to a job role. Matching every department and approval limit would take a separate role for each of 60 combinations, and roles alone do not consider the device or the time of a request.

Attribute-based access control evaluates each request against a policy that combines attributes of the user, the resource, the action, and the environment. Kodiak's rule combines the user's department and approval limit, the expense report's department and amount, and the device and time of the request. Expressing the same rule with roles would take 12 × 5 = 60 roles, and the roles alone still could not check the device or the time.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Network protection | Segmentation, VPNs, wireless security, endpoint security, hardening, and IDS/IPS work together |
| Vulnerability management | Discover, scan, prioritize, remediate, verify; scanning finds weaknesses, penetration testing exploits them |
| Defense in depth | Layers of different physical, technical, and administrative controls, so one failure is not fatal |
| Access principles | Least privilege limits the level of access, need to know limits the information, zero trust verifies every request, allowlisting denies by default |
| Acceptable use | Sets the rules for technology use, including BYOD |
| COSO and cyber risk | *Managing Cyber Risk in a Digital Age* applies the five ERM components to cyber risk |
| Control timing | Preventive stops, detective finds, corrective repairs |
| Authentication | MFA needs factors from different categories; match the technique to the scenario |
| Authorization | DAC (owners decide), RBAC (roles decide), MAC (labels decide); IAM keeps access current through provisioning, review, and prompt removal |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00056 */} **Kingfisher Industries**' security team proposes that every user, in the office or remote, must authenticate and be authorized for each resource they use, with no trust based on network location. Which principle is this, and how does it differ from the traditional approach?

2. {/* #PRB-ISC-00057 */} **Bear Co.** is breached through a known vulnerability with a CVSS score of 9.2. A patch had been available for 45 days but was never applied. The IT director says the intrusion detection system should have prevented the attack. Identify **two** problems.

3. {/* #PRB-ISC-00058 */} **Bear Co.** is setting up access to a new ERP system for 200 users in 15 departments, each with defined functions such as accounts payable, accounts receivable, and payroll. Which authorization model fits best, and how should Bear Co. use it to enforce segregation of duties?

:::tip[Answers]

1. **Zero trust.** The traditional "castle and moat" model trusts everyone inside the network perimeter. Zero trust trusts no location: an employee at headquarters is verified as carefully as one working from home, with checks on identity and device and only the minimum access granted.

2. **First,** a critical vulnerability (CVSS 9.2) went unpatched for 45 days, a failure of vulnerability and patch management. **Second,** the IT director misunderstands the IDS. An intrusion **detection** system alerts; it does not block. Blocking requires an intrusion **prevention** system, and even an IPS may miss an exploit it has no signature for, which is why prompt patching matters.

3. **Role-based access control (RBAC).** With many users in defined job functions, Bear Co. can attach permissions to roles such as AP Clerk, AR Manager, and Payroll Specialist instead of to individuals. To enforce segregation of duties, it should design the roles so that conflicting permissions never sit in the same role (for example, the ability to create a vendor and the ability to approve payments to vendors), and check that no user is assigned two conflicting roles.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00496">

Panda Industries runs its order system on 40 virtual machines and containers in a public cloud. It wants each workload to have its own security policy, so that an attacker who takes control of one container cannot reach the others, including those on the same virtual network. Which segmentation technique meets this goal?

- Air gap
  > An air gap isolates a system physically from every other network. Cloud workloads that must talk to each other and to customers cannot be air-gapped.
- DMZ (demilitarized zone)
  > A DMZ is a perimeter network for public-facing services. It separates the internet from the internal network, not each workload from its neighbors.
- [o] Microsegmentation
  > Microsegmentation draws fine-grained boundaries around individual workloads, giving each virtual machine or container its own security policy, and it is common in cloud environments.
- VLANs
  > VLANs separate traffic into logical groups, but workloads in the same VLAN can still reach one another, which is what Panda wants to prevent.

Segmentation limits an attacker's lateral movement by dividing a network into zones with their own access rules. The techniques differ in how fine the zones are: VLANs group systems, a DMZ holds public-facing services at the perimeter, and an air gap cuts a system off entirely. Microsegmentation goes down to the individual workload, which is what Panda needs to keep a compromised container from reaching its neighbors.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00497">

Grizzly Inc. is opening a branch office whose 30 employees will use the accounting system at headquarters throughout the day. Grizzly wants all traffic between the branch's network and headquarters' network to cross the internet through an encrypted tunnel, without each employee having to start a connection. Which of the following solutions meets this need?

- A remote access VPN client installed on each branch computer
  > A remote access VPN connects one user's device at a time, and each employee would have to start the connection. It suits people working from home, not a whole office.
- [o] A site-to-site VPN between the two networks
  > A site-to-site VPN connects two whole networks, so every device at the branch reaches headquarters through the encrypted tunnel without any action by employees.
- Split tunneling for the branch's internet traffic
  > Split tunneling is a VPN setting that lets some traffic bypass the tunnel. It does not create a connection, and it weakens the protection Grizzly wants.
- A separate guest Wi-Fi network at the branch
  > A guest network keeps visitors off the corporate network. It neither connects the branch to headquarters nor encrypts traffic across the internet.

A VPN creates an encrypted tunnel across a public network. A remote access VPN connects an individual user, such as an employee working from home, and a site-to-site VPN connects two whole networks, such as headquarters and a branch office. Grizzly wants the branch's whole network connected all day without action by employees, which is what a site-to-site VPN does.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00498">

Bear Co.'s patch policy uses CVSS severity ratings and requires critical vulnerabilities to be remediated within 7 days, high within 30 days, and medium within 90 days. A scan reports vulnerabilities scored 9.0, 8.9, 7.0, and 6.9. Within how many days must Bear remediate those scored 9.0 and 7.0, respectively?

- [o] 7 days; 30 days
  > A score of 9.0 is the bottom of the critical range (9.0-10.0), and 7.0 is the bottom of the high range (7.0-8.9), so the deadlines are 7 days and 30 days.
- 7 days; 90 days
  > This rates 7.0 as medium. The medium range ends at 6.9, so a score of 7.0 is high.
- 30 days; 30 days
  > This rates 9.0 as high. The high range ends at 8.9, so a score of 9.0 is critical.
- 30 days; 90 days
  > This puts both scores in the band below, as if each range began just above its boundary. Each CVSS range includes its lower boundary, so 9.0 is critical and 7.0 is high.

CVSS rates severity from 0.0 to 10.0: low is 0.1-3.9, medium 4.0-6.9, high 7.0-8.9, and critical 9.0-10.0. The 9.0 vulnerability is critical and must be fixed within 7 days; the 7.0 vulnerability is high and must be fixed within 30 days. Which systems are affected matters when Bear decides the order of work within each deadline, but under this policy it does not change the deadline.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00499">

Bear Co. is reviewing four of the controls that protect its financial systems. Which of the following is both a technical control and primarily a detective control?

- A locked door on the server room
  > A lock is a physical control, and it stops entry rather than discovering it, so it is preventive.
- Background checks before hiring
  > Background checks are an administrative control applied before anyone is given access, so they are preventive.
- An intrusion prevention system
  > An IPS is a technical control, but it blocks attacks automatically, so its primary classification is preventive.
- [o] Log analysis in a SIEM
  > Log analysis is built into technology, which makes it technical, and it discovers events during or after they happen, which makes it detective.

Controls can be classified two ways at once. By type, they are physical, technical, or administrative; by timing, they are preventive, detective, or corrective. The lock is physical and preventive, background checks are administrative and preventive, and the IPS is technical and preventive. Only log analysis in a SIEM is both technical and detective.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00500">

Grizzly Inc. installs application allowlisting on all of its workstations. How is allowlisting primarily classified, and what happens when an employee tries to run a program that is not on the approved list, respectively?

- Detective; the program runs and IT is alerted
  > This describes monitoring, which finds unapproved software after it has run. Allowlisting decides before a program starts whether it may run at all.
- Detective; the program is blocked
  > Blocking a program before it runs stops the event from happening. That makes the control preventive, not detective.
- [o] Preventive; the program is blocked
  > Allowlisting denies everything not explicitly approved, so an unapproved program never starts. Stopping an event before it happens makes it preventive.
- Preventive; the program runs until it is flagged as malicious
  > Letting everything run until it is identified as bad is how a denylist works. Allowlisting blocks anything not on the list by default.

An allowlist permits only explicitly approved items and denies everything else by default, which is why it can stop malware no one has seen before. Because it acts before a program runs, it is a preventive control, like a firewall or access control list. A denylist, by contrast, lets anything run that is not known to be bad.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00501">

Polar Inc. lets employees read work email and documents on their personal phones. It learns that several employees copy work documents into a free note-taking app that stores its data on the app maker's servers, outside Polar's control. Which BYOD policy response addresses this risk most directly?

- Requiring encryption and a passcode on every enrolled phone
  > Encryption and a passcode protect data on a lost phone. Documents copied to the note-taking app's servers have left the phone and Polar's protection.
- Requiring a minimum operating system version for access
  > A current operating system addresses outdated, insecure devices. It does not control which apps can reach corporate data.
- Stating what Polar can and cannot see on personal phones
  > A clear statement answers employees' privacy concerns. It does nothing to keep work documents out of unapproved apps.
- [o] Allowing access to work data only through approved apps
  > Restricting corporate data to approved apps, usually inside a managed container, keeps it from being copied into apps Polar has not vetted.

A BYOD policy matches each risk with a response. Unapproved apps reaching corporate data are answered by allowing access only through approved apps, typically within a managed work container that blocks copying data out. Encryption and passcodes answer lost devices, a minimum operating system version answers outdated devices, and a clear statement of what the organization can see answers privacy concerns.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00502">

Polar Inc.'s risk committee keeps watch for substantial changes in the business. After order processing moves to a cloud provider, it considers whether its approach to cyber risk still works and improves it. Under COSO's *Managing Cyber Risk in a Digital Age*, which enterprise risk management component does this activity fall under?

- Governance and culture
  > Governance and culture covers the board's oversight of cyber risk and a culture in which security is everyone's job. The committee's work here is responding to a change, not setting oversight or culture.
- Performance
  > Performance covers identifying, assessing, and prioritizing individual cyber risks and choosing responses. Watching for substantial changes and improving the approach as a whole is a different component.
- [o] Review and revision
  > This component covers watching for changes, such as new technology or new threats, that alter the organization's cyber risk, and improving its approach in response.
- Information, communication, and reporting
  > This component covers getting cyber risk information to the right people, including the board. The committee's activity is reconsidering and improving the approach.

The guide applies the five components of COSO's enterprise risk management framework to cyber risk. Review and revision is the component in which an organization watches for substantial changes, such as a move to the cloud, that alter its cyber risk, and revises its approach so that it keeps working. Which component applies depends on the activity, not on who performs it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00503">

Panda Industries plans to let employees reach its email, payroll, expense, and file-sharing applications through single sign-on, so they will have one password to remember instead of four. Which of the following controls should Panda pair with single sign-on?

- [o] Multi-factor authentication at the single sign-on
  > One sign-in now opens every application, so a stolen single sign-on login exposes all of them. Requiring MFA at that one sign-in protects everything behind it.
- A separate password for each application behind it
  > Separate passwords would undo the benefit of single sign-on, fewer passwords to manage. The fix is to strengthen the one sign-in, not to add more.
- Discretionary access control by each application's owner
  > Letting owners decide who may use each application changes authorization, not authentication. It does not protect a stolen single sign-on login.
- Longer retention of each application's sign-in logs
  > Longer retention helps an investigation after the fact. It does nothing to stop a stolen login from opening every application.

Single sign-on gives users one authentication for many applications, so they have fewer passwords to manage and are less tempted to write them down or reuse them. The trade-off is concentration: whoever steals that one login gets everything. That is why single sign-on should be paired with multi-factor authentication, so that a stolen password alone is not enough.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00504">

In March, a Kodiak Corp. accountant moved from payroll to accounts receivable and was given that role. In October, she can still change employees' bank details through her old payroll role. Managers review access each December. Which principle does her access violate, and which identity and access management step failed, respectively?

- Least privilege; removing access when people leave
  > She has not left Kodiak. Removing access on departure is a different step; what happened here was a change of job.
- [o] Least privilege; changing access when people move jobs
  > Payroll rights she no longer needs give her more than the minimum access her duties require, and the failure came when her job changed and her old access was not taken away.
- Least privilege; provisioning access only on approved requests
  > Her accounts receivable role was granted on an approved request. The problem is the access that was not removed, not the access that was granted.
- Allowlisting; changing access when people move jobs
  > Allowlisting permits only approved items, such as programs or network addresses. It does not set how much access a user holds.

Least privilege gives users only the minimum access their duties require. Identity and access management keeps access right over time: it is provisioned on an approved request, reviewed periodically, changed when people move jobs, and removed promptly when they leave. The step that failed is the change on transfer, which left her able to change bank details in a department she no longer works in. Kodiak's December review has not happened yet, so it has not had the chance to catch the problem.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00505">

At Kodiak Partners, an architecture firm, architects decide who may open the files they create on a shared drive, and no one reviews those decisions. Several have given everyone access to client contracts that only each project's team needs. Which authorization model does the firm use, and which principle do these grants violate, respectively?

- Mandatory access control; need to know
  > Under mandatory access control, the system compares clearances with labels, and no owner can grant access. Here each architect grants access at will.
- Role-based access control; need to know
  > Under role-based access control, administrators attach permissions to job roles. Here each file's owner sets access file by file.
- Discretionary access control; allowlisting
  > The model is discretionary, but allowlisting permits only approved items, such as programs or email senders. It does not divide information among users.
- [o] Discretionary access control; need to know
  > Each owner decides who may use his or her files, which is discretionary access control, and giving the whole firm contracts that only each project's team needs violates need to know.

Discretionary access control is the most flexible model and the least controlled, because each owner can grant access without oversight. Kodiak Partners shows the risk: owners have opened client contracts to the whole firm. Need to know limits access to specific information to the people who need it for their jobs, here each project's team.

</MultipleChoice>
