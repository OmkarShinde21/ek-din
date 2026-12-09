/* Ek Din — career registry.
   Each file in data/careers/ calls EkDin.add({...}). The schema is documented in docs/SCHEMA.md
   and checked by tools/validate.mjs. */
(function () {
  'use strict';
  var careers = [];
  var byId = {};
  window.EkDin = {
    version: '1.0.0',
    checkedOn: '2026-12-09',
    careers: careers,
    widgets: {},
    add: function (c) {
      if (byId[c.id]) return;
      careers.push(c);
      byId[c.id] = c;
    },
    get: function (id) {
      return byId[id] || null;
    }
  };
})();
