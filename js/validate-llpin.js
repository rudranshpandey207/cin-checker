/*
 * Phase 1.3: check an LLPIN (three letters, hyphen, four digits).
 * validateLlpin(value) -> { value, normalised, status, errors, warnings, fields, notice }
 * State, year and listing status are never guessed: an LLPIN does not carry them.
 * Positions are counted from 1 in the text as typed. Needs js/rules.js first.
 */
(function (root) {
  'use strict';

  var R = (typeof module !== 'undefined' && module.exports) ? require('./rules.js') : root.CinRules;

  function normalise(value) {
    return String(value == null ? '' : value).trim()
      .replace(/[a-z]/g, function (c) { return c.toUpperCase(); });
  }

  function issue(field, from, to, message) {
    return { field: field, from: from, to: to, message: message };
  }

  // Spaces, long dashes, symbols and hyphen problems.
  function punctuationErrors(text) {
    var errors = [];
    var hyphens = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      var at = i + 1;
      if (c === '-') hyphens.push(at);
      else if (/[\u00AD\u200B-\u200F\u2060\uFEFF]/.test(c)) {
        errors.push(issue('format', at, at, 'Position ' + at + ' is a hidden character. Remove it.'));
      } else if (/\s/.test(c)) {
        errors.push(issue('format', at, at, 'Position ' + at + ' is a space. Remove it.'));
      } else if (/[\u2010-\u2015\u2212]/.test(c)) {
        errors.push(issue('hyphen', at, at, 'Position ' + at + ' is a long dash. Use a plain hyphen (-).'));
      } else if (!/[A-Z0-9]/.test(c)) {
        errors.push(issue('format', at, at,
          'Position ' + at + ' has a character that is not allowed: "' + c + '".'));
      }
    }
    if (hyphens.length > 1) {
      errors.push(issue('hyphen', hyphens[0], hyphens[hyphens.length - 1],
        'There are ' + hyphens.length + ' hyphens. An LLPIN has one, after the three letters.'));
    }
    return { errors: errors, hyphens: hyphens };
  }

  // The letters and digits, each remembering its position in the typed text.
  function lettersAndDigits(text) {
    var list = [];
    for (var i = 0; i < text.length; i++) {
      if (/[A-Z0-9]/.test(text.charAt(i))) list.push({ c: text.charAt(i), at: i + 1 });
    }
    return list;
  }

  function characterErrors(chars) {
    var errors = [];
    chars.forEach(function (item, index) {
      var c = item.c;
      var message = null;
      if (index < 3 && !/[A-Z]/.test(c)) {
        message = 'must be a letter, not "' + c + '".' +
          (c === '0' ? ' Did you mean the letter O?' : c === '1' ? ' Did you mean the letter I?' : '');
      } else if (index >= 3 && !/[0-9]/.test(c)) {
        message = 'must be a digit, not "' + c + '".' +
          (c === 'O' ? ' This is the letter O; did you mean zero (0)?'
            : c === 'I' || c === 'L' ? ' Did you mean the digit 1?' : '');
      }
      if (message) {
        errors.push(issue(index < 3 ? 'prefix' : 'number', item.at, item.at,
          'Position ' + item.at + ' ' + message));
      }
    });
    return errors;
  }

  function validateLlpin(value) {
    var llpin = normalise(value);
    var out = {
      value: llpin, normalised: null, status: 'invalid', errors: [], warnings: [],
      fields: null, notice: R.LLPIN_FORMAT_ONLY_NOTICE
    };

    var punctuation = punctuationErrors(llpin);
    var chars = lettersAndDigits(llpin);
    out.errors = punctuation.errors;

    // With the wrong count the positions cannot be trusted.
    if (chars.length !== 7) {
      out.errors.push(issue('length', 1, llpin.length,
        'An LLPIN has 3 letters and 4 digits (7 characters, plus the hyphen); this has ' +
        chars.length + '.'));
      return out;
    }

    out.errors = out.errors.concat(characterErrors(chars));

    var hyphens = punctuation.hyphens;
    if (hyphens.length === 1 && hyphens[0] !== 4) {
      out.errors.push(issue('hyphen', hyphens[0], hyphens[0],
        'The hyphen is in the wrong place. It goes after the third letter, like AAA-1234.'));
    }

    if (out.errors.length) return out;

    var compact = chars.map(function (item) { return item.c; }).join('');
    out.normalised = compact.slice(0, 3) + '-' + compact.slice(3);
    if (!hyphens.length) {
      out.warnings.push(issue('hyphen', 4, 4, 'The hyphen is missing. Read as ' + out.normalised + '.'));
    }
    out.status = out.warnings.length ? 'warning' : 'valid';
    out.fields = {
      entity: 'Limited Liability Partnership',
      prefix: compact.slice(0, 3),
      number: compact.slice(3),
      state: R.NOT_ENCODED,
      year: R.NOT_ENCODED,
      listing: R.NOT_ENCODED
    };
    return out;
  }

  var api = { validateLlpin: validateLlpin };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LlpinValidator = api;
  }
})(this);
