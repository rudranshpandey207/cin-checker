/*
 * Phases 2.1-2.3: connect the page to CinCheck.checkText, filter, export and
 * draw long lists in batches.
 * Pasted text is only ever written with textContent, never as HTML.
 */
(function () {
  'use strict';

  // Made-up numbers chosen to show each kind of result.
  var SAMPLE = [
    'L17110MH1973PLC019786',
    'AAA-1234',
    'U62013DC2026PTC123456',
    'L72200KA2015PTC123456',
    'AAB1234',
    'AAC-12O4',
    'U74999DL2018PTCO12345',
    'U85300MH2015NGO123456',
    'aaa-1234'
  ].join('\n');

  var STATUS = { valid: 'Valid', warning: 'Warning', invalid: 'Invalid' };

  var form = document.getElementById('form');
  var input = document.getElementById('input');
  var message = document.getElementById('message');
  var results = document.getElementById('results');
  var filters = document.getElementById('filters');
  var rows = document.getElementById('rows');
  var shown = document.getElementById('shown');
  var exportStatus = document.getElementById('export-status');

  var FILTERS = [
    { key: 'all', label: 'All', match: function () { return true; } },
    { key: 'valid', label: 'Valid', match: function (e) { return e.status === 'valid'; } },
    { key: 'warning', label: 'Warnings', match: function (e) { return e.status === 'warning'; } },
    { key: 'invalid', label: 'Invalid', match: function (e) { return e.status === 'invalid'; } },
    { key: 'duplicate', label: 'Duplicates', match: function (e) { return e.duplicateOf !== null; } }
  ];

  var more = document.getElementById('more');

  // Rows drawn at a time. Counts, filters and export always use the full list.
  var BATCH = 200;
  var MAX_SHOWN_CHARS = 80;

  var entries = [];
  var drawn = 0;
  var current = FILTERS[0];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // Keep a pasted paragraph from filling the screen. Splits by whole characters.
  function shorten(value) {
    if (value.length <= MAX_SHOWN_CHARS) return value;
    var start = Array.from(value.slice(0, MAX_SHOWN_CHARS * 2)).slice(0, MAX_SHOWN_CHARS).join('');
    return start + '\u2026 (' + Array.from(value).length.toLocaleString('en-IN') + ' characters)';
  }

  function pair(label, value, className) {
    var box = el('div', className);
    box.appendChild(el('dt', null, label));
    box.appendChild(el('dd', null, value));
    return box;
  }

  // Length of each CIN part: listing, industry, state, year, ownership, number.
  var CIN_PARTS = [1, 5, 2, 4, 3, 6];

  // A 21-character CIN is split into its parts, and any part with a problem is marked.
  function numberHeading(entry) {
    if (entry.kind !== 'CIN' || entry.value.length !== 21) {
      return el('h3', 'number', shorten(entry.value));
    }
    var heading = el('h3', 'number');
    var start = 1;
    CIN_PARTS.forEach(function (length) {
      var end = start + length - 1;
      function touches(issue) { return issue.from <= end && issue.to >= start; }
      var className = 'part' + (entry.errors.some(touches) ? ' bad'
        : entry.warnings.some(touches) ? ' check' : '');
      heading.appendChild(el('span', className, entry.value.slice(start - 1, end)));
      start = end + 1;
    });
    return heading;
  }

  function field(label, value, note, positions) {
    var missing = value === null || value === undefined;
    var box = pair(label, missing ? 'Could not read' : value,
      missing || value === 'Not encoded in LLPIN' ? 'muted' : null);
    // Kept as real text so it still reads correctly when selected and copied.
    if (note) box.lastChild.appendChild(document.createTextNode(' (' + note + ')'));
    if (positions) box.firstChild.appendChild(el('span', 'positions', (positions.length > 1 ? 'Positions ' : 'Position ') + positions));
    return box;
  }

  function detailList(entry) {
    var d = entry.details;
    var list = el('dl', 'details');
    // Only a CIN carries these in fixed positions.
    var cin = entry.kind === 'CIN';
    list.appendChild(field('Listing', d.listing, null, cin && '1'));
    list.appendChild(field('State', d.state, d.stateOffice, cin && '7\u20138'));
    list.appendChild(field('Year of incorporation', d.year, null, cin && '9\u201312'));
    list.appendChild(field('Company type', d.companyType, null, cin && '13\u201315'));
    return list;
  }

  function issues(title, items, className) {
    var box = el('div', className);
    box.appendChild(el('h4', null, title));
    var list = el('ul');
    items.forEach(function (item) { list.appendChild(el('li', null, item.message)); });
    box.appendChild(list);
    return box;
  }

  function row(entry) {
    var item = el('li', 'row ' + entry.status);

    var head = el('div', 'row-head');
    head.appendChild(numberHeading(entry));
    var pills = el('div', 'pills');
    pills.appendChild(el('span', 'pill status', STATUS[entry.status]));
    if (entry.duplicateOf !== null) pills.appendChild(el('span', 'pill duplicate', 'Duplicate'));
    head.appendChild(pills);
    item.appendChild(head);

    var meta = el('p', 'meta',
      (entry.entity || 'Not a company or LLP number') + ', line ' + entry.lineNumber +
      (entry.duplicateOf !== null ? '. ' : ''));
    if (entry.duplicateOf !== null) {
      meta.appendChild(el('strong', null, 'Duplicate of line ' + entry.duplicateOf));
    }
    item.appendChild(meta);

    if (entry.details) item.appendChild(detailList(entry));
    if (entry.errors.length) item.appendChild(issues('What is wrong', entry.errors, 'errors'));
    if (entry.warnings.length) item.appendChild(issues('Please check', entry.warnings, 'warnings'));
    if (entry.suggestion && entry.status === 'invalid') {
      var tip = el('p', 'suggestion', 'Did you mean ');
      tip.appendChild(el('code', null, entry.suggestion));
      tip.appendChild(document.createTextNode('?'));
      item.appendChild(tip);
    }
    return item;
  }

  function visible() {
    return entries.filter(current.match);
  }

  function number(n) {
    return n.toLocaleString('en-IN');
  }

  // Add the next batch of matching rows to the page.
  function drawMore(list) {
    var fragment = document.createDocumentFragment();
    list.slice(drawn, drawn + BATCH).forEach(function (entry) { fragment.appendChild(row(entry)); });
    rows.appendChild(fragment);
    drawn = Math.min(drawn + BATCH, list.length);

    var left = list.length - drawn;
    more.hidden = !left;
    more.textContent = 'Show ' + number(Math.min(BATCH, left)) + ' more (' + number(left) + ' left)';

    var all = current.key === 'all';
    var text = !list.length ? 'No lines under ' + current.label + '.'
      : all ? 'Copy and download include every line.'
      : 'Copy and download include only the ' + number(list.length) + ' under ' + current.label + '.';
    if (left) text = 'Showing ' + number(drawn) + ' of ' + number(list.length) + '. ' + text;
    shown.textContent = text;
  }

  function applyFilter(filter) {
    current = filter;
    Array.prototype.forEach.call(filters.children, function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.key === filter.key));
    });
    var list = visible();
    rows.textContent = '';
    drawn = 0;
    drawMore(list);
    document.getElementById('copy').disabled = !list.length;
    document.getElementById('download').disabled = !list.length;
    exportStatus.textContent = '';
  }

  // Speak a change to screen readers; sighted users can already see it.
  function announce(text) {
    message.classList.add('sr-only');
    message.textContent = text;
  }

  function showMore() {
    var before = drawn;
    drawMore(visible());
    announce(shown.textContent);
    // Carry on from the first new row, so keyboard focus is not lost with the button.
    var next = rows.children[before];
    if (next) {
      next.tabIndex = -1;
      next.focus();
    }
  }

  function showFilters() {
    filters.textContent = '';
    FILTERS.forEach(function (filter) {
      var button = el('button');
      button.type = 'button';
      button.dataset.key = filter.key;
      button.appendChild(el('span', 'filter-label', filter.label));
      button.appendChild(document.createTextNode(' '));
      button.appendChild(el('span', 'filter-count', number(entries.filter(filter.match).length)));
      button.addEventListener('click', function () {
        applyFilter(filter);
        announce(shown.textContent);
      });
      filters.appendChild(button);
    });
  }

  // For browsers that refuse the clipboard API.
  function copyByHand(text) {
    var box = el('textarea', 'sr-only');
    box.value = text;
    document.body.appendChild(box);
    box.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    box.remove();
    return ok;
  }

  function copy() {
    var list = visible();
    var text = window.CinExport.toTsv(list);
    function done(ok) {
      exportStatus.textContent = ok
        ? 'Copied ' + list.length + (list.length === 1 ? ' line.' : ' lines.') + ' Paste into a spreadsheet or email.'
        : 'Could not copy. Use Download CSV instead.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(copyByHand(text)); });
    } else {
      done(copyByHand(text));
    }
  }

  function download() {
    // The leading BOM tells Excel the file is UTF-8.
    var blob = new Blob(['\ufeff' + window.CinExport.toCsv(visible())], { type: 'text/csv;charset=utf-8' });
    var link = el('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'cin-check-' + current.key + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }

  function reset(text) {
    results.hidden = true;
    rows.textContent = '';
    filters.textContent = '';
    entries = [];
    drawn = 0;
    more.hidden = true;
    message.classList.remove('sr-only');
    message.textContent = text || '';
  }

  function check() {
    var out = window.CinCheck.checkText(input.value);
    if (!out.entries.length) {
      reset('There is nothing to check yet. Paste one CIN or LLPIN per line, or press Load sample data.');
      input.focus();
      return;
    }
    entries = out.entries;
    showFilters();
    applyFilter(FILTERS[0]);
    results.hidden = false;
    var s = out.summary;
    message.classList.add('sr-only');
    message.textContent = 'Checked ' + s.total + (s.total === 1 ? ' line: ' : ' lines: ') +
      s.valid + ' valid, ' + s.warning + ' with warnings, ' + s.invalid + ' invalid.';
    // On small screens the results start below the fold.
    if (results.getBoundingClientRect().top > window.innerHeight * 0.6) {
      results.scrollIntoView({ block: 'start' });
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    check();
  });

  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      check();
    }
  });

  document.getElementById('sample').addEventListener('click', function () {
    input.value = SAMPLE;
    check();
  });

  more.addEventListener('click', showMore);
  document.getElementById('copy').addEventListener('click', copy);
  document.getElementById('download').addEventListener('click', download);

  document.getElementById('clear').addEventListener('click', function () {
    input.value = '';
    reset('');
    input.focus();
  });
})();
