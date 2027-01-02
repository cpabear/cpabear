"""Voices a video's script and times it.

    python videos/narrate.py videos/far/2-11-the-indirect-method [--draft]

Reads script.md in the video's folder, voices it, writes captions.srt beside it,
and runs build.mjs, which lays out the screens to the narration's times. The
narration and the composition go to videos/build/, which git ignores.

With --draft, a scene that has not been voiced yet is timed by its length and
left silent, so the screens can be worked out before the voice, which costs
credits, is asked for it. A draft can be rendered too, as a video with no voice.
Its times are guesses, so its captions go beside it in videos/build/ instead.

ISC has a voice of Mistral's, Voxtral's Rob, and needs an API key in
MISTRAL_API_KEY. MOSS-TTS-2.0-Pro-Preview voices (Brendon, Boyd, Reece, Gillian,
Wren, Tegan) need one in MOSS_TTS_API_KEY (or MOSS_API_KEY). The other sections have one of ElevenLabs's,
and need one in ELEVENLABS_API_KEY. See videos/README.md for the script's format
and for the setup.
"""

import base64
import hashlib
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path

import numpy as np
import soundfile as sf
from num2words import num2words

RATE = 48000
FRAME = 1 / 30
KEPT = Path(os.environ.get("VOICE_CACHE", Path.home() / ".cache/cpabear-videos/voiced"))  # so only changed scenes are voiced again
VOICE = "DODLEQrClDo8wCz460ld"  # "Lauren", from ElevenLabs's voice library
MODEL = "eleven_v4_turbo"
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75}
FORMAT = "mp3_44100_192"
AT_ONCE = 4  # requests at a time; the Creator plan allows 5
COST = 0.5  # credits a character at the model's listed rate; about 0.22 was charged in December 2026
PACE = 0.07  # seconds a character, for a draft: what this voice takes, with its pauses

# ISC's voice, from Mistral
ROB = "voice_485"  # "Rob", American English, one of Voxtral's own voices
ROB_MODEL = "voxtral-mini-tts-3-1"  # a public preview
ROB_SETTINGS = {"expressiveness": 2, "language": "en"}
ROB_FORMAT = "wav"  # 24 kHz, 16 bits
ROB_PACE = 0.062  # seconds a character, for a draft
PRICE = 13  # dollars for a million characters, in December 2026
ASK_AT = 900_000  # characters sent in all, a little under $12: ask the project's owner before going past it
SENT = KEPT.parent / "voxtral-characters.txt"  # how many were in each request

# MOSS-TTS-2.0-Pro-Preview voices, from MOSS AI
MOSS_VOICES = {
    "Brendon": "4bcd6ea2-e8b8-479b-ab2d-d982c83fdc74",  # "Brendon - Casual, Professional and Kind", American English
    "Boyd": "9109618f-904f-446c-abe3-fff73baa4ee1",     # "Boyd - Deep, Friendly and Conversational", American English
    "Reece": "9fd8f66d-fe5f-464d-97b3-20aef577d312",    # "Reece - Neutral and Calm", American English
    "Gillian": "f7f1fc2e-048b-40cc-8f01-e7d5e33658d2",  # "Gillian - Clear, Confident and Calm", American English
    "Wren": "82e1702b-3b06-4723-8861-d5765619db17",     # "Wren - Clear, Lively and Conversational", American English
    "Tegan": "a3df8429-e2d4-4cba-a05b-2d0b27e11927",    # "Tegan - Youthful, Natural and Conversational", American English
}
MOSS_MODEL = "moss-tts-2.0-pro-preview-2026-12-15"  # pinned snapshot
MOSS_SETTINGS = {"language": "English", "text_normalization_mode": "basic"}
MOSS_FORMAT = "mp3"
MOSS_PACE = 0.06  # seconds a character, for a draft
MOSS_PRICE = 3  # dollars for a million characters (~CNY 0.20 / 10K characters)
MOSS_ASK_AT = 4_000_000  # characters sent in all, about $12: ask the project's owner before going past it
MOSS_SENT = KEPT.parent / "moss-characters.txt"  # how many were in each request

TITLE = 4.6  # how long the title card shows, with the opening music
LEAD_IN = 5.85  # when the voice begins: the music fades out on the first slide before it
SCENE_GAP = 1.1  # between scenes, at least
# A slide stays a little after its last sentence, so there is time to take it in: this long after the last word, and
# after the last thing that came onto it. The next slide is there this long before its first word.
READ, SEEN, AHEAD = 1.5, 2.8, 0.45
TAIL = 3.0  # after the last word
OPENING = Path(__file__).parent / "kit/opening.mp3"  # the music under every title card
MUSIC = -23  # how loud it is, in LUFS
STILL = 0.003  # the level of a pause in a recording
LOUDNESS = -16  # LUFS
CAPTION_LENGTH = 74  # characters in one caption, over two lines

# What the voice should say for names and short forms it would get wrong. PRONUNCIATION.md says how each should sound.
SPOKEN = {
    "cpabear.com": "CPA bear dot com", "Co.'s": "Company's", "Co.": "Company", "Inc.'s": "Ink's", "Inc.": "Ink", "U.S.": "U S", "vs.": "versus",
    "GAAP": "gap", "FASB": "fazbee", "GASB": "gazbee", "GAGAS": "gay gas", "GAAS": "gas", "FAR": "far", "CECL": "Cecil", "OPEB": "oh-peb", "APIC": "A pick",
    "PP&E": "P P and E", "MD&A": "M D and A", "R&D": "R and D", "10-K": "ten K", "10-Q": "ten Q", "8-K": "eight K", "M-1": "M one", "M-3": "M three", "5a": "five A", "5c": "five C",
    # The exam's sections, with FAR above: "awed" is the start of "audit", and the g of REG is hard
    "AUD": "awed", "REG": "reg", "BAR": "bar", "ISC": "I S C", "TCP": "T C P",
    # AUD
    "ICFR": "I C F R", "SOC": "sock", "SAS": "sass", "SSARS": "sars", "SSAE": "S S A E", "SQMS": "S Q M S", "SEFA": "see-fa", "NOCLAR": "no-clar", "CAM": "cam", "CAMs": "cams", "KAM": "kam",
    "KAMs": "kams", "ERISA": "a-rissa", "AU-C": "A U C", "AR-C": "A R C", "AT-C": "A T C", "RMM": "R M M", "AUP": "A U P", "ERP": "E R P", "AI": "A I", "IT": "I T", "HR": "H R", "ID": "I D",
    # REG and TCP
    "MACRS": "makers", "MAGI": "modified A G I", "AGI": "A G I", "QBI": "Q B I", "E&P": "E and P", "AE&P": "A E and P", "AAA": "triple A", "FBAR": "eff-bar", "SALT": "salt", "FUTA": "foota",
    "SE": "S E", "IRA": "I R A", "IRAs": "I R A's", "HSA": "H S A", "AMT": "A M T", "DRD": "D R D", "UCC": "U C C", "PMSI": "P M S I", "DNI": "D N I", "NIIT": "N I I T", "UBTI": "U B T I",
    "REIT": "reet", "FCPA": "F C P A", "10b-5": "ten B five", "SRLY": "surly", "NUBIG": "new-big", "CNOL": "C N O L", "QTIP": "Q tip", "VAT": "vat", "S&P": "S and P", "ISO": "I S O", "ISOs": "I S O's",
    "NQSO": "N Q S O", "NQSOs": "N Q S O's", "Schedule K-1": "Schedule K one", "K-1": "K one", "K-1s": "K ones", "W-2": "W two", "W-4": "W four",
    # BAR
    "SOFR": "so-fer", "EBIT": "ee-bit", "EBITDAR": "ee-bit-dar", "WACC": "whack", "NOPAT": "no-pat", "CAPM": "cap-em", "IPR&D": "I P R and D", "NPV": "N P V", "CODM": "C O D M",
    "NICA": "N I C A", "MAPE": "M A P E", "SBITA": "S B I T A", "SBITAs": "S B I T A's",
    # ISC
    "NIST": "nist", "COBIT": "co-bit", "HIPAA": "hippa", "SIEM": "sim", "CISO": "see-so", "NULL": "null", "SQL": "S Q L", "I&T": "I and T", "PHI": "P H I", "DMZ": "D M Z", "DDoS": "dee-doss", "VLAN": "vee-lan", "VLANs": "vee-lans",
}
# Short forms it reads well by itself, as a word (FIFO) or a letter at a time (AOCI).
KNOWN = set(
    "IBM GE ABO ACFR AFS AICPA ALS AOCI ARO ASC ASU AVCO CEO CFO CIP COGS COSO CPA DTA DTL EBITDA EPS FICA FIFO FOB FV HTM IFRS IPO IRS LCM LCNRV LIFO LLC LLP MCQ NAV "
    "NCI NFP NOL NRV OCI PBO PCAOB PPS PV ROA ROE ROI ROU RSI SEC TBS TCJA US VIE WIP "
    "AS DOL GAO GDPR IASB OMB QC SOX WMS LP SSTB AOTC QSST ESBT RUPA OPR AFSP QIP AFR FSA RMD CTI CFC QCD PTET DSUE QSBS "
    "IRR DSO DIO DPO CTA EVA EOQ ERM XBRL ESG SAR CVP SWOT JIT CSF DSS PCI CRM VPN TLS IDS IPS ETL CIO MTBF MFA DLP DFD BPMN RPA RAID CSP HHS EU CIS SP DC PO AIS PIN USB URL PDF CSV "
    "OFS OFU ISF TFP KPI CPI HTML MAD IP SSP FASAB NVIDIA ASARCO FIRPTA".split()
)
# Rob says letters as one word when they are written as one (ERP, not E R P), and these need a spelling of their own.
ROB_SPOKEN = {
    "PHI": "PH I", "CSOC": "C-S-O-C", "CUEC": "CU EC", "SQL": "S-Q-L", "US": "U.S.", "EU": "E.U.", "IT": "I.T.", "AI": "A.I.",
    "PI": "P-I", "MEA": "M-E-A", "ATC": "A-T-C", "PIN": "pin", "dee-doss": "dee doss", "awed": "AUD", "reg": "REG",
}
# And these need their sounds, in Mistral's phonetic letters, since no spelling is right every time ("reg." came out as "regular").
ROB_SOUNDS = {
    "AUD": ["ɔ", "d"], "REG": ["ɹ", "ɛ", "g"], "columnar": ["k", "ə", "l", "ʌ", "m", "n", "ɚ"], "Columnar": ["k", "ə", "l", "ʌ", "m", "n", "ɚ"],
    "waff": ["w", "æ", "f"],
    "ay": ["eɪ"],  # what is left of "birthday" in ISC 8.3
}
# MOSS-specific plain-ASCII rewrites applied inside moss_says() for align.py, leaving Lauren and Rob hashes untouched.
MOSS_SPOKEN = {
    "A pick": "APIC", "gay gas": "gagas", "PV": "P V",
    "SSAEs": "S S A E's", "SSARSs": "sarses", "CUECs": "C U E C's", "CSOCs": "C S O C's", "ITGCs": "I T G C's",
}
# Pronunciations sent to MOSS-TTS-2.0-Pro-Preview as strict Pro IPA (primary stress, syllable dots, ɹ/ɡ, no length marks).
# Keyed on the ASCII spoken words produced by moss_says() so align.py still aligns plain English letters.
MOSS_IPA = {
    "gap": "/ˈɡæp/", "Cecil": "/ˈsi.səl/", "makers": "/ˈmeɪ.kəɹz/",
    "fazbee": "/ˈfæz.bi/", "gazbee": "/ˈɡæz.bi/", "sars": "/ˈsɑɹz/", "sarses": "/ˈsɑɹ.zɪz/",
    "reg": "/ˈɹɛɡ/", "gagas": "/ˈɡæ.ɡəs/",
    "oh-peb": "/ˈoʊ.pɛb/", "so-fer": "/ˈsoʊ.fəɹ/", "whack": "/ˈwæk/", "ee-bit-dar": "/ˈi.bɪt.dɑɹ/",
    "sim": "/ˈsɪm/", "see-so": "/ˈsi.soʊ/", "co-bit": "/ˈkoʊ.bɪt/", "a-rissa": "/əˈɹɪs.ə/",
    "columnar": "/kəˈlʌm.nəɹ/", "escheat": "/ɪsˈtʃit/", "pro rata": "/ˈpɹoʊ/ /ˈɹeɪ.tə/",
    "router": "/ˈɹaʊ.təɹ/", "lien": "/ˈlin/", "scienter": "/saɪˈɛn.təɹ/", "ferp-tuh": "/ˈfɜɹp.tə/", "shah": "/ˈʃɑ/", "nas-ba": "/ˈnæz.bə/",
}
# Case-sensitive MOSS overrides for uppercase acronyms and proper names so ordinary English words never collide.
MOSS_IPA_EXACT = {
    "LIFO": "lie-foe", "FIFO": "fye-foe", "FICA": "/ˈfaɪ.kə/", "SOX": "/ˈsɑks/", "APIC": "/ˈeɪ.pɪk/",
    "WAF": "/ˈwæf/", "DAC": "/ˈdæk/", "MAC": "/ˈmæk/", "RBAC": "/ˈɑɹ.bæk/", "NASBA": "/ˈnæz.bə/", "DIF": "/ˈdɪf/",
    "FIRPTA": "/ˈfɜɹp.tə/", "Jedi": "/ˈdʒɛ.daɪ/", "JEDI": "/ˈdʒɛ.daɪ/", "FASAB": "/ˈfæz.æb/",
    "LeBoeuf": "/ləˈbʌf/", "ASARCO": "/əˈsɑɹ.koʊ/", "Dynegy": "/ˈdaɪ.nə.dʒi/", "Touche": "/ˈtuʃ/",
}
# Short forms that start with A. In any other run of letters, such as "A D M Z" for "a DMZ", the A is a word.
WITH_A = {"AI", "AP", "AR", "ACL", "AES", "API", "APT", "ATC", "AICPA"}
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"
# After a dollar amount and one of these, "a $500 gain" is "a five hundred dollar gain".
THINGS = (
    "adjustment|advance|allowance|asset|balance|bill|bond|bonus|building|carrying|charge|check|computer|contract|cost|coupon|credit|debit|decrease|"
    "deduction|deposit|difference|discount|dividend|donation|error|expense|fee|gain|gap|gift|grant|impairment|increase|invoice|jump|lease|liability|"
    "limit|loan|loss|machine|note|order|par|payable|payment|penalty|phone|pledge|plug|premium|price|profit|purchase|receivable|refund|sale|salvage|"
    "share|tag|threshold|total|truck|write-down|write-off"
)


# The initials of a name, such as the W. T. in W. T. Grant, which end no sentence.
INITIALS = re.compile(r"(?<![\w.])(?:[A-Z]\. ?){2,}(?=[A-Z][a-z])")


def words(number: str) -> str:
    """1,800 as "eighteen hundred"; other numbers in the usual way."""
    plain = number.replace(",", "")
    if "." in plain:
        return num2words(plain)
    value = int(plain)
    if "," in number and 1100 <= value < 10000 and value % 100 == 0 and value % 1000:
        return f"{num2words(value // 100)} hundred"
    return num2words(value).replace(" and ", " ").replace(",", "")


def year(m) -> str:
    high, low = int(m[1]), int(m[2])
    if high == 20 and low < 10:
        return num2words(high * 100 + low).replace(" and ", " ")
    return f"{num2words(high)} {num2words(low) if low > 9 else 'oh ' + num2words(low) if low else 'hundred'}"


def codification(m) -> str:
    """ASC 606 as "six oh six", 842 as "eight forty-two"."""
    first, rest = int(m[2][0]), int(m[2][1:])
    said = f"{num2words(first)} {num2words(rest) if rest > 9 else 'oh ' + num2words(rest) if rest else 'hundred'}"
    return f"{m[1]} {said}" + (f" {num2words(int(m[3]))}" if m[3] else "")


def code(m) -> str:
    """A Code section, a tax form, or a standard by its number: Section 1231 as
    "twelve thirty-one", Form 709 as "seven oh nine", 501(c)(3) as "five oh one C three"."""
    number, letters = m[1], re.findall(r"\((\w+)\)", m[2] or "")
    if len(number) > 2:
        first, rest = int(number[:-2]), int(number[-2:])
        said = f"{num2words(first)} {num2words(rest) if rest > 9 else 'oh ' + num2words(rest) if rest else 'hundred'}"
    if len(number) < 3 or number.endswith("000"):
        said = num2words(int(number))
    return " ".join([said, *(num2words(int(x)) if x.isdigit() else x.upper() for x in letters)])


def dollars(m) -> str:
    whole, cents, scale = m[1], m[2], m[3]
    if scale:
        return f"{words(whole + ('.' + cents if cents else ''))} {scale} dollars"
    if cents and int(cents):  # $6.00 is six dollars
        value, small = int(whole.replace(",", "")), int(cents.ljust(2, "0"))
        tail = f"{num2words(small)} cent{'' if small == 1 else 's'}"
        return tail if not value else f"{words(whole)} dollar{'' if value == 1 else 's'} and {tail}"
    return f"{words(whole)} dollar{'' if whole == '1' else 's'}"


def written(text: str) -> str:
    """The narration as the captions show it: {written|spoken} keeps the first."""
    return re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", text)


def say(text: str, early: bool = False) -> str:
    """The narration as the voice should read it."""
    text = re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", text)
    text = re.sub(r"\b(ASC|ASU) (\d{3})(?:-(\d+))?", codification, text)
    for short in sorted(SPOKEN, key=len, reverse=True):
        text = re.sub(rf"(?<![\w.]){re.escape(short)}(?!\w)", SPOKEN[short], text)
    # Section 1231, Sections 1245 and 1250, Form 1065, AS 2201, AU-C 700, SP 800-53, and 501(c)(3)
    listed = r"\d{3,4}(?:\(\w+\))*(?!,?\d|\.\d|%)"
    text = re.sub(rf"\b(?:[Ss]ections?|Forms?|AS|A U C|A R C|A T C|sass|sars|S S A E|SP) {listed}(?:(?:, and |, | and | or |-){listed}|-\d\d(?!\d))*",
                  lambda m: re.sub(r"(?<=[ -])(\d+)((?:\(\w+\))*)", code, m[0]).replace(" hundred-", " hundred ").replace("AS ", "A S ").replace("SP ", "S P "), text)
    text = re.sub(r"(?<![\w$.,-])(\d{2,4})((?:\([a-z]\d?\))+(?:\(\d+\))*)", code, text)
    number = r"(\d[\d,]*\d|\d)"
    text = re.sub(rf"\${number}(?:\.(\d+))?(?: (million|billion|trillion))?(?=[ -](?:{THINGS})\b)", lambda m: re.sub(r"dollars$", "dollar", dollars(m)), text)
    text = re.sub(rf"\${number}(?:\.(\d+))?(?: (million|billion|trillion))?", dollars, text)
    text = re.sub(r"(\d[\d,]*(?:\.\d+)?)%", lambda m: f"{words(m[1])} percent", text)
    text = re.sub(rf"\b({MONTHS}) (\d{{1,2}})\b(?!,\d)", lambda m: f"{m[1]} {num2words(int(m[2]), to='ordinal')}", text)
    # "early" is how it was before December 28, 2026: a year with a comma after it was read as a number, such as "one thousand nine hundred ninety".
    text = re.sub(r"(?<![\d,.])(19|20)(\d\d)" + (r"(?![\d,]|\.\d)" if early else r"(?!\d|[,.]\d)"), year, text)
    text = re.sub(r"\b(\d+)(?:st|nd|rd|th)\b", lambda m: num2words(int(m[1]), to="ordinal"), text)
    text = re.sub(r"\b(\d{1,2}):0(\d)\b", lambda m: f"{words(m[1])} oh {words(m[2])}" if m[2] != "0" else f"{words(m[1])} o'clock", text)
    # C1 as "C one" and line 2b as "line two B". Section 10A and 3D sound right as they are.
    text = re.sub(r"\b([A-Z]{1,3})(?=\d)", r"\1 ", text)
    text = re.sub(r"(?<!Section )\b(\d+)([a-rt-zA-CE-RT-Z])\b", lambda m: f"{m[1]} {m[2].upper()}", text)
    text = re.sub(r"(\d[\d,]*\d(?:\.\d+)?|\d(?:\.\d+)?)", lambda m: words(m[1]), text)
    return re.sub(r"(?<=\w)tys\b", "ties", text).replace('"', "")  # the 1990s


def rob_says(text: str, early: bool = False) -> str:
    """The same, as Rob should read it."""

    def close(m):
        letters = m[0].replace(" ", "")
        if letters[0] == "A" and letters not in WITH_A:
            return m[0] if len(letters) == 2 else "A " + letters[1:]
        return letters

    text = re.sub(r"(?<![\w'.-])[A-Z](?: [A-Z])+(?![\w-])", close, say(text, early))
    for short, said in ROB_SPOKEN.items():
        text = re.sub(rf"(?<![\w.-]){re.escape(short)}(?![\w-])", said, text)
    return text.replace("..", ".")  # a sentence that ends with U.S.


def moss_says(text: str, early: bool = False) -> str:
    """The same, as MOSS should align it: plain ASCII words for align.py, preserving a sentence-ending period after Inc."""
    text = re.sub(r"\bInc\.(?=\s*$)", "Ink.", text)
    text = re.sub(r"(?<![\w-])SHA-256(?![\w-])", "shah two fifty-six", text)
    text = say(text, early)
    for short in sorted(MOSS_SPOKEN, key=len, reverse=True):
        text = re.sub(rf"(?<![\w.-]){re.escape(short)}(?![\w-])", MOSS_SPOKEN[short], text)
    # MOSS misreads plural initialisms ending in -As/-Is/-Es (CPAs -> "C-P-as", APIs -> "A-P-is"); add an apostrophe and space letters.
    text = re.sub(r"\b((?:[A-Z] )+[A-Z])s\b", r"\1's", text)
    text = re.sub(r"\b([A-Z]{2,}[AEIOU])s\b", lambda m: " ".join(m[1]) + "'s", text)
    return text


def unsure(text: str) -> list[str]:
    """Short forms in capitals that nothing above says how to read."""
    return [w for w in dict.fromkeys(re.findall(r"(?<![\w&-])[A-Z][A-Z&]+(?:-[A-Z\d]+)?(?![\w&])", re.sub(r"\{[^}]*\}", "", text))) if w not in SPOKEN and w not in KNOWN]


def read_script(path: Path) -> list[dict]:
    """Each scene's ID and its narration, split at cues and sentence ends."""
    scenes = []
    for block in re.split(r"^## ", path.read_text(), flags=re.M)[1:]:
        heading, body = block.split("\n", 1)
        found = re.search(r"\((\w+)\)\s*$", heading)
        if not found:
            raise SystemExit(f'the heading "{heading}" needs an ID in parentheses at its end')
        scene_id = found.group(1)
        if "Narration:" in body:
            listed = re.findall(r"^- ([\w, ]+?):", body.split("Narration:", 1)[0], flags=re.M)
            text = " ".join(body.split("Narration:", 1)[1].split())
        else:
            listed = []  # build.mjs checks the cues of a ```screen block
            text = " ".join(re.sub(r"```screen\n.*?```", "", body, flags=re.S).split())
        parts = []  # ("cue", id), ("pause", seconds), or ("text", words)
        for token in re.split(r"(\[[^\]]+\])", text):
            token = token.strip()
            if not token:
                continue
            if token.startswith("["):
                name = token[1:-1].split()
                parts.append(("pause", float(name[1])) if name[0] == "pause" else ("cue", name[0]))
            else:
                parts.append(("text", token))
        named = [value for kind, value in parts if kind == "cue"]
        cues = set(named)
        for name in cues:
            if name in ("start", "end", "pause", "pauseLength") or named.count(name) > 1:
                raise SystemExit(f"{scene_id}: call the cue [{name}] something else; that name is taken")
        for item in listed:
            for name in re.split(r", | to ", item):
                if name.strip() not in cues:
                    raise SystemExit(f"{scene_id}: '{name}' is on screen but has no cue in the narration")
        # The cues that put another slide on the screen: a board's, and the list of the video's parts
        turns = set(re.findall(r"^---\s*@([a-z]\w*)", body, flags=re.M | re.I)) | ({"title"} if scene_id == "hook" else set())
        scenes.append({"id": scene_id, "parts": parts, "turns": turns})
    return scenes


def sentences(parts):
    """Groups a scene's parts into sentences, so the voice keeps its melody
    across a cue that falls inside one."""
    group = []
    for kind, value in parts:
        if kind == "pause":
            if group:
                yield "speech", group
                group = []
            yield "pause", value
        elif kind == "cue":
            group.append((kind, value))
        else:
            value = INITIALS.sub(lambda m: m[0].replace(" ", "\0"), value)
            for piece in re.split(r'(?:(?<=[.?!])|(?<=[.?!]"))(?<!Co\.)(?<!Inc\.)(?<!U\.S\.)(?<!vs\.)\s+', value):
                piece = piece.replace("\0", " ")
                group.append(("text", piece))
                if re.search(r'[.?!]"?$', piece) and not re.search(r"(Co|Inc|U\.S|vs)\.$", piece):
                    yield "speech", group
                    group = []
    if group:
        yield "speech", group


def passages(parts):
    """A scene's narration as lists of sentences, broken only at its pauses. Each
    is voiced in one go, so the voice carries its tone from sentence to sentence."""
    run = []
    for kind, group in sentences(parts):
        if kind == "pause":
            if run:
                yield "speech", run
            yield "pause", group
            run = []
        else:
            run.append(group)
    if run:
        yield "speech", run


class Voice:
    """ElevenLabs's Lauren, the voice of every section but ISC."""

    pace, say = PACE, staticmethod(say)

    def __init__(self, draft: bool):
        self.draft, self.guessed, self.credits = draft, 0, 0

    def file(self, text: str) -> Path:
        key = hashlib.sha256(json.dumps([VOICE, MODEL, SETTINGS, FORMAT, text]).encode()).hexdigest()[:24]
        return KEPT / f"{key}.npz"

    def ask(self, text: str):
        """Voices a passage, and keeps the audio and when each character starts and ends."""
        body = {"text": text, "model_id": MODEL, "voice_settings": SETTINGS, "seed": 1, "apply_text_normalization": "off"}
        url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format={FORMAT}"
        headers = {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"}
        for tries in range(5):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, json.dumps(body).encode(), headers), timeout=180) as answer:
                    self.credits += int(answer.headers.get("character-cost") or 0)
                    voiced = json.load(answer)
                break
            except urllib.error.HTTPError as error:
                if error.code not in (429, 500, 502, 503, 504) or tries == 4:
                    raise SystemExit(f"ElevenLabs refused ({error.code}): {error.read().decode()[:300]}")
            except (urllib.error.URLError, TimeoutError) as error:
                if tries == 4:
                    raise SystemExit(f"ElevenLabs did not answer: {error}")
            time.sleep(3 * 2**tries)
        times = voiced["alignment"]
        if "".join(times["characters"]) != text:
            raise SystemExit(f"the voice timed other words than it was given: {text[:80]}")
        decode = ["ffmpeg", "-v", "error", "-i", "-", "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-"]
        audio = np.frombuffer(subprocess.run(decode, input=base64.b64decode(voiced["audio_base64"]), capture_output=True, check=True).stdout, np.float32)
        KEPT.mkdir(parents=True, exist_ok=True)
        part = self.file(text).with_suffix(f".{os.getpid()}.npz")
        np.savez(part, audio=audio, starts=times["character_start_times_seconds"], ends=times["character_end_times_seconds"])
        part.replace(self.file(text))

    def left(self) -> int:
        """The credits the account has left."""
        request = urllib.request.Request("https://api.elevenlabs.io/v1/user/subscription", headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"]})
        try:
            with urllib.request.urlopen(request, timeout=60) as answer:
                plan = json.load(answer)
            return plan["character_limit"] - plan["character_count"]
        except (OSError, ValueError, KeyError) as error:
            raise SystemExit(f"nothing was voiced: ElevenLabs did not say how many credits are left ({error})")

    def afford(self, missing: list[str]):
        """Stops if the account does not have the credits for these passages."""
        need, left = int(sum(map(len, missing)) * COST) + 1, self.left()
        if need > left:
            raise SystemExit(f"nothing was voiced: not enough credits, since this may take {need:,} and {left:,} are left")
        print(f"credits: this may take up to {need:,}, and {left:,} are left")

    def prepare(self, wanted: list[list[str]]):
        """Voices every passage that is not kept from before, a few at a time, if
        the account can pay for all of them."""
        missing = [text for text in dict.fromkeys(" ".join(map(self.say, texts)) for texts in wanted) if not self.file(text).exists()]
        if missing and not self.draft:
            self.afford(missing)
            with ThreadPoolExecutor(AT_ONCE) as pool:
                list(pool.map(self.ask, missing))

    def sound(self, saved) -> np.ndarray:
        """A kept recording's audio."""
        return saved["audio"]

    def speak(self, texts: list[str]):
        """One passage, in pieces. Returns the audio, trimmed of silence, and when
        each piece starts and ends."""
        spoken = [self.say(text) for text in texts]
        edges = np.cumsum([0] + [len(text) + 1 for text in spoken])
        kept = self.file(" ".join(spoken))
        if not kept.exists():
            self.guessed += 1
            return np.zeros(int(edges[-1] * self.pace * RATE), dtype=np.float32), (edges[:-1] * self.pace).tolist(), (edges[1:] * self.pace).tolist()
        saved = np.load(kept)
        audio = self.sound(saved)
        loud = np.flatnonzero(np.abs(audio) > 0.01)
        first, last = max(loud[0] / RATE - 0.04, 0), min(loud[-1] / RATE + 0.08, len(audio) / RATE)
        clip = audio[int(first * RATE) : int(last * RATE)].copy()
        ramp = int(0.01 * RATE)
        clip[:ramp] *= np.linspace(0, 1, ramp)
        clip[-ramp:] *= np.linspace(1, 0, ramp)
        within = lambda t: float(np.clip(t - first, 0, last - first))
        return clip, [within(saved["starts"][e]) for e in edges[:-1]], [within(saved["ends"][e - 2]) for e in edges[1:]]


class Rob(Voice):
    """Voxtral's Rob, the voice of ISC. Mistral sends no times with the voice, so
    align.py finds them, and its audio is kept as it came, at 24 kHz."""

    pace, say = ROB_PACE, staticmethod(rob_says)

    def sounds(self, text: str) -> dict[str, list[str]]:
        return {word: ROB_SOUNDS[word] for word in ROB_SOUNDS if re.search(rf"\b{word}\b", text)}

    def file(self, text: str) -> Path:
        key = hashlib.sha256(json.dumps([ROB, ROB_MODEL, ROB_SETTINGS, ROB_FORMAT, text, *filter(None, [self.sounds(text)])]).encode()).hexdigest()[:24]
        return KEPT / f"{key}.npz"

    def afford(self, missing: list[str]):
        """Stops before the characters sent in all pass ASK_AT."""
        need, sent = sum(map(len, missing)), sum(map(int, SENT.read_text().split())) if SENT.exists() else 0
        if need + sent > ASK_AT:
            raise SystemExit(f"nothing was voiced: {sent:,} characters were sent before, and {need:,} more would pass {ASK_AT:,}; ask before raising ASK_AT")
        print(f"Voxtral: {need:,} characters, about ${need * PRICE / 1e6:.2f}, after {sent:,} before")

    def ask(self, text: str):
        import align

        came = self.file(text).with_suffix(".wav")  # kept as soon as it comes, in case the timing is cut short
        if not came.exists():
            self.fetch(text, came)
        audio, rate = sf.read(came, dtype="int16")
        starts, ends, faint = align.times(audio / 32768, rate, text)
        if faint:
            print(f"listen: these words are faint in {text[:40]!r}: {', '.join(f'{word} at {at}s' for word, at in faint)}")
        part = self.file(text).with_suffix(f".{os.getpid()}.npz")
        np.savez(part, audio=audio, rate=rate, starts=starts, ends=ends)
        part.replace(self.file(text))
        came.unlink()

    def fetch(self, text: str, to: Path):
        """Voices a passage, and counts its characters."""
        body = {"input": text, "model": ROB_MODEL, "voice_id": ROB, "response_format": ROB_FORMAT, **ROB_SETTINGS}
        if self.sounds(text):
            body["phoneme_hints"] = self.sounds(text)
        headers = {"Authorization": f"Bearer {os.environ['MISTRAL_API_KEY']}", "Content-Type": "application/json"}
        for tries in range(6):
            try:
                with urllib.request.urlopen(urllib.request.Request("https://api.mistral.ai/v1/audio/speech", json.dumps(body).encode(), headers), timeout=300) as answer:
                    voiced = json.load(answer)
                break
            except urllib.error.HTTPError as error:
                if error.code not in (429, 500, 502, 503, 504) or tries == 5:
                    raise SystemExit(f"Mistral refused ({error.code}): {error.read().decode()[:300]}")
            except (urllib.error.URLError, TimeoutError) as error:
                if tries == 5:
                    raise SystemExit(f"Mistral did not answer: {error}")
            time.sleep(4 * 2**tries)
        KEPT.mkdir(parents=True, exist_ok=True)
        with SENT.open("a") as ledger:
            ledger.write(f"{len(text)}\n")
        part = to.with_suffix(f".{os.getpid()}.part")
        part.write_bytes(base64.b64decode(voiced["audio_data"]))
        part.replace(to)

    def sound(self, saved) -> np.ndarray:
        pipe = ["ffmpeg", "-v", "error", "-f", "s16le", "-ar", str(int(saved["rate"])), "-ac", "1", "-i", "-", "-ar", str(RATE), "-f", "f32le", "-"]
        return np.frombuffer(subprocess.run(pipe, input=saved["audio"].tobytes(), capture_output=True, check=True).stdout, np.float32)


class Moss(Voice):
    """MOSS-TTS-2.0-Pro-Preview voices (Brendon, Boyd, Reece, Gillian, Wren, Tegan).
    MOSS sends no times with the voice, so align.py finds them against the ASCII spoken
    text while MOSS gets strict Pro IPA overrides with basic text normalization."""

    pace, say = MOSS_PACE, staticmethod(moss_says)

    def __init__(self, draft: bool, name: str):
        super().__init__(draft)
        self.name, self.voice_id = name, MOSS_VOICES[name]

    def ipa(self, text: str) -> str:
        for word in sorted(MOSS_IPA_EXACT, key=len, reverse=True):
            text = re.sub(rf"(?<![\w./-]){re.escape(word)}(?![\w/-])", MOSS_IPA_EXACT[word], text)
        for word in sorted(MOSS_IPA, key=len, reverse=True):
            text = re.sub(rf"(?<![\w./-]){re.escape(word)}(?![\w/-])", MOSS_IPA[word], text, flags=re.I)
        return " " + text if text.startswith("/") else text  # MOSS drops an IPA token at index 0

    def file(self, text: str) -> Path:
        key = hashlib.sha256(json.dumps([self.voice_id, MOSS_MODEL, MOSS_SETTINGS, MOSS_FORMAT, self.ipa(text)]).encode()).hexdigest()[:24]
        return KEPT / f"{key}.npz"

    def afford(self, missing: list[str]):
        """Stops before the characters sent in all pass MOSS_ASK_AT."""
        need = sum(len(self.ipa(t)) for t in missing)
        sent = sum(map(int, MOSS_SENT.read_text().split())) if MOSS_SENT.exists() else 0
        if need + sent > MOSS_ASK_AT:
            raise SystemExit(f"nothing was voiced: {sent:,} characters were sent before, and {need:,} more would pass {MOSS_ASK_AT:,}; ask before raising MOSS_ASK_AT")
        print(f"MOSS ({self.name}): {need:,} characters, about ${need * MOSS_PRICE / 1e6:.2f}, after {sent:,} before")

    def ask(self, text: str):
        import align

        came = self.file(text).with_suffix(f".{MOSS_FORMAT}")  # kept as soon as it comes, in case the timing is cut short
        if not came.exists():
            self.fetch(text, came)
        decode = ["ffmpeg", "-v", "error", "-i", str(came), "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-"]
        audio = np.frombuffer(subprocess.run(decode, capture_output=True, check=True).stdout, np.float32)
        starts, ends, faint = align.times(audio, RATE, text)
        if faint:
            print(f"listen: these words are faint in {text[:40]!r}: {', '.join(f'{word} at {at}s' for word, at in faint)}")
        part = self.file(text).with_suffix(f".{os.getpid()}.npz")
        np.savez(part, audio=audio, starts=starts, ends=ends)
        part.replace(self.file(text))
        came.unlink()

    def fetch(self, text: str, to: Path):
        """Voices a passage via MOSS API, and counts its characters."""
        spoken = self.ipa(text)
        body = {"model": MOSS_MODEL, "input": spoken, "voice_id": self.voice_id, "response_format": MOSS_FORMAT, "delivery_method": "audio", **MOSS_SETTINGS}
        api_key = os.environ.get("MOSS_TTS_API_KEY") or os.environ["MOSS_API_KEY"]
        headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json", "User-Agent": "cpabear-videos"}
        for tries in range(6):
            try:
                with urllib.request.urlopen(urllib.request.Request("https://api.moss.cn/v1/audio/speech", json.dumps(body).encode(), headers), timeout=180) as answer:
                    audio = answer.read()
                break
            except urllib.error.HTTPError as error:
                if error.code not in (429, 500, 502, 503, 504) or tries == 5:
                    raise SystemExit(f"MOSS refused ({error.code}): {error.read().decode(errors='replace')[:300]}")
            except (urllib.error.URLError, TimeoutError) as error:
                if tries == 5:
                    raise SystemExit(f"MOSS did not answer: {error}")
            time.sleep(4 * 2**tries)
        KEPT.mkdir(parents=True, exist_ok=True)
        with MOSS_SENT.open("a") as ledger:
            ledger.write(f"{len(spoken)}\n")
        part = to.with_suffix(f".{os.getpid()}.part")
        part.write_bytes(audio)
        part.replace(to)


def voice_of(folder: Path, draft: bool) -> Voice:
    """The voice of a video: the one its script names (`voice: Rob`, `Lauren`, or a MOSS voice), or its section's."""
    top = (folder / "script.md").read_text(encoding="utf-8").split("\n---", 1)[0]
    named = re.search(r"^voice: *(\w+)", top, re.M)
    name = named[1] if named else "Rob" if folder.resolve().parent.name == "isc" else "Lauren"
    voice = Moss(draft, name) if name in MOSS_VOICES else {"Rob": Rob, "Lauren": Voice}[name](draft)
    if re.search(r"^years: *as recorded$", top, re.M):  # it was voiced before year() took a year with a comma after it
        voice.say = partial(voice.say, early=True)
    return voice


def captions_for(texts, starts, start, end):
    """Splits a sentence into captions, at a comma where there is one."""
    texts = [written(text) for text in texts]
    text = " ".join(texts)
    marks = [(0, start)]  # character position and time
    position = 0
    for piece, at in zip(texts, starts):
        marks.append((position, start + at))
        position += len(piece) + 1
    marks.append((len(text), end))
    time_at = lambda c: float(np.interp(c, [m[0] for m in marks[1:]], [m[1] for m in marks[1:]]))
    pieces, rest, offset = [], text, 0
    while len(rest) > CAPTION_LENGTH:
        window = rest[:CAPTION_LENGTH]
        commas = [m.end() for m in re.finditer(r"[,:;] ", window) if 22 < m.end() < len(rest) - 14]
        cut = commas[-1] if commas else window.rfind(" ") + 1
        if len(rest) - cut < 16:  # no stray last word
            cut = rest[: len(rest) // 2 + 8].rfind(" ") + 1
        pieces.append((offset, rest[:cut].strip()))
        rest, offset = rest[cut:], offset + cut
    pieces.append((offset, rest.strip()))
    times = [time_at(o) for o, _ in pieces] + [end]
    return [(times[i], times[i + 1], line) for i, (_, line) in enumerate(pieces)]


def pause_near(clip, end: float, start: float) -> tuple[float, float] | None:
    """The pause between two sentences: the longest quiet stretch between the end of one and the start of the next.
    The quietest moment alone will not do, since the mouth closes for a moment before the t of "result", and a cut
    there would leave the t to be heard by itself. Some recordings' times are off by up to 0.8 seconds, so with no
    pause where they say, it is looked for a little earlier and later. None if the voice does not stop."""
    step, wide = int(0.005 * RATE), int(0.02 * RATE)
    for early, late, least in ((0.1, 0.05, 0.15), (0.7, 0.9, 0.1), (0.7, 0.9, 0.03)):
        first, last = max(int((end - early) * RATE), 0), min(int((start + late) * RATE), len(clip))
        level = np.array([np.sqrt(np.mean(np.square(clip[at : at + wide], dtype=np.float64))) for at in range(first, last - wide, step)])
        edges = np.flatnonzero(np.diff(np.concatenate([[0], level < STILL, [0]])))
        if len(edges):
            begins, ends = edges[::2], edges[1::2]
            best = int(np.argmax(ends - begins))
            a, b = (first + begins[best] * step + wide // 2) / RATE, (first + (ends[best] - 1) * step + wide // 2) / RATE
            if b - a >= least:
                return a, b
    return None


def two_lines(text: str) -> str:
    if len(text) <= 42:
        return text
    middle = min((abs(m.start() - len(text) / 2), m.start()) for m in re.finditer(" ", text))[1]
    return text[:middle] + "\n" + text[middle + 1 :]


def stamp(seconds: float) -> str:
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def save(audio, path: Path):
    """Writes the voice at an even loudness, with its few sharp peaks held down."""
    raw = path.with_name("raw.wav")
    sf.write(raw, audio, RATE)
    run = lambda *args: subprocess.run(["ffmpeg", "-y", "-hide_banner", "-i", str(raw), *args], capture_output=True, text=True, check=True).stderr
    measured = float(re.findall(r"I:\s+(-[\d.]+) LUFS", run("-af", "ebur128", "-f", "null", "-"))[-1])
    run("-af", f"volume={LOUDNESS - measured:.2f}dB,alimiter=limit=0.84:level=false", "-ar", "48000", str(path))
    raw.unlink()


def open_with_music(path: Path, slide: float):
    """Puts the opening music under the title card. It fades out on the first slide, and is gone before the voice begins.
    The voice sounds as it did."""
    decode = ["ffmpeg", "-nostdin", "-v", "error", "-i", str(OPENING), "-ar", str(RATE), "-ac", "2", "-f", "f32le", "-"]
    music = np.frombuffer(subprocess.run(decode, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    heard = path.with_name("opening.wav")
    sf.write(heard, music[: int(slide * RATE)], RATE, subtype="FLOAT")
    said = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", str(heard), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    heard.unlink()
    loudness = float(re.findall(r"I:\s+(-[\d.]+) LUFS", said)[-1])
    at = np.arange(len(music)) / RATE
    ease = lambda a, b: 0.5 + 0.5 * np.cos(np.pi * np.clip((at - a) / (b - a), 0, 1))
    curve = np.minimum(at / 0.01, 1) * ease(slide - 0.05, LEAD_IN - 0.1)
    voice, _ = sf.read(path, dtype="float32")
    both = np.repeat(voice[:, None], 2, axis=1) * np.float32(0.5**0.5)  # as loud from two channels as it was from one
    length = min(len(both), len(music))
    both[:length] += (music * curve[:, None] * 10 ** ((MUSIC - loudness) / 20))[:length].astype(np.float32)
    sf.write(path, both, RATE)


def main(folder: Path, draft: bool):
    folder = folder.resolve()
    scenes = read_script(folder / "script.md")
    out = Path(__file__).parent / "build" / folder.name
    out.mkdir(parents=True, exist_ok=True)
    voice = voice_of(folder, draft)
    voice.prepare([[value for group in run for kind, value in group if kind == "text"] for scene in scenes for kind, run in passages(scene["parts"]) if kind == "speech"])
    track, now, captions, cues, spans = [], 0.0, [], {}, []

    def silence(seconds):
        nonlocal now
        track.append(np.zeros(round(seconds * RATE), dtype=np.float32))
        now += len(track[-1]) / RATE

    silence(LEAD_IN)
    for number, scene in enumerate(scenes):
        begin, cues[scene["id"]] = now, {}
        said = seen = now  # when the last word ended, and when the last thing came onto the slide
        hold = lambda: max(READ, SEEN - (said - seen)) + AHEAD
        for kind, run in passages(scene["parts"]):
            if kind == "pause":
                cues[scene["id"]]["pause"] = round(now, 3)
                cues[scene["id"]]["pauseLength"] = run
                silence(run)
                continue
            texts, waiting, lines = [], [], []  # lines: where each sentence's pieces are
            for group in run:
                begins = len(texts)
                for part, value in group:
                    if part == "cue":
                        waiting.append((value, len(texts)))
                    else:
                        texts.append(value)
                if len(texts) > begins:
                    lines.append((begins, len(texts)))
            clip, starts, ends = voice.speak(texts)
            for name, index in waiting:
                starting = starts[index] if index < len(starts) else len(clip) / RATE
                if name not in scene["turns"]:
                    cues[scene["id"]][name] = round(now + starting, 3)
                    seen = now + starting
                    continue
                # The slide before this one gets its time, unless this one comes in the middle of a sentence.
                between, cut = index == 0 or re.search(r"[.?!:]\"?$", texts[index - 1]), 0
                if index and between:
                    cut = int(max(starting - 0.01, 0) * RATE)
                    if pause := pause_near(clip, ends[index - 1], starting):
                        a, b = pause
                        cut = int((a + b) / 2 * RATE)
                        if abs(b - starting) > 0.1:  # the next words begin after the pause, whatever their times say
                            starts[index], ends[index - 1] = b, min(ends[index - 1], b)
                            starting = b
                if index:
                    said = now + ends[index - 1]
                more = hold() - (now + starting - said)
                if more > 0 and between:
                    still, ramp = np.zeros(round(more * RATE), np.float32), int(0.008 * RATE)
                    before, following = clip[:cut].copy(), clip[cut:].copy()
                    if cut:
                        before[-ramp:] *= np.linspace(1, 0, len(before[-ramp:]))
                        following[:ramp] *= np.linspace(0, 1, len(following[:ramp]))
                    clip = np.concatenate([before, still, following])
                    starts, ends = ([t + len(still) / RATE if n >= index else t for n, t in enumerate(times)] for times in (starts, ends))
                    starting += len(still) / RATE
                    starting -= AHEAD - 0.2  # build.mjs takes the old slide away 0.2 seconds before the cue
                cues[scene["id"]][name] = round(now + starting, 3)
                seen = now + starting
            for a, b in lines:
                captions += captions_for(texts[a:b], [t - starts[a] for t in starts[a:b]], now + starts[a], now + ends[b - 1])
            track.append(clip)
            said = now + ends[-1]
            now += len(clip) / RATE
        spans.append([scene["id"], begin, now])
        silence(TAIL if number == len(scenes) - 1 else max(SCENE_GAP, hold() - (now - said)))

    audio = np.concatenate(track)
    save(audio, out / "narration.wav")

    # Scenes change in the middle of the gap between them, on a whole frame.
    total = round(np.ceil(len(audio) / RATE / FRAME) * FRAME, 3)
    edges = [round(round(TITLE / FRAME) * FRAME, 3)]
    for (_, _, end), (_, begin, _) in zip(spans, spans[1:]):
        edges.append(round(round((begin - AHEAD) / FRAME) * FRAME, 3))
    edges.append(total)
    open_with_music(out / "narration.wav", edges[0])
    timing = {name: (edges[i], round(edges[i + 1] - edges[i], 3)) for i, (name, _, _) in enumerate(spans)}

    payload = {n: {"start": timing[n][0], "end": round(sum(timing[n]), 3), **cues[n]} for n in timing}
    (out / "timing.json").write_text(json.dumps({"total": total, "scenes": payload}, indent=1))

    # A caption stays up until the next one if that comes soon.
    for i, (start, end, text) in enumerate(captions):
        following = captions[i + 1][0] if i + 1 < len(captions) else end + 1
        captions[i] = (start, following if following - end < 0.5 else end + 0.4, text)
    srt = [f"{i}\n{stamp(a)} --> {stamp(b)}\n{two_lines(t)}\n" for i, (a, b, t) in enumerate(captions, 1)]
    ((out if voice.guessed else folder) / "captions.srt").write_text("\n".join(srt))

    print(" ".join(f"{name} {start:.0f}s" for name, (start, _) in timing.items()))
    print(f"total {total / 60:.2f} min, {len(captions)} captions" + (f" (a draft: {voice.guessed} passages not voiced yet)" if voice.guessed else "") + (f", {voice.credits} credits" if voice.credits else ""))
    strange = unsure(" ".join(value for scene in scenes for kind, value in scene["parts"] if kind == "text"))
    if strange:
        print(f"note: the voice may misread {', '.join(strange)}; write it as {{{strange[0]}|how it sounds}}, or add it to narrate.py")
    raise SystemExit(subprocess.run(["node", str(Path(__file__).with_name("build.mjs")), str(folder), "--sheet"]).returncode)


if __name__ == "__main__":
    main(Path([a for a in sys.argv[1:] if a != "--draft"][0]), "--draft" in sys.argv)
