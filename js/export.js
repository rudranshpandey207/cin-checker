/*
 * Phase 2.2: turn checked entries into CSV (download) or tab-separated text (copy).
 * Pure functions, no page access.
 */
(function (root) {
  'use strict';

  var HEADERS = ['Line', 'Number', 'Status', 'Company or LLP', 'Listing', 'State', 'RoC office',
    'Year of incorporation', 'Company type', 'Errors', 'Warnings', 'Suggestion',
    'Duplicate of line', 'Scope of check'];
  var STATUS = { valid: 'Valid', warning: 'Valid, with a warning', invalid: 'Invalid' };
  var SCOPE = 'Format only, not looked up with MCA';

  // Excel cells hold at most 32,767 characters.
  var MAX_CELL = 32000;

  // One line per cell, and nothing a spreadsheet would run as a formula.
  function safe(value) {
    if (value === null || value === undefined) return '';
    var text = String(value).replace(/[\t\r\n]+/g, ' ');
    if (text.length > MAX_CELL) text = text.slice(0, MAX_CELL) + ' [cut: too long for a cell]';
    return /^\s*[=+\-@]/.test(text) ? "'" + text : text;
  }

  function messages(items) {
    return items.map(function (i) { return i.message; }).join(' | ');
  }

  function toRow(e) {
    var d = e.details || {};
    return [e.lineNumber, e.value, STATUS[e.status], e.entity, d.listing, d.state, d.stateOffice,
      d.year, d.companyType, messages(e.errors), messages(e.warnings),
      e.status === 'invalid' ? e.suggestion : '', e.duplicateOf, SCOPE].map(safe);
  }

  function toTable(entries) {
    return [HEADERS].concat(entries.map(toRow));
  }

  function quote(cell) {
    return '"' + cell.replace(/"/g, '""') + '"';
  }

  function toCsv(entries) {
    return toTable(entries).map(function (row) { return row.map(quote).join(','); }).join('\r\n') + '\r\n';
  }

  function toTsv(entries) {
    return toTable(entries).map(function (row) { return row.join('\t'); }).join('\n');
  }

  var api = { HEADERS: HEADERS, toTable: toTable, toCsv: toCsv, toTsv: toTsv };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CinExport = api;
  }
})(this);
