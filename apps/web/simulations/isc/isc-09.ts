import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, ol, p, picker } from "../build";

// The home page's sample for ISC (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const control = picker(["Preventive", "Detective", "Corrective"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00081",
    title: "Types of controls",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/textbooks/isc/security/mitigation",
    exhibits: [
      exhibit(
        "controls",
        "Security Controls",
        ol(
          "An employee who signs in from outside the office enters a password and a code from a phone app.",
          "A system compares network traffic with the patterns of known attacks and alerts the security team to a match. It blocks nothing.",
          "After ransomware encrypts a server, the IT team wipes the server and restores its files from the last clean backup.",
          "The firewall drops any incoming traffic that is not on a list of approved connections.",
          "Each month, an analyst compares the active user accounts with the list of current employees and reports any account with no employee.",
          "When malware reaches a laptop, the security team takes the laptop off the network and removes the malware.",
        ),
      ),
      exhibit(
        "basis",
        "Basis for Classification",
        p(
          "Panda classifies each control by what the control itself does to a security event, and not by what someone may do later because of it.",
        ),
      ),
    ],
    body: [
      p(
        "Panda Industries is documenting the security controls in the exhibits. In column B, select the type of each control.",
      ),
      grid("controls", [290, 220], [
        [head("Control"), head("Type")],
        [
          cell("1. Password and phone code"),
          control("Preventive", "A second factor stops someone with a stolen password before they get in."),
        ],
        [
          cell("2. Alerts on attack patterns"),
          control("Detective", "An intrusion detection system finds a likely attack and alerts people to it, and does not stop it."),
        ],
        [
          cell("3. Restore from backup"),
          control("Corrective", "Restoring the files brings operations back to normal after the damage is done."),
        ],
        [
          cell("4. Firewall rules"),
          control("Preventive", "The firewall keeps unapproved traffic from reaching the network at all."),
        ],
        [
          cell("5. Monthly account review"),
          control("Detective", "The comparison finds accounts that should have been closed already, and removing them is a later step."),
        ],
        [
          cell("6. Infected laptop isolated"),
          control("Corrective", [
            "Isolating and cleaning the laptop limits the damage of an event that has already happened.",
            drawing(`
id: FIG-ISC-00787
# What the control does to the event gives its type
text: Three columns. A preventive control stops the event: the phone code and the firewall. A detective control finds it: the alerts and the account review. A corrective control repairs what it did: the restored backup and the cleaned laptop.
buckets h=190
- ![firewall] Preventive: stops it
  - Phone code
  - Firewall rules
- ![siren] Detective: finds it
  - Attack alerts
  - Account review
- ![tool-cabinet] Corrective: repairs it
  - Restored backup
  - Cleaned laptop
`),
          ]),
        ],
      ]),
    ],
  },
];
