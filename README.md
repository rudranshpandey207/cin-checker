# CIN checker

Paste a list of Indian company CINs and LLPINs, one per line, and see what each one means.

> **Status: Phase 0.1. The app is not built yet.** Anything marked *Planned* does not exist. Anything marked **TODO** is not yet known or verified.

- **Live page:** TODO (Phase 4.1)
- **Repository:** TODO (Phase 0.1)
- **Change log:** [CHANGELOG.md](CHANGELOG.md)

## What this checks, and what it does not
- It checks the **format** of a number and decodes what the number itself contains.
- It does **not** look anything up with the Ministry of Corporate Affairs (MCA). A correctly formed number may belong to no company at all.
- A decoded value reflects the text of the number, which may not match the company's current records.

## Architecture (*Planned*)
Plain HTML, CSS and JavaScript. No framework, build step or server.

    pasted text -> split into lines -> identify CIN or LLPIN -> check each part -> show results

| Part | File | Job |
|---|---|---|
| Page | `index.html`, `css/styles.css` | Layout and appearance |
| Rules | `js/rules.js` | Code tables (states, company types) |
| Checker | `js/validator.js` | Pure functions: one line in, one result out. No page access |
| Interface | `js/app.js` | Reads input and draws results |
| Tests | `tests/tests.html`, `tests/tests.js` | Run the checker in a browser |

Scripts will be ordinary (non-module) scripts, so the page also opens by double-clicking `index.html`.

## Folder layout
    CIN Checker/
    |-- index.html          (Phase 2.1)
    |-- css/styles.css      (Phase 2.1)
    |-- js/                 (Phases 1.1 to 2.2)
    |-- tests/              (Phase 1.1 onwards)
    |-- docs/cin-rules.md   (Phase 0.2)
    |-- ai-chats/           exported AI conversations, unedited
    |-- README.md
    |-- CHANGELOG.md
    `-- .gitignore

## Validation rules

**These are provisional.** The sources seen so far are company websites, not the MCA. Phase 0.2 will check them.

### CIN (21 characters)
Example from the task brief: `L17110MH1973PLC019786`

| Position | Example | Meaning | Status |
|---|---|---|---|
| 1 | `L` | Listing status (`L` listed; `U` unlisted) | `L` seen in [1]; TODO confirm `U` |
| 2-6 | `17110` | Industry code | Seen in [1]; TODO official source |
| 7-8 | `MH` | State | Seen in [1]; TODO full code list |
| 9-12 | `1973` | Year of incorporation | Seen in [1] |
| 13-15 | `PLC` | Company type | See below |
| 16-21 | `019786` | Registration number | TODO official source |

Type codes listed by [2], not yet verified: `PLC` public, `PTC` private, `OPC` one person company, `NPL` not-for-profit, `FTC` subsidiary of a foreign company, `GOI` Government of India, `SGC` state government, `FLC` financial lease (public), `GAP` general association (public), `GAT` general association (private), `ULL` public with unlimited liability.

TODO: confirm this list is complete (for example, private unlimited companies).

### LLPIN
Task brief example: `AAA-1234` (three letters, hyphen, four digits).

According to [3], an LLPIN carries no coded information. *Planned:* for LLPs, show state, year and listing status as "not part of an LLPIN" instead of guessing. TODO confirm in Phase 0.2.

### Sources
1. https://www.tatacapital.com/blog/loan-for-business/what-is-cin-number/?paged=88
2. https://www.bajajfinserv.in/what-is-cin
3. https://www.incorpx.io/blog/llpin-llp-identification-number
4. TODO official MCA or legal source

### Open questions
- One third-party page (https://taxclue.in/tools/llp-search/) describes a different LLPIN format. TODO check.
- Which state codes are valid, including older ones?
- What is the earliest plausible year of incorporation?

## Edge cases (*Planned*, to be confirmed by tests)
| Input | Proposed behaviour |
|---|---|
| Nothing | Short prompt with an example, no error |
| Blank lines | Ignored |
| Extra spaces | Trimmed |
| Lowercase | Accepted, shown in capitals, with a note |
| Wrong length | Say the expected and actual length |
| Letter `O` for digit `0` (and similar) | Name the position |
| Unknown state or type code | Name the code |
| Year in the future | Invalid |
| Duplicates | Flagged |
| Very long list | Stays usable; TODO set and test a limit |
| Text that is neither | Say so plainly |

## Run it
*Planned:* open `index.html` in a browser. Tests: open `tests/tests.html`.

## Deploy on GitHub Pages
1. Push the code to a public repository, with `index.html` at the top level.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. Open the address shown (usually `https://<username>.github.io/<repository>/`) in a private window.

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Browser and privacy notes
- *Planned:* checking happens in your browser. Pasted numbers are not sent anywhere.
- GitHub Pages [logs visitors' IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) for security purposes.
- Browsers and devices tested: TODO (Phase 4.3)
