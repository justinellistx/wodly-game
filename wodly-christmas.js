/* WODLY Christmas season.
   Decorations + themed homepage: the Monday after Thanksgiving through Christmas Day (US Central time).
   The whole season also makes the Christmas board + Christmas WOD deck the default for new games.
   Dates are worked out every year, so nothing needs redeploying. Force for testing: ?christmas=1 (=0 hides).
   Purely visual: the overlay never takes clicks; snow stays still for people who prefer reduced motion. */
(function () {
  var force = null;
  try { var q = new URLSearchParams(location.search).get('christmas'); if (q === '1') force = true; if (q === '0') force = false; } catch (e) {}
  function today() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = +x.value; }); return o;
    } catch (e) { var n = new Date(); return { year: n.getFullYear(), month: n.getMonth() + 1, day: n.getDate() }; }
  }
  var T = today(), dow1 = new Date(Date.UTC(T.year, 10, 1)).getUTCDay();
  var thanks = 1 + ((4 - dow1 + 7) % 7) + 21;                            // 4th Thursday of November
  // Season starts the Monday after Thanksgiving (the day after the Thanksgiving theme ends) and runs through Dec 25.
  var season = (T.month === 11 && T.day >= thanks + 4) || (T.month === 12 && T.day <= 25);
  // Christmas WOD countdown: to Christmas Day (midnight Central, UTC-6 in December). Shows "today" on the 25th.
  var EVENT = { name: 'Christmas WOD',
                start: T.year + '-12-25T00:00:00-06:00',
                end: T.year + '-12-26T00:00:00-06:00' };
  if (force !== null) season = force;
  if (!season) return;
  window.WODLY_SEASON = { on: true, name: 'christmas', board: 'christmas', preset: 'jinglewod' };

  var css = ''
    + '.xm-fx{position:fixed;inset:0;pointer-events:none;z-index:9000;overflow:hidden;}'
    + '.xm-flake{position:absolute;top:-30px;border-radius:50%;background:#fff;animation:xmFall linear infinite;}'
    + '.xm-flake.big{background:none;color:#fff;font:400 18px/1 system-ui,sans-serif;border-radius:0;}'
    + '@keyframes xmFall{0%{transform:translate(0,0)}50%{transform:translate(18px,56vh)}100%{transform:translate(-6px,112vh)}}'
    + '.xm-glow{position:absolute;left:0;right:0;bottom:0;height:12vh;background:linear-gradient(to top,rgba(220,235,255,.10),transparent);}'
    + '@media (prefers-reduced-motion:reduce){.xm-flake{animation:none!important;display:none}}';

  function mount() {
    if (document.querySelector('.xm-fx')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var fx = document.createElement('div'); fx.className = 'xm-fx'; fx.setAttribute('aria-hidden', 'true');
    var h = '<div class="xm-glow"></div>';
    for (var i = 0; i < 26; i++) {
      var left = (Math.random() * 100).toFixed(1), dur = (9 + Math.random() * 9).toFixed(1), delay = (-Math.random() * 18).toFixed(1);
      if (i % 5 === 0) {
        h += '<div class="xm-flake big" style="left:' + left + 'vw;animation-duration:' + dur + 's;animation-delay:' + delay + 's;opacity:.55">❄</div>';
      } else {
        var sz = (3 + Math.random() * 4).toFixed(1);
        h += '<div class="xm-flake" style="left:' + left + 'vw;width:' + sz + 'px;height:' + sz + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's;opacity:' + (0.35 + Math.random() * 0.4).toFixed(2) + '"></div>';
      }
    }
    fx.innerHTML = h; document.body.appendChild(fx);

    var path = location.pathname.replace(/\/+$/, '');
    if (path === '' || path === '/index' || path === '/index.html') homepage();
  }

  // Themed homepage: deep red/green backdrop, a "Merry Christmas" pill under the tagline,
  // a Christmas WOD countdown, and a promo card for the board + deck right above the preview video.
  function homepage() {
    var hs = document.createElement('style');
    hs.textContent = ''
      + 'body.xm-home{background:radial-gradient(circle at 50% -8%,#3a0f12,#0d1410 60%,#070a08) !important;}'
      + 'html:has(body.xm-home){background:#070a08;}'
      + '.xm-bg{position:fixed;top:0;left:0;right:0;bottom:0;z-index:0;pointer-events:none;background:url(/assets/board-christmas.jpg) center top/cover no-repeat;opacity:.16;}'
      + '.xm-pill{display:inline-flex;align-items:center;gap:8px;margin:-6px auto 14px;padding:6px 14px;border-radius:999px;font:900 12px/1 system-ui,sans-serif;letter-spacing:2px;color:#ffe3a3;background:rgba(120,18,24,.55);border:1px solid rgba(245,190,60,.45);}'
      + '.xm-card{display:flex;align-items:center;gap:14px;text-decoration:none;margin:0 0 16px;padding:12px 14px;border-radius:18px;background:linear-gradient(135deg,#0f3a22,#145a32 55%,#0a2414);border:1.5px solid rgba(245,190,60,.65);animation:xmCardGlow 3s ease-in-out infinite;text-align:left;}'
      + '@keyframes xmCardGlow{0%,100%{box-shadow:0 0 18px rgba(220,40,40,.2)}50%{box-shadow:0 0 34px rgba(220,40,40,.5)}}'
      + '.xm-card img{width:74px;height:74px;border-radius:12px;object-fit:cover;flex-shrink:0;border:1px solid rgba(255,255,255,.15);}'
      + '.xm-card .tx{flex:1;min-width:0;}'
      + '.xm-card .nw{display:inline-block;font:900 10px/1 system-ui,sans-serif;letter-spacing:1.5px;color:#fff;background:#c8202a;padding:3px 9px;border-radius:20px;}'
      + '.xm-card .h{color:#fff;font-weight:900;font-size:18px;margin:6px 0 2px;}'
      + '.xm-card .h b{color:#f5be3c;}'
      + '.xm-card .s{color:#cfe6d6;font-size:12.5px;line-height:1.4;}'
      + '.xm-card .go{flex-shrink:0;font-weight:900;font-size:14px;color:#7a1016;background:#fff;padding:10px 14px;border-radius:12px;white-space:nowrap;}'
      + '@media(max-width:420px){.xm-card .go{display:none}.xm-card .h{font-size:16px}}'
      + '.xm-cd{margin:0 0 14px;padding:16px 16px 14px;border-radius:18px;text-align:center;background:linear-gradient(160deg,#6a1218,#2a080b);border:1.5px solid rgba(245,190,60,.7);box-shadow:0 0 30px rgba(220,40,40,.28);}'
      + '.xm-cd .ey{font:900 11px/1 system-ui,sans-serif;letter-spacing:2.5px;color:#f5be3c;}'
      + '.xm-cd .nm{font:900 34px/1.05 system-ui,sans-serif;letter-spacing:1px;color:#fff;margin:6px 0 2px;text-transform:uppercase;}'
      + '.xm-cd .wh{font:700 13px/1.4 system-ui,sans-serif;color:#f1d3d3;}'
      + '.xm-cd .clock{display:flex;justify-content:center;gap:8px;margin:12px 0 10px;}'
      + '.xm-cd .u{min-width:62px;padding:8px 6px 6px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(245,190,60,.35);}'
      + '.xm-cd .u b{display:block;font:900 30px/1 system-ui,sans-serif;color:#fff;font-variant-numeric:tabular-nums;}'
      + '.xm-cd .u span{display:block;font:800 9px/1 system-ui,sans-serif;letter-spacing:1.5px;color:#f1d3d3;margin-top:5px;}'
      + '.xm-cd .today{font:900 22px/1.2 system-ui,sans-serif;color:#f5be3c;margin:10px 0 8px;}'
      + '.xm-cd .tip{font:600 12.5px/1.4 system-ui,sans-serif;color:#f1d3d3;}'
      + '.xm-cd .tip a{color:#f5be3c;font-weight:800;}'
      + '@media (prefers-reduced-motion:reduce){.xm-card{animation:none}}';
    document.head.appendChild(hs);
    document.body.classList.add('xm-home'); var bg = document.createElement('div'); bg.className = 'xm-bg'; bg.setAttribute('aria-hidden', 'true'); document.body.insertBefore(bg, document.body.firstChild);
    var tag = document.querySelector('.tagline');
    if (tag) { var p = document.createElement('div'); p.className = 'xm-pill'; p.textContent = '🎄 MERRY CHRISTMAS ❄️'; tag.parentNode.insertBefore(p, tag.nextSibling); }
    var vid = document.querySelector('.hero-vid');
    if (vid) {
      var c = document.createElement('a'); c.className = 'xm-card'; c.href = 'board?board=christmas&preset=jinglewod';
      c.innerHTML = '<img src="/assets/board-christmas.jpg" alt="">'
        + '<div class="tx"><span class="nw">NEW · HOLIDAY</span><div class="h">Christmas <b>board</b></div>'
        + '<div class="s">Christmas WOD deck: Reindeer High Knees, Gingerbread Push-ups, Snowman Squats. Earn the cookies.</div></div>'
        + '<span class="go">Play it →</span>';
      vid.parentNode.insertBefore(c, vid);
      countdown(c);
    }
  }
  // Christmas WOD countdown card, placed above the Christmas board card. Hidden once Christmas Day ends.
  function countdown(before) {
    var start = Date.parse(EVENT.start), end = Date.parse(EVENT.end);
    if (!(start > 0) || Date.now() >= end) return;
    var el = document.createElement('div'); el.className = 'xm-cd'; el.setAttribute('role', 'timer');
    el.innerHTML = '<div class="ey">🎄 CHRISTMAS COUNTDOWN</div><div class="nm">' + EVENT.name + '</div>'
      + '<div class="wh">The Christmas fitness game. Play it with family and friends, no equipment needed.</div><div class="slot"></div>'
      + '<div class="tip"><a href="board?board=christmas&preset=jinglewod">Play the Christmas WOD →</a> <span class="tw">Warm up now, earn the cookies on Christmas.</span></div>';
    before.parentNode.insertBefore(el, before);
    var slot = el.querySelector('.slot'), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    function tick() {
      var now = Date.now();
      if (now >= end) { el.remove(); clearInterval(iv); return; }
      if (now >= start) { slot.innerHTML = '<div class="today">It\'s Christmas WOD day! Merry Christmas.</div>'; var tw = el.querySelector('.tw'); if (tw) tw.textContent = 'Gather the family and earn the cookies.'; return; }
      var t = Math.floor((start - now) / 1000), d = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), sc = t % 60;
      slot.innerHTML = '<div class="clock">'
        + '<div class="u"><b>' + d + '</b><span>DAYS</span></div><div class="u"><b>' + pad(h) + '</b><span>HRS</span></div>'
        + '<div class="u"><b>' + pad(m) + '</b><span>MIN</span></div><div class="u"><b>' + pad(sc) + '</b><span>SEC</span></div></div>';
    }
    tick(); var iv = setInterval(tick, 1000);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
