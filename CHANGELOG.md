# Change log

## Rules
1. Add an entry only for an edit that was actually made to a file, in the phase where it was made.
2. Never backfill, guess or invent an entry. If an edit was missed, add it now and mark it "logged late".
3. Append only. To correct an old entry, add a new one that refers to its number.
4. Fill in "Steering / rejected" only when the author really pushed back, redirected or rejected something. Otherwise write "-".
5. A planned change is not a change. Plans belong in the README.

**Why** is one of: Steering, Architecture, Functionality, Presentation, Design, Bug fix.

## Entries

| # | Date (IST) | Phase | File / module / function | What changed | Why | Steering / rejected |
|---|---|---|---|---|---|---|
| 001 | 2026-12-29 | 0.1 | `README.md` | Created the README outline, with placeholders for unverified items | Presentation, Architecture | The AI's plan left the README to Phase 4.2. I asked for a detailed one before any code. |
| 002 | 2026-12-29 | 0.1 | `CHANGELOG.md` | Created this log and its rules | Steering | The AI's plan had no change log. I asked for one that also tracks where I pushed back. |
| 003 | 2026-12-29 | 0.1 | `.gitignore`, `ai-chats/`, `docs/` | Set up the starting folders (`.gitkeep` files hold the empty ones) | Architecture | - |
| 004 | 2026-12-29 | 0.2 | `docs/CIN_LLPIN_RULES.md` | Created the sourced rules. Official MoSPI text gives NIC-2004, not the NIC-2008 named in my request. Some MCA PDFs would not open (excerpts used). `NGO`, `LA`, `TS`, `OD`, `UT`, `LH` remain unconfirmed. | Functionality | I set the source order (official first) and a no-guessing rule before the research. |
| 005 | 2026-12-29 | 0.2 | `README.md`, validation rules | Replaced the provisional tables with a summary and link. The old text, written by the AI from a company page, gave wrong meanings for `FLC`, `GAP` and `GAT` compared with MoSPI. | Bug fix | Found while applying my official-sources-first rule. |
| 006 | 2026-12-29 | 0.2 | `README.md`, header and folder layout | Added the repository link, updated the status and the rules file name | Presentation | - |
| 007 | 2026-12-29 | 0.2 | `docs/CIN_LLPIN_RULES.md`, ownership codes | Added the 11-code MoSPI table verbatim, the `NPL` Section 25 (1956) to Section 8 (2013) note, the `FLC`/`GAP`/`GAT` source conflict, that `OPC` stays allowed, and that the survey's organisation-code instruction is not a format rule. Replaced the shorter notes that were there. | Functionality | I spot-checked the MoSPI/ASI ownership table and asked for the `NPL` Act update and the source-conflict note before any code. |
| 008 | 2026-12-29 | 1.1 | `js/classify.js` (`splitLines`, `cleanLine`, `classifyValue`, `parseInput`; helpers `explainUnknown`, `looksLikeCin`, `looksLikeLlpin`, `duplicateKey`), `tests/phase1-1.html` | Added input cleaning, CIN / LLPIN / UNKNOWN classification and duplicate flagging, with 27 browser test cases. No validation of CIN parts yet. | Functionality | I limited this phase to classification and a barebones test page, with no design or `index.html`. |
| 009 | 2026-12-29 | 1.2 | `js/rules.js` (code tables), `js/validate-cin.js` (`validateCin`), `tests/phase1-2.html` | Added field-by-field CIN checks with position-level errors and warnings, and 67 browser test cases. | Functionality | I locked four decisions: warn on `TS`, `OD`, `UT`, `LH`, `LA` and listed `PTC`; reject `NGO` with a hint toward `NPL`. |
| 010 | 2026-12-29 | 1.2 | `docs/CIN_LLPIN_RULES.md`, sections 4 and 5 | Replaced the open questions with the locked decisions; added `LA` to the edge cases. | Functionality | I asked for the decisions to be recorded. |
| 011 | 2026-12-29 | 1.2 | `README.md` | Corrected outdated file names, status, folder layout and test instructions. | Presentation | I asked for the outdated names to be fixed. |
| 012 | 2026-12-29 | 1.2 | `js/validate-cin.js` (`validateCin`), `js/rules.js` (`PRIVATE_TYPES`), `tests/phase1-2.html`, `docs/CIN_LLPIN_RULES.md` section 5 | A listed (`L`) number now warns for `OPC`, `ULT` and `GAT` as well as `PTC`. Added 4 tests (71 in total). Refines entries 009 and 010. | Functionality | I asked for the warning to cover all the private-style types, not only `PTC`. |
| 013 | 2026-12-29 | 1.3 | `js/validate-llpin.js` (`validateLlpin`), `js/rules.js` (`NOT_ENCODED`, LLPIN notice), `tests/phase1-3.html`, `README.md` | Added LLPIN checks: position-level errors, a warning when the hyphen is missing, and "Not encoded in LLPIN" for state, year and listing. 33 browser tests. Updated README status and file list. | Functionality | I specified that state, year and listing must never be guessed for an LLPIN. |
| 014 | 2026-12-29 | 1.4 | `js/check.js` (`checkText`, `guessKind`), `tests/phase1-4.html` | Added one entry point that cleans, de-duplicates, routes near-misses to the right validator and returns display-ready results, with 44 browser tests including 1,200 and 10,000 lines. One test first failed because it expected the wrong line count; the test was fixed. | Functionality | I asked for near-misses to reach the right validator for an exact position error, and for one entry point before any UI. |
| 015 | 2026-12-29 | 1.4 | `js/validate-llpin.js`, `README.md`, `docs/CIN_LLPIN_RULES.md` section 4 | Hidden characters now get their own LLPIN message. README updated. Corrected the rules table, which still said `AAA1234` is invalid after 1.3 made it a warning. | Bug fix | - |
| 016 | 2026-12-29 | 2.1 | `index.html`, `css/styles.css`, `js/app.js`, `README.md` | Built the first working page: paste box, Check, Clear and sample data buttons, summary counts, per-line results and a format-only notice. Plain baseline styling. README updated to match. | Functionality, Design | I set the audience (CAs, lawyers, business owners), asked for calm styling that needs no instructions, and left design polish to Module 3. |
