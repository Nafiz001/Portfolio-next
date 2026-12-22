/* The page already holds everything. This only refreshes it with anything newer from /admin (Firestore). */
(function () {
  var R = window.PortfolioRender;
  var BASE = 'https://firestore.googleapis.com/v1/projects/portfolio-d090a/databases/(default)/documents/';
  function unwrap(v) {
    if (!v) return undefined;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(unwrap);
    if ('mapValue' in v) return fields(v.mapValue.fields);
    return v.stringValue || v.integerValue || v.doubleValue || v.booleanValue;
  }
  function fields(f) {
    var o = {};
    Object.keys(f || {}).forEach(function (k) { o[k] = unwrap(f[k]); });
    return o;
  }
  // null means "could not load": the section is then left exactly as it shipped.
  function json(url) { return fetch(url).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function collection(name) {
    return json(BASE + name).then(function (j) {
      return j && (j.documents || []).map(function (d) { return Object.assign(fields(d.fields), { id: d.name.split('/').pop() }); });
    });
  }
  var shipped = {};
  ['projects', 'more-projects', 'awards', 'experience-list'].forEach(function (id) { shipped[id] = plain(document.getElementById(id).innerHTML); });
  function plain(html) { var t = document.createElement('div'); t.innerHTML = html; return t.innerHTML.replace(/<!--.*?-->/g, ''); }
  function set(id, html) {
    if (!html || plain(html) === shipped[id]) return;
    document.getElementById(id).innerHTML = html;
    document.dispatchEvent(new Event('portfolio:refresh'));
  }
  Promise.all([json('/site/data/featured-projects.json'), collection('projects'), collection('achievements'),
    collection('experience'), collection('education'), json('/site/data/experience.json')]).then(function (d) {
    if (d[0] && d[1]) { var p = R.mergeProjects(d[0], d[1]); set('projects', R.cards(p)); set('more-projects', R.rows(p)); }
    if (d[2] && d[2].length) set('awards', R.awards(d[2]));
    if (d[3] && d[4] && d[5]) set('experience-list', R.experience(R.mergeJobs(d[5], d[3]), d[4]));
  });
})();
