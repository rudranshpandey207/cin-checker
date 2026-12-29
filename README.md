# CIN checker

Paste a list of Indian company CINs and LLPINs, one per line, and see what each one means.

> **Status: Phase 0.2 (rules research). The app is not built yet.** Anything marked *Planned* does not exist. Anything marked **TODO** is not yet known or verified.

- **Live page:** TODO (Phase 4.1)
- **Repository:** https://github.com/rudranshpandey207/cin-checker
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
