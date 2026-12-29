/*
 * Phase 2.1: connect the page to CinCheck.checkText.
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

  var STATUS = { valid: 'Valid', warning: 'Valid, with a warning', invalid: 'Invalid' };

  var form = document.getElementById('form');
  var input = document.getElementById('input');
  var message = document.getElementById('message');
  var results = document.getElementById('results');
  var summary = document.getElementById('summary');
  var rows = document.getElementById('rows');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function pair(label, value, className) {
    var box = el('div', className);
    box.appendChild(el('dt', null, label));
    box.appendChild(el('dd', null, value));
    return box;
  }

  function field(label, value, note) {
    var missing = value === null || value === undefined;
    var box = pair(label, missing ? 'Could not read' : value,
      missing || value === 'Not encoded in LLPIN' ? 'muted' : null);
    if (note) box.lastChild.appendChild(el('span', 'note', note));
    return box;
  }

  function detailList(entry) {
    var d = entry.details;
    var list = el('dl', 'details');
    list.appendChild(field('Listing', d.listing));
    list.appendChild(field('State', d.state, d.stateOffice));
    list.appendChild(field('Year of incorporation', d.year));
    list.appendChild(field('Company type', d.companyType));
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
    head.appendChild(el('h3', 'number', entry.value));
    head.appendChild(el('span', 'status', STATUS[entry.status]));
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

  function showSummary(s) {
    summary.textContent = '';
    [['Total', s.total], ['Valid', s.valid], ['Warnings', s.warning],
     ['Invalid', s.invalid], ['Duplicates', s.duplicates]].forEach(function (c) {
      summary.appendChild(pair(c[0], c[1]));
    });
  }

  function reset(text) {
    results.hidden = true;
    rows.textContent = '';
    summary.textContent = '';
    message.classList.remove('sr-only');
    message.textContent = text || '';
  }

  function check() {
    var out = window.CinCheck.checkText(input.value);
    if (!out.entries.length) {
      reset('Nothing to check yet. Paste a number, or load the sample data.');
      return;
    }
    var fragment = document.createDocumentFragment();
    out.entries.forEach(function (entry) { fragment.appendChild(row(entry)); });
    rows.textContent = '';
    rows.appendChild(fragment);
    showSummary(out.summary);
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

  document.getElementById('clear').addEventListener('click', function () {
    input.value = '';
    reset('');
    input.focus();
  });
})();
