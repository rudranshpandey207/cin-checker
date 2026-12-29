/*
 * Phase 1.4: the one entry point for the page.
 * checkText(pastedText) -> { entries, summary }
 * Load order: rules.js, classify.js, validate-cin.js, validate-llpin.js, check.js
 *
 * Each entry: { lineNumber, raw, value, kind, entity, status, errors, warnings,
 *               suggestion, duplicateOf, details, notice }
 *   kind    'CIN' | 'LLPIN' | 'UNKNOWN'
 *   status  'valid' | 'warning' | 'invalid'
 */
(function (root) {
  'use strict';

  var node = typeof module !== 'undefined' && module.exports;
  var R = node ? require('./rules.js') : root.CinRules;
  var C = node ? require('./classify.js') : root.CinClassify;
  var cin = node ? require('./validate-cin.js') : root.CinValidator;
  var llpin = node ? require('./validate-llpin.js') : root.LlpinValidator;

  // Longer lines are never a single mistyped number.
  var MAX_ATTEMPT = 60;

  // Only the letters and digits, capitalised (a-z only, as in classify.js).
  function compactOf(value) {
    return value.replace(/[^A-Za-z0-9]/g, '');
  }

  function count(text, pattern) {
    return (text.match(pattern) || []).length;
  }

  // Was this unrecognised line probably meant to be a CIN or an LLPIN?
  function guessKind(value) {
    if (value.length > MAX_ATTEMPT) return 'UNKNOWN';
    var compact = compactOf(value);
    if (compact.length >= 17 && compact.length <= 25 && count(compact, /\d/g) >= 8) return 'CIN';
    var llpinShape = /^[A-Z0-9]{3}[-\u2010-\u2015\u2212][A-Z0-9]{4}$/.test(value);
    var llpinParts = compact.length >= 6 && compact.length <= 9 &&
      count(compact.slice(0, 3), /[A-Z]/g) >= 2 && count(compact.slice(3), /\d/g) >= 2;
    return llpinShape || llpinParts ? 'LLPIN' : 'UNKNOWN';
  }

  // Spaces, punctuation and hidden characters inside a CIN, by position as typed.
  function strayErrors(value) {
    var errors = [];
    for (var i = 0; i < value.length; i++) {
      var c = value.charAt(i);
      if (/[A-Z0-9]/.test(c)) continue;
      var what = /\s/.test(c) ? 'is a space'
        : /[\u00AD\u200B-\u200F\u2060\uFEFF]/.test(c) ? 'is a hidden character'
        : 'is "' + c + '", which a CIN does not use';
      errors.push({ field: 'format', from: i + 1, to: i + 1, message: 'Position ' + (i + 1) + ' ' + what + '. Remove it.' });
    }
    return errors;
  }

  function checkCin(value) {
    var strays = strayErrors(value);
    if (!strays.length) return cin.validateCin(value);

    var cleaned = compactOf(value);
    var result = cin.validateCin(cleaned);
    var rest = result.errors.map(function (e) {
      return {
        field: e.field, from: e.from, to: e.to,
        message: e.message + ' (Counted without the extra characters.)'
      };
    });
    return {
      value: value, status: 'invalid', errors: strays.concat(rest), warnings: [],
      fields: null, notice: result.notice,
      suggestion: result.status === 'invalid' ? null : cleaned
    };
  }

  function checkLlpin(value) {
    var result = llpin.validateLlpin(value);
    if (result.status === 'invalid') {
      var retry = llpin.validateLlpin(compactOf(value));
      result.suggestion = retry.status === 'invalid' ? null : retry.normalised;
    } else {
      result.suggestion = result.warnings.length ? result.normalised : null;
    }
    return result;
  }

  // Flat, display-ready values. null means "nothing to show".
  function cinDetails(f) {
    if (!f) return null;
    return {
      listing: f.listing && f.listing.label,
      state: f.state && f.state.name,
      stateOffice: f.state && f.state.office,
      year: f.year && f.year.value,
      companyType: f.ownership && f.ownership.label,
      typeCode: f.ownership && f.ownership.code,
      industry: f.industry && f.industry.code,
      registration: f.registration && f.registration.number
    };
  }

  function llpinDetails(f) {
    if (!f) return null;
    return {
      listing: f.listing, state: f.state, stateOffice: null, year: f.year,
      companyType: f.entity, typeCode: null, industry: null, registration: null
    };
  }

  function checkEntry(line) {
    var kind = line.type === C.TYPES.UNKNOWN ? guessKind(line.value) : line.type;
    var entry = {
      lineNumber: line.lineNumber, raw: line.raw, value: line.value, kind: kind,
      entity: kind === 'CIN' ? 'Company' : kind === 'LLPIN' ? 'LLP' : null,
      status: 'invalid', errors: [], warnings: [], suggestion: null,
      duplicateOf: line.duplicateOf, details: null, notice: null
    };
    if (kind === 'UNKNOWN') {
      entry.errors = [{ field: 'format', from: 1, to: line.value.length, message: line.reason }];
      return entry;
    }
    var result = kind === 'CIN' ? checkCin(line.value) : checkLlpin(line.value);
    entry.status = result.status;
    entry.errors = result.errors;
    entry.warnings = result.warnings;
    entry.suggestion = result.suggestion || null;
    entry.details = kind === 'CIN' ? cinDetails(result.fields) : llpinDetails(result.fields);
    entry.notice = result.notice;
    return entry;
  }

  function summarise(entries) {
    var s = { total: entries.length, valid: 0, warning: 0, invalid: 0, cin: 0, llpin: 0, unknown: 0, duplicates: 0 };
    entries.forEach(function (e) {
      s[e.status]++;
      s[e.kind.toLowerCase()]++;
      if (e.duplicateOf !== null) s.duplicates++;
    });
    return s;
  }

  function checkText(text) {
    var entries = C.parseInput(text).map(checkEntry);
    return { entries: entries, summary: summarise(entries) };
  }

  var api = { checkText: checkText, guessKind: guessKind, FORMAT_ONLY_NOTICE: R.FORMAT_ONLY_NOTICE };

  if (node) {
    module.exports = api;
  } else {
    root.CinCheck = api;
  }
})(this);
