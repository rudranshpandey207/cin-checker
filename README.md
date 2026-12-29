# CIN and LLPIN checker

Paste a list of Indian company CINs and LLP identification numbers (LLPINs), one per line. For each line the page says whether it is correctly written, what is wrong if it is not, and what the number itself says.

- **Live page:** https://rudranshpandey207.github.io/cin-checker/
- **Repository:** https://github.com/rudranshpandey207/cin-checker
- **Change log:** [CHANGELOG.md](CHANGELOG.md)
- **Rules and sources:** [docs/CIN_LLPIN_RULES.md](docs/CIN_LLPIN_RULES.md)

No sign-in. Press **Load sample data**, then **Check**, to see it work.

## What it checks
| Number | Shape | Read from the number |
|---|---|---|
| CIN (company) | 21 characters, such as `L17110MH1973PLC019786` | Listed or unlisted, state or RoC office, year of incorporation, company type |
| LLPIN (LLP) | Three letters, hyphen, four digits, such as `AAA-1234` | That it is an LLP |

Each line is **Valid**, **Warning** or **Invalid**, and repeated numbers are flagged as **Duplicate**. Results can be filtered, copied or downloaded as CSV.

## What it does not check
- **Format only.** Nothing is looked up with the Ministry of Corporate Affairs (MCA). A correctly written number may belong to no company or LLP, or to one that is no longer active.
- A decoded value is what the text of the number says, which may not match current records.
- **An LLPIN does not encode state, year or listing status**, so the page says "Not encoded in LLPIN" instead of guessing.

## Key decisions
- **Plain HTML, CSS and JavaScript.** No framework, build step or server. It also works by opening `index.html` from disk.
- **Checking is separate from the page.** The files that check numbers never touch the screen, so they can be tested on their own.
- **Warn when unsure, reject when the format is broken.** Unconfirmed state codes and unusual combinations (a listed private company) are warnings.
- **No industry name.** The five industry digits are checked as digits only (see below).
- **Long lists are drawn 200 rows at a time.** Counts, filters, copy and CSV always cover the whole list.
- **Nothing leaves the browser.** Fonts are stored in the project, and copied or downloaded text is protected against spreadsheet formulas.

## How the parts connect
    pasted text -> split and clean lines -> CIN, LLPIN or unknown -> check each part -> draw results

| File | Job |
|---|---|
| `index.html`, `css/styles.css` | The page and its appearance |
| `js/classify.js` | Clean pasted lines, mark CIN, LLPIN or unknown, flag duplicates |
| `js/rules.js` | State, RoC and company type codes |
| `js/validate-cin.js` | Check a CIN part by part |
| `js/validate-llpin.js` | Check an LLPIN |
| `js/check.js` | Single entry point, `checkText(text)` |
| `js/export.js` | Build the CSV file and the copied text |
| `js/app.js` | Read the input, show results, filters, copy and download |

## Known limitations and source caveats
I found no official MCA specification of the CIN. The structure and most company type codes come from [government survey instructions for 2016-17](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) (MoSPI). The [rules file](docs/CIN_LLPIN_RULES.md) tags each rule Verified, Secondary or Unverified.

| Topic | What is uncertain | What the page does |
|---|---|---|
| Industry code: NIC-2004 or NIC-2008 | The MoSPI document says NIC-2004. One third-party page says newer incorporations use NIC-2008. A CIN does not say which. | Checks for five digits and names no industry |
| `FLC`, `GAP`, `GAT` | Some third-party pages give different meanings, such as "Financial Lease Company" for `FLC` | Uses the MoSPI wording |
| RoC office codes (`PN`, `TZ`, `DC`, `MR`, `ME`, `UW`, `WR`) | Taken from third-party lists and company records. Several offices are reported to have opened in 2026; I have not read the official notification. | Accepts them and names the office |
| `NGO` or `NPL` | I found no source for `NGO`. MoSPI lists `NPL` as a "Section 25 company"; reading that as today's Section 8 rests on a third-party source. | Rejects `NGO` and suggests `NPL` |
| State codes `TS`, `OD`, `UT`, `LH`, `LA` | No CIN with these was seen | Warns |
| Other state codes | Most are confirmed only by third-party lists | Accepts them |
| Earliest year, 1850 | A design choice, set below the earliest record seen (1879) | Rejects earlier years |

Also:
- Foreign company (FCRN) and foreign LLP numbers are not handled.
- Lowercase input and surrounding spaces are accepted and cleaned without a notice.
- Not tested in Safari or with a screen reader.

## Run it locally
    git clone https://github.com/rudranshpandey207/cin-checker.git

Then open `index.html` in a browser.

## Tests
Open each page in `tests/` in a browser. The top of the page shows how many checks passed.

| Page | Covers | Checks |
|---|---|---|
| `tests/phase1-1.html` | Cleaning and sorting lines | 27 |
| `tests/phase1-2.html` | CIN rules | 71 |
| `tests/phase1-3.html` | LLPIN rules | 33 |
| `tests/phase1-4.html` | Entry point, tricky input, speed | 44 |
| `tests/phase2-2.html` | Copy and CSV export | 15 |
| `tests/phase2-3.html` | Empty, junk and very long input | 14 |

The layout was also checked in headless Chrome at 1280, 360 and 320 pixels wide.

## Folder layout
    index.html
    css/          styles.css
    js/           the seven scripts listed above
    fonts/        Geist and Atkinson Hyperlegible Mono, with their licences
    tests/        six test pages
    docs/         CIN_LLPIN_RULES.md
    ai-chats/     exported AI conversations, unedited
    CHANGELOG.md
    README.md

## Hosting and privacy
The page is served by GitHub Pages, [published from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Your list is checked in your browser and is not sent anywhere. GitHub Pages [logs visitors' IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) for security.

## Fonts
Geist and Atkinson Hyperlegible Mono are used under the SIL Open Font License: see [fonts/LICENSE-geist.txt](fonts/LICENSE-geist.txt) and [fonts/LICENSE-atkinson.txt](fonts/LICENSE-atkinson.txt).
