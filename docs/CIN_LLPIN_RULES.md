# CIN and LLPIN rules

Researched 2026-12-29 (Phase 0.2). This is the reference for Module 1.

## How to read the tags
| Tag | Meaning |
|---|---|
| **Verified** | Read in a government source. "MCA list" rows were seen as search excerpts; the PDF itself would not open for direct reading. |
| Secondary | Not found in an official source. Shown by two independent third-party lists, or by a list plus a real company record. |
| **Unverified / Ambiguous** | One weak source, conflicting sources, or none. Not treated as fact. |

[F] and [O] below are two third-party lists: [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/). I found no official MCA specification of the CIN.

## 1. CIN: 21 characters
Example: `L17110MH1973PLC019786`

| Position | Part | Allowed | Tag | Source |
|---|---|---|---|---|
| 1 | Listing status | `L` listed, `U` unlisted | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| 2-6 | Industry code | 5 digits | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| 7-8 | State (or RoC) code | 2 letters | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| 9-12 | Year of incorporation | 4 digits | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| 13-15 | Ownership code | 3 letters | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| 16-21 | Registration number | 6 digits | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |

The Registrar allots the number on incorporation: [Companies Act 2013, section 7(3)](https://www.mca.gov.in/content/dam/mca/pdf/CompaniesAct2013.pdf) (**Verified**).

### Industry code: which NIC edition?
| Claim | Tag | Source |
|---|---|---|
| Based on NIC-2004 | **Verified** (document is for 2016-17) | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| Newer incorporation forms (from January 2023) use NIC-2008 | **Unverified / Ambiguous** | [entiva](https://entiva.in/blog/which-industries-have-most-struck-off-companies-india/) |

A CIN does not say which edition it uses. **Proposal:** check only that it is 5 digits, show the digits, and do not name the industry.

### State codes
| Code | State / UT | Tag | Evidence |
|---|---|---|---|
| `AN` | Andaman and Nicobar Islands | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `AP` | Andhra Pradesh | **Verified** | [MCA list](https://www.mca.gov.in/bin/dms/getdocument?mds=ieZ3Y1LLGyUpAkeKjBGj8A%3D%3D) `U01119AP1994PTC016890` |
| `AR` | Arunachal Pradesh | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `AS` | Assam | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `BR` | Bihar | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `CH` | Chandigarh | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `CT` | Chhattisgarh | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/); record [U33140CT2025PTC019039](https://www.filesure.in/company/greenencore-energy-private-limited/U33140CT2025PTC019039) |
| `DN` | Dadra and Nagar Haveli | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `DD` | Daman and Diu | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `DL` | Delhi | **Verified** | [MCA list](https://www.mca.gov.in/bin/dms/getdocument?mds=ieZ3Y1LLGyUpAkeKjBGj8A%3D%3D) `U74140DL1994PTC057054` |
| `GA` | Goa | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `GJ` | Gujarat | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `HR` | Haryana | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `HP` | Himachal Pradesh | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `JK` | Jammu and Kashmir | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/); record [U45201JK2009PTC003004](https://www.filesure.in/company/technikon-constrctions-and-industries-private-limited/U45201JK2009PTC003004) |
| `JH` | Jharkhand | **Verified** | [MCA list](https://www.mca.gov.in/bin/dms/getdocument?mds=ieZ3Y1LLGyUpAkeKjBGj8A%3D%3D) `U74920JH1994PTC005667` |
| `KA` | Karnataka | **Verified** | [MCA list](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) `U99999KA1919PLC001391` |
| `KL` | Kerala | **Verified** | [MCA list](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) `U15323KL1901PTC002577` |
| `LD` | Lakshadweep | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `MP` | Madhya Pradesh | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `MH` | Maharashtra | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `MN` | Manipur | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `ML` | Meghalaya | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `MZ` | Mizoram | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `NL` | Nagaland | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `OR` | Odisha | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `PY` | Puducherry | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `PB` | Punjab | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `RJ` | Rajasthan | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `SK` | Sikkim | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `TN` | Tamil Nadu | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `TG` | Telangana | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `TR` | Tripura | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |
| `UP` | Uttar Pradesh | **Verified** | [MCA list](https://www.mca.gov.in/bin/dms/getdocument?mds=ieZ3Y1LLGyUpAkeKjBGj8A%3D%3D) `U45201UP1994PTC016045` |
| `UR` | Uttarakhand | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/); record [U65993UR2002SGC027065](https://www.filesure.in/company/uttarakhand-infrastructure-development-company-limited/U65993UR2002SGC027065) |
| `WB` | West Bengal | **Verified** | [MCA list](https://www.mca.gov.in/bin/dms/getdocument?mds=ieZ3Y1LLGyUpAkeKjBGj8A%3D%3D) `U67120WB1994PTC061331` |

#### RoC office codes (the field is not always a state)
The 2026 offices are reported to have opened on 16 February 2026 under notification S.O. 4850(E) ([F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [RoC list](https://learn.cspratik.com/docs/other-resources/registrar-of-companies-roc-jurisdiction-list-india/)). I have not read the official notification.

| Code | Shown as | Tag | Evidence |
|---|---|---|---|
| `PN` | Maharashtra (RoC Pune) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U72200PN2000PTC014840](https://www.filesure.in/company/computer-technologies-private-limited/U72200PN2000PTC014840) |
| `TZ` | Tamil Nadu (RoC Coimbatore) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U62099TZ2026PTC040816](https://www.filesure.in/company/microcil-solutions-private-limited/U62099TZ2026PTC040816) |
| `DC` | Delhi (RoC Delhi-II) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U62013DC2026PTC469687](https://www.filesure.in/company/omvrti-private-limited/U62013DC2026PTC469687) |
| `MR` | Maharashtra (RoC Mumbai-II) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U43309MR2026PTC475923](https://www.filesure.in/company/adup-technologies-private-limited/U43309MR2026PTC475923) |
| `ME` | Maharashtra (RoC Nagpur) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U62099ME2026PTC477967](https://www.filesure.in/company/deft-tech-private-limited/U62099ME2026PTC477967) |
| `UW` | Uttar Pradesh (RoC UP-II) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U85500UW2026PTC255543](https://www.trust.fundraksha.com/company/diligence-career-craft-private-limited-u85500uw2026ptc255543) |
| `WR` | West Bengal (RoC Kolkata-II) | Secondary | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html); record [U78100WR2026PTC295257](https://www.trust.fundraksha.com/company/rrk-services-private-limited-u78100wr2026ptc295257) |

#### Ambiguous codes
| Code | Issue | Tag |
|---|---|---|
| `TG` / `TS` | Both lists give `TG`; [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) says newer companies get `TS`. No `TS` CIN seen. | `TS` **Ambiguous** |
| `OR` / `OD` | Only [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) gives `OD`. No `OD` CIN seen. | `OD` **Ambiguous** |
| `UR` / `UT` | Only [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) gives `UT`. No `UT` CIN seen. | `UT` **Ambiguous** |
| `LH` / `LA` (Ladakh) | [F](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) gives `LH`. I found no source for `LA` in a CIN; `LA` appears in a [GST state list](https://www.zoho.com/in/books/kb/gst/valid-state-codes-list.html), which is a different system. Some Ladakh-area companies may show `JK`. | **Ambiguous** |
| `DN` / `DD` | Both lists keep the two old codes. I found no merged CIN code. | Secondary; current use for new companies **Ambiguous** |
| `CG`, `UK`, `DH` | Common abbreviations, absent from both CIN lists. | **Unverified** as CIN codes |

The code may not match where the state stood at incorporation: the MCA list shows a `JH` CIN dated 1994, before Jharkhand existed. Read it as the code on the number today.

### Year of incorporation
| Bound | Rule | Basis |
|---|---|---|
| Maximum | The current year | A company cannot be incorporated in the future. |
| Earliest seen | 1879 (`L17120MH1879PLC000037`) | **Verified** (excerpt), [MCA list](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) |
| Proposed minimum | 1850 | **Design choice**: a margin below the earliest record. The legal reason for 1850 is **Unverified**. |

### Ownership codes
| Code | Meaning | Tag | Source |
|---|---|---|---|
| `PLC` | Public limited company (Indian, non-government) | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `PTC` | Private limited company (Indian, non-government) | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `GOI` | Union government company | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `SGC` | State government company | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `FLC` | Public limited foreign company incorporated in India | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `FTC` | Private limited foreign company incorporated in India | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `ULL` | Public company with unlimited liability | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `ULT` | Private company with unlimited liability | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `GAP` | Public guarantee and association company | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `GAT` | Private guarantee and association company | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `NPL` | Not-for-profit licence company (MoSPI says "Section 25") | **Verified** | [MoSPI](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) |
| `OPC` | One person company | Secondary | [Bajaj Finserv](https://www.bajajfinserv.in/what-is-cin), [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/), record [U21003JK2023OPC015032](https://www.filesure.in/company/mayur-ayurvedic-home-opc-private-limited/U21003JK2023OPC015032) |
| `NGO` | None found | **Unverified** | No source |

#### Legacy ownership table, verbatim
From the [MoSPI/ASI 2016-17 instructions](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf), introduced as "Ownership codes in CIN are given as follows:". Text as returned by the page reader; the PDF is the authority.

| Code | Wording in the source |
|---|---|
| `GOI` | Union Government company |
| `SGC` | State Government company |
| `PLC` | Public limited Indian Non-government Company |
| `PTC` | Private limited Indian Non-government Company |
| `FLC` | Public limited foreign company incorporated in India |
| `FTC` | Private limited foreign company incorporated in India |
| `ULL` | Unlimited liabilities Public |
| `ULT` | Unlimited liabilities Private |
| `GAP` | Guarantee & Association Public |
| `GAT` | Guarantee & Association Private |
| `NPL` | Section 25 company |

#### `NPL`: Section 25 and Section 8
| Claim | Tag | Source |
|---|---|---|
| "Section 25 company" refers to the licence under section 25 of the Companies Act, 1956 | **Verified** (excerpt) | [MCA, 1956 regulations](https://www.mca.gov.in/Ministry/actsbills/rules/CR1956.pdf) |
| The Companies Act, 2013 provides for not-for-profit (charitable object) companies in section 8 | **Verified** (excerpt) | [MCA, Companies Act 2013](https://www.mca.gov.in/content/dam/mca/pdf/CompaniesAct2013.pdf) |
| Old section 25 companies are today's section 8 companies, so `NPL` is shown as "Section 8 not-for-profit company" | Secondary | [O](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) |

#### Source conflict and provenance
- **`FLC`:** several third-party pages, including [Bajaj Finserv](https://www.bajajfinserv.in/what-is-cin), call it a "Financial Lease Company". The MoSPI/ASI table says "Public limited foreign company incorporated in India". We use MoSPI.
- **`GAP` / `GAT`:** some pages read these as "General Association". The MoSPI/ASI table says "Guarantee & Association" (Public / Private). We use MoSPI.
- **`OPC`:** not in this legacy table, but it **must stay in the validator's allow-list** (sources in the ownership table above).
- **Survey instruction:** "CIN is to be filled in only for those units for which type of organisation code is 4, 5, 6 or 7." This tells survey respondents when to fill in the field. It is **not** a CIN format rule and must not be implemented as one.

## 2. LLPIN
Example: `AAA-1234`

| Claim | Tag | Source |
|---|---|---|
| Three letters, hyphen, four digits | **Verified** by examples (the rules text I saw does not spell out the pattern) | [MCA LLP list](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2015_11052018.pdf) |
| LLPINs are assigned in one consecutive series | **Verified** (excerpt) | [LLP Rules 2009, rule 14(2)](https://www.mca.gov.in/Ministry/pdf/LLPRulesasnotified.pdf) |
| State is not encoded | Secondary; also follows from the single series | [IncorpX](https://www.incorpx.io/blog/llpin-llp-identification-number) |
| Year of incorporation is not encoded | Secondary; same basis | [IncorpX](https://www.incorpx.io/blog/llpin-llp-identification-number) |
| Listing status is not encoded | Secondary; same basis | [IncorpX](https://www.incorpx.io/blog/llpin-llp-identification-number) |
| A different format, such as two letters and six digits | **Unverified / Ambiguous**; one page only, not adopted | [taxclue](https://taxclue.in/tools/llp-search/) |

Foreign company (FCRN) and foreign LLP (FLLPIN) numbers are outside this task.

## 3. Format only
A pass means the text is correctly formed. It does **not** mean the company or LLP exists, is active, or still has this number. Nothing is looked up with MCA.

## 4. Edge cases for Module 1 (proposed, not built)
| Input | Proposed result |
|---|---|
| `l17110mh1973plc019786` | Accept, show in capitals, note it |
| Leading or trailing spaces | Trim |
| Spaces inside the number | Invalid; say so |
| `AAA1234` | Accept with a warning; read as `AAA-1234` |
| `AAA--1234`, long dash | Invalid; point to the hyphen |
| Letter `O` where a digit belongs, `0` where a letter belongs | Invalid; give the position |
| 20 or 22 characters | Invalid; give expected and actual length |
| Future year | Invalid |
| Duplicate lines | Mark as duplicate, still decode |
| Blank lines | Ignore |
| Unknown state or ownership code | Invalid; name the code |
| Ambiguous state code (`TS`, `OD`, `UT`, `LH`, `LA`) | Accept with a "not confirmed" warning |
| Industry code | Never rejected for not being in a NIC list |

## 5. Locked decisions (2026-12-29)
These are the author's product choices for the validator, not MCA rules.

| Input | Result |
|---|---|
| State code `TS`, `OD`, `UT`, `LH` | Warn: format accepted, code not confirmed |
| State code `LA` (Ladakh) | Warn: no source found showing it in a CIN |
| Listed (`L`) with a private type (`PTC`, `OPC`, `ULT`, `GAT`) | Warn |
| Ownership code `NGO` | Reject, with a hint that not-for-profit (Section 8) companies use `NPL` |

A CIN of the wrong length gets only the length error, because the positions of its parts cannot be trusted.
