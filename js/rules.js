/*
 * Code tables used by the validators. Sources and confidence tags for every
 * entry are in docs/CIN_LLPIN_RULES.md. Plain script, no build step.
 */
(function (root) {
  'use strict';

  var STATES = {
    AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh',
    AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh', CT: 'Chhattisgarh',
    DN: 'Dadra and Nagar Haveli', DD: 'Daman and Diu', DL: 'Delhi', GA: 'Goa',
    GJ: 'Gujarat', HR: 'Haryana', HP: 'Himachal Pradesh', JK: 'Jammu and Kashmir',
    JH: 'Jharkhand', KA: 'Karnataka', KL: 'Kerala', LD: 'Lakshadweep',
    MP: 'Madhya Pradesh', MH: 'Maharashtra', MN: 'Manipur', ML: 'Meghalaya',
    MZ: 'Mizoram', NL: 'Nagaland', OR: 'Odisha', PY: 'Puducherry', PB: 'Punjab',
    RJ: 'Rajasthan', SK: 'Sikkim', TN: 'Tamil Nadu', TG: 'Telangana', TR: 'Tripura',
    UP: 'Uttar Pradesh', UR: 'Uttarakhand', WB: 'West Bengal'
  };

  // Codes that name a Registrar of Companies (RoC) office inside a state.
  var ROC_CODES = {
    PN: { name: 'Maharashtra', office: 'RoC Pune' },
    TZ: { name: 'Tamil Nadu', office: 'RoC Coimbatore' },
    DC: { name: 'Delhi', office: 'RoC Delhi-II' },
    MR: { name: 'Maharashtra', office: 'RoC Mumbai-II' },
    ME: { name: 'Maharashtra', office: 'RoC Nagpur' },
    UW: { name: 'Uttar Pradesh', office: 'RoC Uttar Pradesh-II' },
    WR: { name: 'West Bengal', office: 'RoC Kolkata-II' }
  };

  // Accepted, but flagged because we could not confirm them.
  var UNCONFIRMED_STATES = {
    TS: { name: 'Telangana', why: 'One third-party list reports TS; no TS number was seen.' },
    OD: { name: 'Odisha', why: 'One third-party list reports OD; no OD number was seen.' },
    UT: { name: 'Uttarakhand', why: 'One third-party list reports UT; no UT number was seen.' },
    LH: { name: 'Ladakh', why: 'Only one third-party list reports LH.' },
    LA: { name: 'Ladakh', why: 'No source was found showing LA in a CIN.' }
  };

  var OWNERSHIP = {
    PLC: 'Public limited company',
    PTC: 'Private limited company',
    OPC: 'One person company',
    GOI: 'Union government company',
    SGC: 'State government company',
    NPL: 'Not-for-profit company (Section 8)',
    FLC: 'Public limited foreign company incorporated in India',
    FTC: 'Private limited foreign company incorporated in India',
    ULL: 'Public company with unlimited liability',
    ULT: 'Private company with unlimited liability',
    GAP: 'Public guarantee and association company',
    GAT: 'Private guarantee and association company'
  };

  // Private-company types that are flagged when the number is marked listed (L).
  var PRIVATE_TYPES = ['PTC', 'OPC', 'ULT', 'GAT'];

  var api = {
    PRIVATE_TYPES: PRIVATE_TYPES,
    STATES: STATES,
    ROC_CODES: ROC_CODES,
    UNCONFIRMED_STATES: UNCONFIRMED_STATES,
    OWNERSHIP: OWNERSHIP,
    MIN_YEAR: 1850,
    FORMAT_ONLY_NOTICE: 'Format check only. It does not confirm that this company exists or is active with MCA.',
    LLPIN_FORMAT_ONLY_NOTICE: 'Format check only. It does not confirm that this LLP exists or is active with MCA.',
    NOT_ENCODED: 'Not encoded in LLPIN'
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.CinRules = api;
  }
})(this);
