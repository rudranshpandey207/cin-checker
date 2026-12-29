/*
 * Phase 1.2: check a CIN field by field.
 * validateCin(value, { currentYear }) -> { status, errors, warnings, fields, notice }
 * status is 'valid', 'warning' (correct format, but flagged) or 'invalid'.
 * Positions in messages are counted from 1. Needs js/rules.js loaded first.
 */
(function (root) {
  'use strict';

  var R = (typeof module !== 'undefined' && module.exports) ? require('./rules.js') : root.CinRules;
  var LENGTH = 21;

  function has(table, key) {
    return Object.prototype.hasOwnProperty.call(table, key);
  }

  function normalise(value) {
    return String(value == null ? '' : value).trim()
      .replace(/[a-z]/g, function (c) { return c.toUpperCase(); });
  }

  function issue(field, from, to, message) {
    return { field: field, from: from, to: to, message: message };
  }

  function show(c) {
    return c === ' ' ? 'a space' : '"' + c + '"';
  }

  // One error for each non-digit in a numeric segment.
  function digitErrors(field, label, text, start) {
    var errors = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      if (c >= '0' && c <= '9') continue;
      var hint = c === 'O' ? ' This is the letter O; did you mean zero (0)?'
        : c === 'I' || c === 'L' ? ' Did you mean the digit 1?' : '';
      errors.push(issue(field, start + i, start + i,
        'Position ' + (start + i) + ' (' + label + ') must be a digit, not ' + show(c) + '.' + hint));
    }
    return errors;
  }

  function checkListing(code, out) {
    if (code === 'L') return { code: code, label: 'Listed' };
    if (code === 'U') return { code: code, label: 'Unlisted' };
    out.errors.push(issue('listing', 1, 1,
      'Position 1 (listing status) must be L (listed) or U (unlisted), not ' + show(code) + '.'));
    return null;
  }

  // The five digits are never looked up: a CIN does not say which NIC edition it uses.
  function checkIndustry(code, out) {
    var errors = digitErrors('industry', 'industry code', code, 2);
    out.errors.push.apply(out.errors, errors);
    return errors.length ? null : { code: code };
  }

  function checkState(code, out) {
    if (has(R.STATES, code)) return { code: code, name: R.STATES[code], office: null };
    if (has(R.ROC_CODES, code)) {
      return { code: code, name: R.ROC_CODES[code].name, office: R.ROC_CODES[code].office };
    }
    if (has(R.UNCONFIRMED_STATES, code)) {
      var u = R.UNCONFIRMED_STATES[code];
      out.warnings.push(issue('state', 7, 8,
        'State code ' + code + ' (' + u.name + ') is not confirmed. ' + u.why));
      return { code: code, name: u.name, office: null };
    }
    var hint = code === 'CG' ? ' Chhattisgarh is written CT.'
      : code === 'UK' ? ' Uttarakhand is written UR.'
      : /\d/.test(code) ? ' This part must be two letters.' : '';
    out.errors.push(issue('state', 7, 8,
      'Positions 7-8: ' + show(code) + ' is not a known state or RoC code.' + hint));
    return null;
  }

  function checkYear(text, currentYear, out) {
    var errors = digitErrors('year', 'year', text, 9);
    if (errors.length) {
      out.errors.push.apply(out.errors, errors);
      return null;
    }
    var year = Number(text);
    if (year > currentYear) {
      out.errors.push(issue('year', 9, 12,
        'Positions 9-12: year ' + year + ' is in the future. The latest possible is ' + currentYear + '.'));
      return null;
    }
    if (year < R.MIN_YEAR) {
      out.errors.push(issue('year', 9, 12,
        'Positions 9-12: year ' + year + ' is too early. This checker accepts ' + R.MIN_YEAR + ' onwards.'));
      return null;
    }
    return { value: year };
  }

  function checkOwnership(code, out) {
    if (has(R.OWNERSHIP, code)) return { code: code, label: R.OWNERSHIP[code] };
    var message = code === 'NGO'
      ? '"NGO" is not a valid CIN code. Not-for-profit (Section 8) companies use NPL.'
      : show(code) + ' is not a known company type code.' +
        (/\d/.test(code) ? ' This part must be three letters.' : '');
    out.errors.push(issue('ownership', 13, 15, 'Positions 13-15: ' + message));
    return null;
  }

  function checkRegistration(text, out) {
    var errors = digitErrors('registration', 'registration number', text, 16);
    out.errors.push.apply(out.errors, errors);
    return errors.length ? null : { number: text };
  }

  function validateCin(value, options) {
    var currentYear = (options && options.currentYear) || new Date().getFullYear();
    var cin = normalise(value);
    var out = {
      value: cin, status: 'invalid', errors: [], warnings: [],
      fields: null, notice: R.FORMAT_ONLY_NOTICE
    };

    // With the wrong length the positions cannot be trusted, so stop here.
    if (cin.length !== LENGTH) {
      var diff = Math.abs(LENGTH - cin.length);
      out.errors.push(issue('length', 1, cin.length,
        'A CIN has 21 characters; this has ' + cin.length + ' (' + diff +
        (cin.length < LENGTH ? ' too few).' : ' too many).')));
      return out;
    }

    out.fields = {
      listing: checkListing(cin.slice(0, 1), out),
      industry: checkIndustry(cin.slice(1, 6), out),
      state: checkState(cin.slice(6, 8), out),
      year: checkYear(cin.slice(8, 12), currentYear, out),
      ownership: checkOwnership(cin.slice(12, 15), out),
      registration: checkRegistration(cin.slice(15), out)
    };

    var type = cin.slice(12, 15);
    if (cin.charAt(0) === 'L' && R.PRIVATE_TYPES.indexOf(type) !== -1) {
      out.warnings.push(issue('ownership', 13, 15,
        'Marked listed (L) but the type is private (' + type + '). This is unusual; please check the number.'));
    }

    out.status = out.errors.length ? 'invalid' : out.warnings.length ? 'warning' : 'valid';
    return out;
  }

  var api = { validateCin: validateCin };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CinValidator = api;
  }
})(this);
