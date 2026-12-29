/*
 * Phase 1.1: clean pasted lines and sort them into CIN, LLPIN or UNKNOWN.
 * "CIN" / "LLPIN" mean "looks like one". Whether it is valid is checked later.
 * A plain script (not an ES module) so pages still work when opened from disk.
 */
(function (root) {
  'use strict';

  var TYPES = { CIN: 'CIN', LLPIN: 'LLPIN', UNKNOWN: 'UNKNOWN' };
  var CIN_LENGTH = 21;

  function splitLines(text) {
    return String(text == null ? '' : text).split(/\r\n|\r|\n/);
  }

  // Trim the ends, turn runs of inner whitespace into one space, and capitalise.
  // Inner spaces are never removed, so a broken number is not silently "fixed".
  // Only a-z are capitalised: toUpperCase() would turn look-alikes into A-Z.
  function cleanLine(raw) {
    return String(raw)
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[a-z]/g, function (c) { return c.toUpperCase(); });
  }

  // No single mistyped number is longer than this.
  var LONG_LINE = 60;

  // How many separate CINs or LLPINs were typed on one line.
  function countNumbers(value) {
    return value.split(/[\s,;|]+/).filter(function (part) {
      return looksLikeCin(part) || looksLikeLlpin(part);
    }).length;
  }

  // Why a cleaned value is neither a CIN nor an LLPIN candidate.
  function explainUnknown(value) {
    var numbers = countNumbers(value);
    if (numbers > 1) {
      return 'Has ' + numbers + ' numbers on one line. Put each one on its own line.';
    }
    if (value.length > LONG_LINE) {
      // Array.from counts an emoji as one character, not two.
      return 'This line has ' + Array.from(value).length.toLocaleString('en-IN') + ' characters. Put one CIN or LLPIN on each line.';
    }
    var compact = value.replace(/ /g, '');
    if (/[\u00AD\u200B-\u200F\u2060\uFEFF]/.test(value)) {
      return 'Contains a hidden character. Delete the line and type it again.';
    }
    if (compact !== value && (looksLikeCin(compact) || looksLikeLlpin(compact))) {
      return 'Contains a space inside the number. Remove it.';
    }
    if (/[\u2010-\u2015\u2212]/.test(value)) {
      return 'Uses a long dash. An LLPIN uses a plain hyphen (-).';
    }
    if (/^[A-Z]{3}-{2,}\d{4}$/.test(value)) {
      return 'Has more than one hyphen. An LLPIN looks like AAA-1234.';
    }
    if (/^[A-Z0-9]{3}-[A-Z0-9]{4}$/.test(value)) {
      return 'Looks like an LLPIN, but it needs three letters, a hyphen, then four digits. Check for O and 0, or I and 1.';
    }
    if (/[^A-Z0-9 -]/.test(value)) {
      return 'Contains characters that are not used in a CIN or LLPIN.';
    }
    if (/^[LU]\d/.test(compact) && compact.length !== CIN_LENGTH) {
      return 'Looks like a CIN, but has ' + compact.length + ' characters. A CIN has ' + CIN_LENGTH + '.';
    }
    return 'Not a CIN (' + CIN_LENGTH + ' letters and digits) or an LLPIN (like AAA-1234).';
  }

  function looksLikeCin(value) {
    return value.length === CIN_LENGTH && /^[A-Z0-9]+$/.test(value);
  }

  function looksLikeLlpin(value) {
    return /^[A-Z]{3}-?\d{4}$/.test(value);
  }

  // Classify one already-cleaned value.
  function classifyValue(value) {
    if (looksLikeCin(value)) {
      return { type: TYPES.CIN, reason: null };
    }
    if (looksLikeLlpin(value)) {
      return { type: TYPES.LLPIN, reason: null };
    }
    return { type: TYPES.UNKNOWN, reason: explainUnknown(value) };
  }

  // AAA1234 and AAA-1234 are the same number for duplicate detection.
  function duplicateKey(value, type) {
    return type === TYPES.LLPIN ? value.replace('-', '') : value;
  }

  // Text in, one entry per non-blank line out, in the original order.
  function parseInput(text) {
    var firstSeen = new Map();
    var entries = [];
    splitLines(text).forEach(function (raw, index) {
      var value = cleanLine(raw);
      if (value === '') return;
      var result = classifyValue(value);
      var key = duplicateKey(value, result.type);
      var entry = {
        lineNumber: index + 1,
        raw: raw,
        value: value,
        type: result.type,
        reason: result.reason,
        hasHyphen: result.type === TYPES.LLPIN ? value.indexOf('-') !== -1 : null,
        wasTrimmed: raw !== raw.trim(),
        wasLowercase: /[a-z]/.test(raw),
        duplicateOf: firstSeen.has(key) ? firstSeen.get(key) : null
      };
      if (!firstSeen.has(key)) firstSeen.set(key, entry.lineNumber);
      entries.push(entry);
    });
    return entries;
  }

  var api = {
    TYPES: TYPES,
    splitLines: splitLines,
    cleanLine: cleanLine,
    classifyValue: classifyValue,
    parseInput: parseInput
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CinClassify = api;
  }
})(this);
