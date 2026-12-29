# CIN checker

Paste a list of Indian company CINs and LLPINs, one per line, and see what each one means.

> **Status: Module 3 (design polish), awaiting review on a real phone. Deployed on GitHub Pages.** Anything marked *Planned* does not exist. Anything marked **TODO** is not yet known or verified.

- **Live page:** TODO (Phase 4.1)
- **Repository:** https://github.com/rudranshpandey207/cin-checker
- **Change log:** [CHANGELOG.md](CHANGELOG.md)

## What this checks, and what it does not
- It checks the **format** of a number and decodes what the number itself contains.
- It does **not** look anything up with the Ministry of Corporate Affairs (MCA). A correctly formed number may belong to no company at all.
- A decoded value reflects the text of the number, which may not match the company's current records.

## Architecture
Plain HTML, CSS and JavaScript. No framework, build step or server.

    pasted text -> split into lines -> identify CIN or LLPIN -> check each part -> show results

| Part | File | Job |
|---|---|---|
| Page | `index.html`, `css/styles.css` | Layout and appearance |
| Cleaning | `js/classify.js` | Clean pasted lines, mark CIN / LLPIN / unknown, flag duplicates |
| Rules | `js/rules.js` | Code tables (states, company types) |
| CIN checks | `js/validate-cin.js` | Check a CIN field by field. No page access |
| LLPIN checks | `js/validate-llpin.js` | Check an LLPIN. State, year and listing are not guessed |
| Entry point | `js/check.js` | `checkText(text)`: clean, route each line, return results to display |
| Export | `js/export.js` | Build the CSV file and the copied text; block spreadsheet formulas |
| Interface | `index.html`, `css/styles.css`, `js/app.js` | The page: read input, show summary and results |
| Tests | `tests/phase1-1.html` to `phase2-3.html` | Run the checks in a browser |

Scripts will be ordinary (non-module) scripts, so the page also opens by double-clicking `index.html`.

## Folder layout
    CIN Checker/
    |-- index.html
    |-- css/styles.css
    |-- js/                 classify.js, rules.js, validate-cin.js, validate-llpin.js, check.js, export.js, app.js
    |-- tests/              one test page per phase
    |-- docs/CIN_LLPIN_RULES.md
    |-- ai-chats/           exported AI conversations, unedited
    |-- README.md
    |-- CHANGELOG.md
    `-- .gitignore

## Validation rules
Full tables, sources and confidence tags are in [docs/CIN_LLPIN_RULES.md](docs/CIN_LLPIN_RULES.md).

- **CIN:** 21 characters: listing status, industry code, state or RoC code, year, ownership code, registration number.
- **LLPIN:** `AAA-1234`. State, year and listing status are not read from it.
- **Format only:** nothing is looked up with MCA.
- Some codes are unconfirmed; the rules file says which.

## Edge cases
Long lists are drawn 200 lines at a time. Counts, filters, copy and CSV always cover the whole list.
| Input | Behaviour |
|---|---|
| Nothing | Short prompt pointing to the sample data, no error and no counts |
| Blank lines | Ignored |
| Extra spaces | Trimmed |
| Lowercase | Accepted, shown in capitals, with a note |
| Wrong length | Say the expected and actual length |
| Letter `O` for digit `0` (and similar) | Name the position |
| Unknown state or type code | Name the code |
| Year in the future | Invalid |
| Duplicates | Flagged |
| Very long list | 200 lines drawn at a time, with a "Show more" button |
| Text that is neither | Say so plainly |
| Several numbers on one line, or a pasted paragraph | Ask for one per line; show only the first 80 characters |

## Run it
Tests: open the pages in `tests/` in a browser.

The app: open `index.html` in a browser.

## Deploy on GitHub Pages
1. Push the code to a public repository, with `index.html` at the top level.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. Open the address shown (usually `https://<username>.github.io/<repository>/`) in a private window.

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Browser and privacy notes
- Checking happens in your browser. The page makes no requests with your input.
- GitHub Pages [logs visitors' IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) for security purposes.
- Browsers and devices tested: TODO (Phase 4.3)

## Fonts
Geist for the interface and Atkinson Hyperlegible Mono for numbers, stored in `fonts/` with their SIL Open Font License files. The page loads nothing from other sites.
