/* Turns project and experience data into HTML. Used by the page and by scripts/prerender-site.mjs,
   so the HTML that ships and the HTML the browser refreshes are the same. */
(function (root, make) {
  var api = make();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PortfolioRender = api;
})(this, function () {
  var LARGE = 7; // projects shown with a screenshot; the rest go in the list

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isUrl(u) { return typeof u === 'string' && /^https?:\/\//.test(u); }
  function link(url, text, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(label) + '">' + text + '</a>';
  }

  // Projects in the repo come first; a Firestore entry with the same title overrides one.
  function mergeProjects(featured, remote) {
    var at = {}, list = [];
    featured.concat(remote).forEach(function (p, i) {
      if (!p || !p.title) return;
      var key = p.title.trim().toLowerCase();
      if (key in at) list[at[key]] = Object.assign({}, list[at[key]], p, { _i: list[at[key]]._i });
      else { at[key] = list.length; list.push(Object.assign({ _i: i }, p)); }
    });
    function rank(p) { return p.order != null && p.order !== '' && !isNaN(Number(p.order)) ? Number(p.order) : 1000 + p._i; }
    return list.sort(function (a, b) { return rank(a) - rank(b); });
  }

  // Jobs in the repo win, so an old admin entry can't put a past job back at "Present".
  function mergeJobs(local, remote) {
    var by = {};
    remote.concat(local).forEach(function (j) {
      if (j && j.title) by[j.id || j.title] = Object.assign({}, by[j.id || j.title], j);
    });
    return Object.keys(by).map(function (k) { return by[k]; });
  }

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="/site/v2/icons.svg#' + name + '"/></svg>'; }
  var TOOLS = { 'Go': 'go', 'PostgreSQL': 'postgresql', 'PostgreSQL protocol': 'postgresql', 'Next.js': 'nextdotjs', 'React Three Fiber': 'threedotjs', 'Three.js': 'threedotjs',
    'Java 21': 'openjdk', 'Spring Boot': 'springboot', 'React': 'react', 'Node.js': 'nodedotjs', 'Redis': 'redis', 'Nginx': 'nginx', 'TypeScript': 'typescript', 'Django': 'django', 'WebGL': 'webgl' };
  function tools(tags) {
    return '<ul class="tools">' + (tags || []).filter(function (t) { return TOOLS[t]; }).map(function (t) {
      return '<li title="' + esc(t) + '">' + icon(TOOLS[t]) + '<span class="sr">' + esc(t) + '</span></li>';
    }).join('') + '</ul>';
  }
  function links(p) {
    var out = [];
    if (isUrl(p.liveUrl)) out.push(link(p.liveUrl, 'Open live' + icon('open'), 'Open ' + p.title + ' live'));
    if (isUrl(p.githubClient)) out.push(link(p.githubClient, icon('github') + (isUrl(p.githubServer) ? 'Client' : 'Code'), 'Code of ' + p.title));
    if (isUrl(p.githubServer)) out.push(link(p.githubServer, icon('github') + 'Server', 'Server code of ' + p.title));
    return '<p class="links">' + out.join('') + '</p>';
  }

  // White or ink text, whichever reads better on the project's colour.
  function dark(hex) {
    var m = /^#(..)(..)(..)$/.exec(hex || '');
    if (!m) return false;
    var c = m.slice(1).map(function (h) { var v = parseInt(h, 16) / 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] < .18;
  }

  function card(p, i) {
    var href = isUrl(p.liveUrl) ? p.liveUrl : p.githubClient, color = p.color || '#dfe5e6';
    return '<article class="project' + (dark(color) ? ' on-dark' : '') + '" style="--c:' + esc(color) + ';--i:' + i + '"><div class="sheet">' +
      '<div class="caption"><h3 class="rise">' + esc(p.title) + '</h3>' +
      '<p class="kind">' + esc(p.subtitle) + '</p>' +
      '<p class="what">' + esc(p.short || p.description) + '</p>' +
      (p.event ? '<p class="event">' + esc(p.event) + '</p>' : '') +
      tools(p.tags) + links(p) + '</div>' +
      '<div class="shot"><a class="screen" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">' +
      '<img src="' + esc(p.image) + '" width="1280" height="720" alt=""' + (i ? ' loading="lazy"' : '') + ' decoding="async">' +
      (p.clip ? '<video data-src="' + esc(p.clip) + '" width="1280" height="720" muted loop playsinline preload="none"></video>' : '') + '</a>' +
      (p.clip ? '<button class="pause" type="button" hidden aria-label="Pause the ' + esc(p.title) + ' clip"></button>' : '') +
      '</div></div></article>';
  }

  function tile(p) {
    var href = isUrl(p.liveUrl) ? p.liveUrl : p.githubClient;
    return '<li><a class="tile" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer"><span class="thumb"><img src="' + esc(String(p.image).replace(/^\/images\/projects\/([\w-]+)\.(?:jpg|png)$/, '/site/v2/thumbs/$1.webp')) +
      '" width="640" height="360" alt="" loading="lazy" decoding="async"></span><h3>' + esc(p.title) + '</h3><p class="kind">' + esc(p.subtitle) + '</p></a>' +
      (isUrl(p.githubClient) ? link(p.githubClient, icon('github'), 'Code of ' + p.title) : '') + '</li>';
  }

  function year(x) {
    var d = String(x.date || x.year || '');
    if (/present|current|now/i.test(d)) return 9999;
    var y = d.match(/\d{4}/g);
    return y ? Math.max.apply(null, y.map(Number)) : 0;
  }
  function dates(d) { return esc(d).replace(/\s*[—–]\s*/g, ' to ').replace(/(\d{4}) - /g, '$1 to '); }

  // A small 3D object: 24 turns of it in one picture, 6 across and 4 down. motion.js turns it as you scroll.
  function object(name) {
    return /^\w+$/.test(name || '') ? '<span class="obj" aria-hidden="true"><img src="/site/v2/obj/' + name + '.webp" width="2520" height="1680" alt="" loading="lazy" decoding="async"></span>' : '<span></span>';
  }
  function step(obj, title, where, what, when) {
    return '<li>' + object(obj) + '<div><h3>' + esc(title) + '</h3><p class="kind">' + where + '</p>' + (what ? '<p class="what">' + esc(what) + '</p>' : '') +
      '</div><p class="date">' + dates(when) + '</p></li>';
  }
  function experience(jobs, schools) {
    var newest = function (a, b) { return year(b) - year(a); };
    return jobs.slice().sort(newest).map(function (j) {
      return step(j.object, j.title, isUrl(j.url) ? link(j.url, esc(j.company), j.company) : esc(j.company), j.short || j.description, j.date);
    }).concat(schools.slice().sort(newest).map(function (e) {
      return step('cap', e.degree, esc(e.institution), '', e.date || e.year);
    })).join('');
  }

  function awards(list) {
    return list.slice().sort(newestAward).map(function (a) {
      return '<li><p class="award">' + esc(a.title) + '</p><p class="kind">' + esc(a.event) + ', ' + esc(a.year) + '</p></li>';
    }).join('');
  }
  function newestAward(a, b) { return String(b.year || '').localeCompare(String(a.year || '')); }

  return {
    mergeProjects: mergeProjects, mergeJobs: mergeJobs, experience: experience, awards: awards,
    cards: function (ps) { return ps.slice(0, LARGE).map(card).join(''); },
    rows: function (ps) { return ps.slice(LARGE).map(tile).join(''); }
  };
});
