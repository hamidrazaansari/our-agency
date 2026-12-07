/* Night sky engine: one WebGL2 particle field that re-forms into a new shape at every
   section ("stop"). No libraries. Shared state lives on window.NightSky:
   the page script writes progress / stop / vel / fade, the engine reads them each frame. */

/* Builds every particle position for all shapes. Must stay self-contained: it is
   stringified and run inside a Web Worker. */
function genShapes(N, SIDE, SKY, SHAPES) {
  "use strict";
  var _s = 1234567;
  function R() { _s = (_s + 0x6D2B79F5) >>> 0; var t = _s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function G() { var u = R() || 1e-9, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185 * v); }
  var TAU = Math.PI * 2;

  function h3(x, y, z) { var h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function vn(x, y, z) {
    var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
    function L(a, b, t) { return a + (b - a) * t; }
    return L(L(L(h3(xi, yi, zi), h3(xi + 1, yi, zi), xf), L(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), xf), yf),
      L(L(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), xf), L(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), xf), yf), zf);
  }
  function fbm(x, y, z) { var a = 0, amp = .5, f = 1; for (var i = 0; i < 4; i++) { a += amp * vn(x * f, y * f, z * f); f *= 2.03; amp *= .5; } return a; }

  var DATA = new Float32Array(SIDE * SIDE * SHAPES * 4);
  var sky = new Float32Array(SKY * 4);
  for (var i = 0; i < SKY; i++) { sky[i * 4] = R() * 2 - 1; sky[i * 4 + 1] = R() * 2.3 - 1.15; sky[i * 4 + 2] = -2.6 + R() * 3.1; sky[i * 4 + 3] = R(); }

  function build(si, fill) {
    var n = N - SKY, a = new Float32Array(n * 4), k = 0, M = null;
    function put(x, y, z, hot, u) {
      if (k >= n) return; if (M) { var p = M(x, y, z); x = p[0]; y = p[1]; z = p[2]; }
      a[k * 4] = x; a[k * 4 + 1] = y; a[k * 4 + 2] = z; a[k * 4 + 3] = (u === undefined ? R() : u) + (hot ? 2 : 0); k++;
    }
    function setM(m) { M = m; }
    function q(f) { return Math.round(n * f); }
    fill(put, q, setM, n);
    M = null;
    while (k < n) { var j = (R() * Math.max(k, 1)) | 0; put(a[j * 4] + G() * .02, a[j * 4 + 1] + G() * .02, a[j * 4 + 2] + G() * .02, a[j * 4 + 3] >= 2, R()); }
    for (var i = n - 1; i > 0; i--) { var r = (R() * (i + 1)) | 0; for (var c = 0; c < 4; c++) { var t = a[i * 4 + c]; a[i * 4 + c] = a[r * 4 + c]; a[r * 4 + c] = t; } }
    var off = si * SIDE * SIDE * 4;
    DATA.set(sky, off);
    DATA.set(a, off + SKY * 4);
  }

  function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return function (x, y, z) { return [x, y * c - z * s, y * s + z * c]; }; }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return function (x, y, z) { return [x * c + z * s, y, -x * s + z * c]; }; }
  function rotZ(a) { var c = Math.cos(a), s = Math.sin(a); return function (x, y, z) { return [x * c - y * s, x * s + y * c, z]; }; }
  function chain() { var fs = arguments; return function (x, y, z) { var p = [x, y, z]; for (var i = 0; i < fs.length; i++) p = fs[i](p[0], p[1], p[2]); return p; }; }

  /* 0 STAR - the logo sparkle */
  var BZ = [[[12, 1], [12.7, 6.6], [15.4, 9.6], [23, 12]], [[23, 12], [15.4, 14.4], [12.7, 17.4], [12, 23]], [[12, 23], [11.3, 17.4], [8.6, 14.4], [1, 12]], [[1, 12], [8.6, 9.6], [11.3, 6.6], [12, 1]]];
  function bz(c, t) { var m = 1 - t; var x = m * m * m * c[0][0] + 3 * m * m * t * c[1][0] + 3 * m * t * t * c[2][0] + t * t * t * c[3][0]; var y = m * m * m * c[0][1] + 3 * m * m * t * c[1][1] + 3 * m * t * t * c[2][1] + t * t * t * c[3][1]; return [(x - 12) / 11, -(y - 12) / 11]; }
  var POLY = []; BZ.forEach(function (c) { for (var i = 0; i < 60; i++) POLY.push(bz(c, i / 60)); });
  function inPoly(x, y) {
    var ins = false; for (var i = 0, j = POLY.length - 1; i < POLY.length; j = i++) {
      var xi = POLY[i][0], yi = POLY[i][1], xj = POLY[j][0], yj = POLY[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) ins = !ins;
    } return ins;
  }
  build(0, function (put, q) {
    var i, x, y, r, c;
    for (i = 0; i < q(.50);) { x = R() * 2 - 1; y = R() * 2 - 1; if (!inPoly(x, y)) continue; r = Math.sqrt(x * x + y * y); if (R() > 1 - .55 * r) continue; var th = .34 * Math.pow(1 - Math.min(r, 1), 2.2); put(x, y, (R() * 2 - 1) * th, r < .2 && R() < .5); i++; }
    for (i = 0; i < q(.22); i++) { c = BZ[(R() * 4) | 0]; var p = bz(c, R()); put(p[0] + G() * .006, p[1] + G() * .006, G() * .01, R() < .12); }
    for (i = 0; i < q(.07); i++) { r = Math.abs(G()) * .07; var a = R() * TAU, b = Math.acos(2 * R() - 1); put(r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b), true); }
    var ring = chain(rotX(1.22), rotZ(.38));
    for (i = 0; i < q(.15); i++) { var t = R() * TAU, rr = 1.32 + G() * .012 + (R() < .25 ? .08 : 0); var p2 = ring(Math.cos(t) * rr, 0, Math.sin(t) * rr); put(p2[0], p2[1], p2[2], R() < .18); }
    for (i = 0; i < q(.06); i++) { t = R() * TAU; rr = 1.55 + R() * .5; var lift = G() * .35; p2 = ring(Math.cos(t) * rr, lift * .3, Math.sin(t) * rr); put(p2[0], p2[1], p2[2], false); }
  });

  /* 1 BROWSER - a website assembling itself */
  build(1, function (put, q, setM) {
    setM(chain(rotY(-.16), rotX(.06)));
    function zj() { return G() * .003; }
    function rectO(cx, cy, w, h, cnt, hot) {
      for (var i = 0; i < cnt; i++) {
        var per = 2 * (w + h), d = R() * per, x, y;
        if (d < w) { x = cx - w / 2 + d; y = cy + h / 2; } else if (d < w + h) { x = cx + w / 2; y = cy + h / 2 - (d - w); } else if (d < 2 * w + h) { x = cx + w / 2 - (d - w - h); y = cy - h / 2; } else { x = cx - w / 2; y = cy - h / 2 + (d - 2 * w - h); }
        put(x + G() * .0025, y + G() * .0025, zj(), hot);
      }
    }
    function rectF(cx, cy, w, h, cnt, hot) { for (var i = 0; i < cnt; i++) { put(cx + (R() - .5) * w, cy + (R() - .5) * h, zj(), hot); } }
    function scan(cx, cy, w, h, cnt, lines, hot) { for (var i = 0; i < cnt; i++) { var l = (R() * lines) | 0; put(cx + (R() - .5) * w, cy - h / 2 + (l + .5) * h / lines + G() * .002, zj(), hot); } }
    function disc(cx, cy, r, cnt, hot) { for (var i = 0; i < cnt; i++) { var a = R() * TAU, rr = r * Math.sqrt(R()); put(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, zj(), hot); } }
    function line(x0, y0, x1, y1, cnt, hot) { for (var i = 0; i < cnt; i++) { var t = R(); put(x0 + (x1 - x0) * t + G() * .002, y0 + (y1 - y0) * t + G() * .002, zj(), hot); } }
    rectO(0, 0, 1.8, 1.2, q(.2));
    line(-.9, .47, .9, .47, q(.04));
    disc(-.83, .535, .02, q(.008), true); disc(-.77, .535, .02, q(.008)); disc(-.71, .535, .02, q(.008));
    rectO(.06, .535, .82, .05, q(.03));
    scan(-.46, .28, .76, .075, q(.07), 4); scan(-.53, .17, .62, .075, q(.055), 4);
    line(-.84, .06, -.18, .06, q(.02)); line(-.84, .02, -.32, .02, q(.016));
    rectF(-.71, -.09, .24, .075, q(.05), true); rectO(-.43, -.09, .24, .075, q(.025));
    rectO(.43, .17, .74, .5, q(.06)); scan(.43, .17, .72, .48, q(.08), 14);
    line(.13, -.05, .33, .17, q(.01)); line(.33, .17, .46, .02, q(.01)); line(.46, .02, .58, .12, q(.008)); line(.58, .12, .75, -.05, q(.01));
    disc(.64, .3, .045, q(.016), true);
    [-.58, 0, .58].forEach(function (cx, ix) { rectO(cx, -.37, .5, .3, q(.04), ix === 1); scan(cx - .08, -.31, .26, .035, q(.012), 2); line(cx - .21, -.4, cx + .15, -.4, q(.008)); line(cx - .21, -.44, cx + .05, -.44, q(.006)); });
    rectF(0, 0, 1.8, 1.2, q(.025));
    for (var i = 0; i < q(.04); i++) { var t = R() * TAU, rr = .95 + Math.abs(G()) * .3; put(Math.cos(t) * rr * 1.1, Math.sin(t) * rr * .75, G() * .15, false); }
  });

  /* 2 GLOBE - be found */
  build(2, function (put, q) {
    var i, x, y, z, l, R0 = .78;
    for (i = 0; i < q(.62);) { x = G(); y = G(); z = G(); l = Math.sqrt(x * x + y * y + z * z); x /= l; y /= l; z /= l; var nn = fbm(x * 1.7 + 3.1, y * 1.7 + 1.3, z * 1.7 + 7.7); if (nn < .53 && R() > .1) continue; put(x * R0, y * R0, z * R0, false); i++; }
    for (i = 0; i < q(.07); i++) {
      var lat = (((R() * 7) | 0) - 3) * .42 + G() * .004, lon = R() * TAU; if (R() < .5) { x = Math.cos(lat) * Math.cos(lon); y = Math.sin(lat); z = Math.cos(lat) * Math.sin(lon); }
      else { var mer = ((R() * 8) | 0) * TAU / 8, la = (R() - .5) * Math.PI; x = Math.cos(la) * Math.cos(mer); y = Math.sin(la); z = Math.cos(la) * Math.sin(mer); }
      put(x * R0 * 1.004, y * R0 * 1.004, z * R0 * 1.004, false);
    }
    for (i = 0; i < q(.09); i++) { x = G(); y = G(); z = G(); l = Math.sqrt(x * x + y * y + z * z); var rr = R0 * (1.02 + Math.pow(R(), 2.2) * .22); put(x / l * rr, y / l * rr, z / l * rr, false); }
    var bx = .22, by = .62, bzz = .76; l = Math.sqrt(bx * bx + by * by + bzz * bzz); bx /= l; by /= l; bzz /= l;
    for (i = 0; i < q(.06); i++) { var s = Math.pow(R(), 1.6) * .1; var rr2 = R0 + s; put(bx * rr2 + G() * .008, by * rr2 + G() * .008, bzz * rr2 + G() * .008, true, .2 + s); }
    var tx = -bzz, tz = bx; var tl = Math.sqrt(tx * tx + tz * tz); tx /= tl; tz /= tl; var ux = by * tz, uy = bzz * tx - bx * tz, uz = -by * tx;
    for (i = 0; i < q(.035); i++) { var a = R() * TAU, rad = (R() < .5 ? .08 : .15) + G() * .004; put((bx * R0) + (tx * Math.cos(a) + ux * Math.sin(a)) * rad, (by * R0) + (uy * Math.sin(a)) * rad, (bzz * R0) + (tz * Math.cos(a) + uz * Math.sin(a)) * rad, true); }
    var orb = chain(rotX(.32), rotZ(-.28));
    for (i = 0; i < q(.06); i++) { a = R() * TAU; var p = orb(Math.cos(a) * 1.12, G() * .006, Math.sin(a) * 1.12); put(p[0], p[1], p[2], R() < .1); }
  });

  /* 3 GALAXY - be chosen */
  build(3, function (put, q) {
    var i, ARMS = 3;
    for (i = 0; i < q(.68); i++) {
      var arm = (R() * ARMS) | 0, t = Math.pow(R(), .8), r = .06 + t * 1.1; var th = arm * TAU / ARMS + Math.log(r / .06) * 1.6 + G() * (.1 + .1 * (1 - t));
      var sp = G() * .025 * (1 + t); put(Math.cos(th) * r + sp, G() * .05 * (1 - t * .7), Math.sin(th) * r + sp, R() < .07);
    }
    for (i = 0; i < q(.16); i++) { var rr = Math.abs(G()) * .12, a = R() * TAU, b = Math.acos(2 * R() - 1); put(rr * Math.sin(b) * Math.cos(a), rr * Math.cos(b) * .6, rr * Math.sin(b) * Math.sin(a), true); }
    for (i = 0; i < q(.06); i++) { a = R() * TAU; rr = Math.sqrt(R()) * 1.2; put(Math.cos(a) * rr, G() * .04, Math.sin(a) * rr, false); }
    for (i = 0; i < q(.04); i++) { a = R() * TAU; rr = 1.3 + R() * .2; put(Math.cos(a) * rr, G() * .02, Math.sin(a) * rr, R() < .3); }
  });

  /* 4 BARS - growth chart, rising arrow */
  build(4, function (put, q) {
    var i; function zj() { return G() * .004; }
    function rectO(cx, cy, w, h, cnt, hot) {
      for (var i = 0; i < cnt; i++) {
        var per = 2 * (w + h), d = R() * per, x, y;
        if (d < w) { x = cx - w / 2 + d; y = cy + h / 2; } else if (d < w + h) { x = cx + w / 2; y = cy + h / 2 - (d - w); } else if (d < 2 * w + h) { x = cx + w / 2 - (d - w - h); y = cy - h / 2; } else { x = cx - w / 2; y = cy - h / 2 + (d - 2 * w - h); }
        put(x + G() * .003, y + G() * .003, zj(), hot);
      }
    }
    function scan(cx, cy, w, h, cnt, lines, hot) { for (var i = 0; i < cnt; i++) { var l = (R() * lines) | 0; put(cx + (R() - .5) * w, cy - h / 2 + (l + .5) * h / lines + G() * .002, zj(), hot); } }
    function line(x0, y0, x1, y1, cnt, hot) { for (var i = 0; i < cnt; i++) { var t = R(); put(x0 + (x1 - x0) * t + G() * .003, y0 + (y1 - y0) * t + G() * .003, zj(), hot); } }
    var B = -.72, H = [.34, .56, .78, 1.04, 1.38], X = [-.9, -.45, 0, .45, .9], W = .27;
    line(-1.15, B, 1.15, B, q(.05));
    for (var b = 0; b < 5; b++) { var cy = B + H[b] / 2; rectO(X[b], cy, W, H[b], q(.07 + b * .012), b === 4); scan(X[b], cy, W * .84, H[b] * .96, q(.035 + b * .006), Math.round(H[b] * 16), b === 4); }
    var A = [[-1.1, -.42], [-.45, -.02], [0, -.12], [.45, .3], [.98, .86]];
    for (var s = 0; s < 4; s++) line(A[s][0], A[s][1], A[s + 1][0], A[s + 1][1], q(.04), true);
    var tx = A[4][0], ty = A[4][1], dx = A[4][0] - A[3][0], dy = A[4][1] - A[3][1], l = Math.sqrt(dx * dx + dy * dy); dx /= l; dy /= l;
    line(tx, ty, tx - dx * .2 - dy * .12, ty - dy * .2 + dx * .12, q(.018), true); line(tx, ty, tx - dx * .2 + dy * .12, ty - dy * .2 - dx * .12, q(.018), true);
    for (s = 0; s < 5; s++) { for (i = 0; i < q(.012); i++) { var an = R() * 6.2832, rr = .035 + G() * .004; put(A[s][0] + Math.cos(an) * rr, A[s][1] + Math.sin(an) * rr, zj(), true); } }
    for (i = 0; i < q(.04); i++) { put((R() * 2 - 1) * 1.4, B + R() * 1.9, G() * .2, false); }
  });

  /* 5 ROUTE - one line through four stops */
  var CP = [[-2, -.3, 0], [-1.2, .28, .25], [-.4, -.22, -.2], [.4, .3, .2], [1.2, -.18, -.2], [2, .32, 0]];
  function cr(p0, p1, p2, p3, t) { var t2 = t * t, t3 = t2 * t; return [0, 1, 2].map(function (k) { return .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3); }); }
  function curve(u) { var seg = CP.length - 1, f = u * seg, i = Math.min(Math.floor(f), seg - 1), t = f - i; var p0 = CP[Math.max(i - 1, 0)], p1 = CP[i], p2 = CP[i + 1], p3 = CP[Math.min(i + 2, seg)]; return cr(p0, p1, p2, p3, t); }
  build(5, function (put, q) {
    var i, u, p;
    for (i = 0; i < q(.5); i++) { u = R(); p = curve(u); put(p[0] + G() * .013, p[1] + G() * .013, p[2] + G() * .013, false, u); }
    for (i = 0; i < q(.07); i++) { u = R(); if ((u * 60) % 1 > .45) continue; p = curve(u); put(p[0] + G() * .004, p[1] - .13 + G() * .004, p[2] - .1, false, u); }
    for (var s = 1; s <= 4; s++) {
      var c = CP[s], us = s / 5;
      for (i = 0; i < q(.045); i++) { var a = R() * TAU, b = Math.acos(2 * R() - 1), rr = (R() < .5 ? .075 : Math.abs(G()) * .035); put(c[0] + rr * Math.sin(b) * Math.cos(a), c[1] + rr * Math.cos(b), c[2] + rr * Math.sin(b) * Math.sin(a), true, us); }
      for (i = 0; i < q(.02); i++) { a = R() * TAU; if ((a * 6) % 1 > .6) continue; put(c[0] + Math.cos(a) * .15, c[1] + Math.sin(a) * .15, c[2], true, us); }
      for (var br = 0; br < 3; br++) {
        var ang = R() * TAU, len = .25 + R() * .3, ex = c[0] + Math.cos(ang) * len, ey = c[1] + Math.sin(ang) * len * .8, ez = c[2] + G() * .2;
        for (i = 0; i < q(.006); i++) { var t = R(); put(c[0] + (ex - c[0]) * t, c[1] + (ey - c[1]) * t, c[2] + (ez - c[2]) * t, false, us); }
        for (i = 0; i < q(.003); i++) { put(ex + G() * .012, ey + G() * .012, ez + G() * .012, false, us); }
      }
    }
    for (i = 0; i < q(.06); i++) { u = R(); p = curve(u); put(p[0] + G() * .12, p[1] + G() * .12, p[2] + G() * .12, false, u); }
  });

  /* 6 SUN - dawn over the horizon */
  build(6, function (put, q) {
    var i, a, r, x, y;
    for (i = 0; i < q(.36);) { a = R() * TAU; r = .52 * Math.sqrt(R()); x = Math.cos(a) * r; y = Math.sin(a) * r; if (y < -.01) continue; put(x, y, G() * .03, true); i++; }
    for (i = 0; i < q(.08);) { a = R() * Math.PI; r = .52 + G() * .006; put(Math.cos(a) * r, Math.sin(a) * r, 0, true); i++; }
    for (i = 0; i < q(.18); i++) { x = (R() * 2 - 1) * 2.9; put(x, G() * .006, G() * .03, Math.abs(x) < 1.1, R()); }
    for (i = 0; i < q(.12); i++) { var k = (R() * 19) | 0; a = .08 * Math.PI + k / 18 * .84 * Math.PI; r = .62 + Math.pow(R(), 1.4) * (.35 + (k % 3) * .18); put(Math.cos(a) * r, Math.sin(a) * r, 0, true); }
    for (i = 0; i < q(.16); i++) { var ln = (R() * 24) | 0; y = -.03 - ln * .02; var w = .52 * (1 - ln / 26) + .05; x = (R() * 2 - 1) * w * (.6 + .4 * R()); put(x, y + G() * .002, 0, R() < .75); }
    for (i = 0; i < q(.10); i++) { put((R() * 2 - 1) * 1.6, .1 + Math.pow(R(), .7) * 1.6, (R() - .5) * 1.2, R() < .4); }
  });

  /* 7 DUST - light coming through */
  build(7, function (put, q) {
    var B = [[2.3, 1.7, .13], [1.45, 1.85, .22], [.6, 1.9, .09]], dx = -.62, dy = -.78, px = .78, py = -.62, i;
    for (i = 0; i < q(.74); i++) { var b = B[(R() * 3) | 0], s = Math.pow(R(), .8) * 4.2, w = G() * b[2] * (.5 + s * .35); put(b[0] + dx * s + px * w, b[1] + dy * s + py * w, (R() - .5) * 1.6, R() < .12); }
    for (i = 0; i < q(.26); i++) { put((R() * 2 - 1) * 2.6, (R() * 2 - 1) * 1.3, (R() - .5) * 1.8, false); }
  });

  return DATA;
}

/* ---------- shaders ---------- */
var VS = "#version 300 es\nprecision highp float;precision highp int;\n" +
  "uniform highp sampler2D uPos;uniform int uSide;uniform int uA;uniform int uB;uniform float uT;uniform float uTime;" +
  "uniform vec3 uOffA;uniform vec3 uOffB;uniform float uScA;uniform float uScB;uniform vec2 uRotA;uniform vec2 uRotB;" +
  "uniform float uWaveA;uniform float uWaveB;uniform float uFlowA;uniform float uFlowB;uniform float uAspect;uniform float uPx;" +
  "uniform vec2 uMouse;uniform float uMouseOn;uniform vec3 uShock;uniform float uDawn;uniform float uDimA;uniform float uDimB;uniform vec2 uCam;" +
  "uniform int uSky;uniform float uIntro;uniform float uVel;uniform float uMotion;uniform float uFade;\n" +
  "out vec3 vCol;out float vA;\n" +
  "float hash(float n){return fract(sin(n)*43758.5453123);}\n" +
  "mat3 rY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}\n" +
  "mat3 rX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}\n" +
  "vec4 fetchP(int sh,int id){return texelFetch(uPos,ivec2(id%uSide,id/uSide+sh*uSide),0);}\n" +
  "vec3 swirl(vec3 p,float t){return vec3(sin(p.y*2.7+t)+sin(p.z*1.9-t*.7),sin(p.z*3.1+t*.8)+sin(p.x*2.3+t),sin(p.x*3.3-t*.9)+sin(p.y*2.1+t*1.1));}\n" +
  "vec3 place(vec3 p,vec3 off,float sc,vec2 rot,float wave){p.y+=wave*(sin(p.x*3.1+uTime*1.2)*.05+sin(p.z*4.1+uTime*1.5)*.035);p=rX(rot.y)*(rY(rot.x)*p);return p*sc+off;}\n" +
  "void main(){int id=gl_VertexID;float fid=float(id);float r1=hash(fid*1.137+.31),r2=hash(fid*7.31+2.7),r3=hash(fid*3.71+9.1);" +
  "vec4 a=fetchP(uA,id),b=fetchP(uB,id);bool sky=id<uSky;" +
  "float hA=step(2.,a.w),hB=step(2.,b.w);float uuA=a.w-2.*hA,uuB=b.w-2.*hB;vec3 pa,pb;" +
  "if(sky){vec3 s=a.xyz;float D=4.;s.xy*=vec2(uAspect*1.12,1.08)*(D-s.z)/D;pa=s;pb=s;}\n" +
  "else{pa=place(a.xyz,uOffA,uScA,uRotA,uWaveA);pb=place(b.xyz,uOffB,uScB,uRotB,uWaveB);}\n" +
  "float d0=r1*.42;float k=clamp((uT-d0)/.58,0.,1.);k=k*k*(3.-2.*k);" +
  "vec3 p=mix(pa,pb,k);float burst=sin(k*3.14159)*uMotion*.2;" +
  "if(!sky){p+=swirl(p*1.25+r2*6.,uTime*.55)*burst*.16*(.4+r2)+vec3(0.,0.,burst*(r3-.5)*.9);}\n" +
  "p+=swirl(p*.8+r3*3.,uTime*.22)*(.0022+min(abs(uVel),1.)*.003)*uMotion;" +
  "if(uIntro<1.){vec3 dir=normalize(vec3(r1-.5,r2-.5,r3-.5)+1e-3);vec3 far=dir*(3.+r2*4.)+vec3(0.,0.,1.2);float e=clamp(uIntro*1.35-r1*.35,0.,1.);e=1.-pow(1.-e,4.);p=mix(far,p,e);}\n" +
  "p=rX(uCam.y)*(rY(uCam.x)*p);" +
  "float D=4.;float dz=D-p.z;if(dz<.35){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}\n" +
  "float persp=D/dz;vec2 c=vec2(p.x/uAspect,p.y)*persp;" +
  "vec2 dm=c-uMouse;dm.x*=uAspect;float dist=length(dm);float rep=uMouseOn*smoothstep(.24,0.,dist)*(sky?.2:1.)*uMotion;" +
  "c+=(dm/(dist+1e-4))*rep*.016*vec2(1./uAspect,1.);" +
  "float sh=0.;if(uShock.z>=0.&&uShock.z<1.6){vec2 ds=c-uShock.xy;ds.x*=uAspect;float sd=length(ds);float rad=uShock.z*1.6;sh=exp(-pow((sd-rad)*7.,2.))*(1.-uShock.z/1.6);c+=(ds/(sd+1e-4))*sh*.06*vec2(1./uAspect,1.)*uMotion;}\n" +
  "gl_Position=vec4(c,0.,1.);" +
  "float hot=mix(hA,hB,k);float uu=mix(uuA,uuB,k);float flow=mix(uFlowA,uFlowB,k);" +
  "float tw=.8+.2*sin(uTime*(.8+r1*2.2)+uu*41.+r3*6.);" +
  "float pulse=pow(.5+.5*sin(uu*16.-uTime*2.1),7.);float br=mix(tw,.45+1.6*pulse,flow);" +
  "float size=(.5+pow(r2,3.)*1.6)*persp*(1.+hot*.35)*(1.+sh*1.5);" +
  "if(sky){size*=.75;br*=(.55+.45*r3)*(1.-uDawn*.82);}\n" +
  "gl_PointSize=uPx*size;" +
  /* light theme: ink-coloured particles (indigo, warming to plum at dawn) with coral hot spots */
  "vec3 cool=mix(vec3(.20,.19,.48),vec3(.38,.33,.74),r2*.65);vec3 warm=mix(vec3(.55,.20,.30),vec3(.78,.36,.28),r2);" +
  "vec3 base=mix(cool,warm,uDawn*.85);vec3 hc=mix(vec3(.96,.30,.14),vec3(1.,.48,.24),r1*.8);" +
  "vec3 col=mix(base,hc,hot);col=mix(col,vec3(1.,.36,.18),min(sh,1.));" +
  "float dim=sky?.55:mix(uDimA,uDimB,k)*uFade;" +
  "vA=clamp(br*(.8+hot*.3)*dim*(.75+.25*uIntro)*.8,0.,1.);vCol=col;}\n";
/* premultiplied alpha output, drawn with normal (over) blending so dark dots show on a light sky */
var FS = "#version 300 es\nprecision mediump float;in vec3 vCol;in float vA;out vec4 o;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;if(r>1.)discard;float a=pow(1.-r,1.7)*vA;o=vec4(vCol*a,a);}\n";
var BVS = "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\n";
var BFS = "#version 300 es\nprecision highp float;uniform vec2 uRes;uniform float uDawn;uniform float uGlow;uniform float uTime;uniform vec2 uM;uniform vec2 uSc;uniform vec3 uGc;uniform float uGi;out vec4 o;\n" +
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n" +
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fb(vec2 p){float a=0.,m=.5;for(int i=0;i<4;i++){a+=m*n(p);p=p*2.03+vec2(1.7,9.2);m*=.5;}return a;}\n" +
  "void main(){vec2 uv=gl_FragCoord.xy/uRes;float y=uv.y;float asp=uRes.x/uRes.y;" +
  /* light theme: pale lavender day sky that warms to peach at the contact stop */
  "vec3 night=mix(vec3(.985,.975,.995),vec3(.945,.935,.985),smoothstep(0.,1.,y));" +
  "vec3 dawn=mix(vec3(1.,.80,.68),vec3(1.,.90,.86),smoothstep(0.,.34,y));dawn=mix(dawn,vec3(.97,.95,.99),smoothstep(.3,.9,y));" +
  "dawn=mix(mix(vec3(1.,.90,.86),vec3(.97,.95,.99),smoothstep(0.,.9,y)),dawn,uGlow);" +
  "vec3 col=mix(night,dawn,uDawn);" +
  "vec2 q=vec2(uv.x*asp,uv.y);float f=fb(q*1.4+vec2(uTime*.008,0.));float f2=fb(q*2.6-vec2(0.,uTime*.006)+f*1.3);" +
  "vec3 neb=mix(vec3(.80,.77,1.),vec3(1.,.80,.72),uDawn);col=mix(col,neb,pow(f2,2.5)*.55);vec2 hs=(uv-uSc)*vec2(asp,1.);float hd=dot(hs,hs);col=mix(col,uGc*.45+.55,clamp((.32*exp(-hd*3.4)+.14*exp(-hd*.8))*uGi,0.,1.));vec2 au=(uv-vec2(.06,.98))*vec2(asp,1.);col=mix(col,vec3(.82,.76,1.),.35*exp(-dot(au,au)*1.4)*(1.-uDawn));vec2 au2=(uv-vec2(.98,.05))*vec2(asp,1.);col=mix(col,vec3(1.,.82,.74),.3*exp(-dot(au2,au2)*1.8)*(1.-uDawn));" +
  "vec2 m=(uv-uM)*vec2(asp,1.);col=mix(col,vec3(1.,.86,.8),.25*exp(-dot(m,m)*5.));" +
  "vec2 c=uv-.5;col*=1.-dot(c,c)*.08;col+=(h(gl_FragCoord.xy+fract(uTime*7.))-.5)*.014;o=vec4(col,1.);}\n";

/* Per-stop staging. Stops: start, websites, work, after launch, how, studio, talk, faq */
var MAP = [0, 1, 7, 4, 5, 2, 6, 7];
var GC = [[1, .38, .22], [.52, .4, 1], [.5, .32, .9], [1, .45, .3], [.9, .38, .72], [.42, .48, 1], [1, .4, .2], [.58, .32, .88]], GI = [1, 1, .85, 1, .85, 1, .45, .6];
var STAGE_D = [[.53, .04, .62], [.56, .04, .64], [0, 0, 1], [.5, -.02, .58], [.46, .5, .5], [.58, .02, .72], [0, -.56, 1], [0, 0, 1]];
var STAGE_M = [[0, .52, .42], [0, .6, .46], [0, 0, 1], [0, .6, .4], [0, .6, .56], [0, .58, .46], [0, -.62, .8], [0, 0, 1]];
var WAVE = [0, 0, 0, 0, 0, 0, .35, 1.6], FLOW = [0, 0, 0, 0, 0, 1, 0, 0];
var DIM_D = [1.25, 1.2, .5, 1.25, 1, 1.15, 1, .9], DIM_M = [1, .95, .4, .95, .7, .9, .9, .75];

/**
 * Start the sky on a canvas. Returns a cleanup function.
 * @param {HTMLCanvasElement} cv
 * @returns {() => void}
 */
export function startNightSky(cv) {
  var NS = (window.NightSky = window.NightSky || {});
  NS.ok = false;
  var gl = null;
  try { gl = cv.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", premultipliedAlpha: false }); } catch { /* no webgl2 */ }
  if (!gl) return function () { };

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = Math.min(screen.width, screen.height) < 700 || matchMedia("(pointer:coarse)").matches;
  var cores = navigator.hardwareConcurrency || 4;
  var N = small ? 16384 : (cores <= 4 ? 26000 : 42000);
  var SIDE = Math.ceil(Math.sqrt(N)); N = SIDE * SIDE;
  var SKY = Math.round(N * 0.11);
  var SHAPES = 8;
  var alive = true, raf = 0, worker = null, workerUrl = null, fallbackTimer = 0;

  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
  function prog(v, f) {
    var p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, v), b = sh(gl.FRAGMENT_SHADER, f); if (!a || !b) return null; gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; } return p;
  }
  var P = prog(VS, FS), B = prog(BVS, BFS);
  if (!P || !B) return function () { };

  var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  var texReady = false;
  function upload(D) {
    if (!alive) return;
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, SIDE, SIDE * SHAPES, 0, gl.RGBA, gl.FLOAT, D); texReady = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add("sky-on"); }); });
  }

  /* Generate shapes off the main thread, falling back to the main thread. */
  (function () {
    var done = false;
    function local() { if (done || !alive) return; done = true; upload(genShapes(N, SIDE, SKY, SHAPES)); }
    try {
      workerUrl = URL.createObjectURL(new Blob(["var genShapes=" + genShapes.toString() + ";onmessage=function(e){var d=e.data;var D=genShapes(d.N,d.SIDE,d.SKY,d.SHAPES);postMessage(D,[D.buffer]);};"], { type: "text/javascript" }));
      worker = new Worker(workerUrl);
      worker.onmessage = function (e) { if (done) return; done = true; upload(e.data); worker.terminate(); worker = null; };
      worker.onerror = function () { setTimeout(local, 0); };
      worker.postMessage({ N: N, SIDE: SIDE, SKY: SKY, SHAPES: SHAPES });
      fallbackTimer = window.setTimeout(local, 6000);
    } catch { local(); }
  })();

  var vao = gl.createVertexArray();
  var u = {};
  ["uPos", "uSide", "uA", "uB", "uT", "uTime", "uOffA", "uOffB", "uScA", "uScB", "uRotA", "uRotB", "uWaveA", "uWaveB", "uFlowA", "uFlowB", "uAspect", "uPx", "uMouse", "uMouseOn", "uShock", "uDawn", "uDimA", "uDimB", "uCam", "uSky", "uIntro", "uVel", "uMotion", "uFade"].forEach(function (n) { u[n] = gl.getUniformLocation(P, n); });
  var ub = {};
  ["uRes", "uDawn", "uGlow", "uTime", "uM", "uSc", "uGc", "uGi"].forEach(function (n) { ub[n] = gl.getUniformLocation(B, n); });

  function rot(i, t) {
    var m = reduce ? 0 : 1; switch (i) {
      case 0: return [.12 + Math.sin(t * .35) * .06 * m, Math.sin(t * .27) * .04 * m];
      case 1: return [Math.sin(t * .25) * .16 * m, Math.sin(t * .19) * .05 * m];
      case 2: return [Math.sin(t * .13) * .7 * m, .28];
      case 3: return [t * .07 * m, 1.08];
      case 4: return [-.16 + Math.sin(t * .22) * .07 * m, .08 + Math.sin(t * .17) * .03 * m];
      case 5: return [Math.sin(t * .17) * .12 * m, .18];
      case 6: return [0, 0]; default: return [Math.sin(t * .05) * .05 * m, 0];
    }
  }

  var W = 0, H = 0, DPR = 1, aspect = 1, mobile = false, dprCap = 1.5;
  function resize(force) {
    var w = innerWidth, h = Math.max(innerHeight, document.documentElement.clientHeight || 0);
    if (!force && w === W && Math.abs(h - H) < 140) return; W = w; H = h; DPR = Math.min(window.devicePixelRatio || 1, dprCap);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); aspect = W / H; mobile = W < 900 || aspect < .95;
  }
  function onResize() { resize(false); }
  resize(true); addEventListener("resize", onResize);

  NS.ok = true; NS.progress = NS.progress || 0; NS.vel = 0;
  var mouse = [0, 0], mouseOn = 0, mouseT = 0, mUV = [.7, .6], shock = [0, 0, -1], shockT0 = -10;
  function onMove(e) { mouse[0] = e.clientX / W * 2 - 1; mouse[1] = -(e.clientY / H * 2 - 1); mUV = [e.clientX / W, 1 - e.clientY / H]; mouseT = 1; }
  function onLeave() { mouseT = 0; }
  function onDown(e) { if (e.target.closest && e.target.closest("input,textarea,label,select")) return; shock = [e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)]; shockT0 = performance.now() / 1000; }
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("pointerleave", onLeave);
  addEventListener("pointerdown", onDown, { passive: true });
  /* Ripple the particles out from an element (used when a service is picked). */
  NS.pulse = function (el) { var r = el.getBoundingClientRect(); shock = [(r.left + r.width / 2) / W * 2 - 1, -((r.top + r.height / 2) / H * 2 - 1)]; shockT0 = performance.now() / 1000; };

  var lastNow = 0, cam = [0, 0], pg = 0, dawn = 0, mCur = 0, mNext = 0, mT = 0, MORPH = 1.1, fadeC = 1, frames = 0, fpsT0 = 0, quality = 1, drawN = N, t0 = performance.now() / 1000;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function sstep(a, b, x) { var t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); }

  function frame() {
    if (!alive) return;
    var now = performance.now() / 1000, t = now - t0, dt = Math.min(now - (lastNow || now), .1); lastNow = now;
    var kk = 1 - Math.exp(-dt * 4.2);
    pg = reduce ? NS.progress : lerp(pg, NS.progress, kk);
    var tgt = Math.max(0, Math.min(MAP.length - 1, NS.stop | 0));
    if (mNext === mCur && tgt !== mCur) { mNext = tgt; mT = 0; }
    if (mNext !== mCur) { mT += reduce ? 1 : dt / MORPH * (tgt !== mNext ? 2.4 : 1); if (mT >= 1) { mCur = mNext; mT = 0; } }
    var A = mCur, Bi = mNext, T = mT;
    dawn = sstep(4.2, 5.85, pg); var glow = 1 - .42 * sstep(6.15, 6.9, pg);
    mouseOn = lerp(mouseOn, mouseT, 1 - Math.exp(-dt * 3.5));
    var kc = 1 - Math.exp(-dt * 2.4); cam[0] = lerp(cam[0], reduce ? 0 : mouse[0] * .035, kc); cam[1] = lerp(cam[1], reduce ? 0 : -mouse[1] * .025, kc);
    var intro = 1;
    var SD = mobile ? STAGE_M : STAGE_D, DM = mobile ? DIM_M : DIM_D;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.disable(gl.BLEND); gl.useProgram(B); gl.bindVertexArray(vao);
    gl.uniform2f(ub.uRes, cv.width, cv.height); gl.uniform1f(ub.uDawn, dawn); gl.uniform1f(ub.uGlow, glow); gl.uniform1f(ub.uTime, reduce ? 0 : t); gl.uniform2f(ub.uM, mUV[0], mUV[1]);
    var gA = SD[A], gB = SD[Bi], gk = T * T * (3 - 2 * T), cA = GC[A], cB = GC[Bi];
    gl.uniform2f(ub.uSc, lerp(gA[0], gB[0], gk) * .5 + .5, lerp(gA[1], gB[1], gk) * .5 + .5); gl.uniform3f(ub.uGc, lerp(cA[0], cB[0], gk), lerp(cA[1], cB[1], gk), lerp(cA[2], cB[2], gk)); gl.uniform1f(ub.uGi, (mobile ? .75 : 1) * lerp(GI[A], GI[Bi], gk));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(P);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.uPos, 0);
    gl.uniform1i(u.uSide, SIDE); var SA = MAP[A], SB = MAP[Bi]; gl.uniform1i(u.uA, SA); gl.uniform1i(u.uB, SB); gl.uniform1f(u.uT, T); gl.uniform1f(u.uTime, reduce ? 0 : t);
    var sa = SD[A], sb = SD[Bi];
    gl.uniform3f(u.uOffA, sa[0] * aspect, sa[1], 0); gl.uniform3f(u.uOffB, sb[0] * aspect, sb[1], 0);
    var fit = mobile ? Math.min(1, aspect * 1.25) : Math.min(1, aspect / 1.6);
    gl.uniform1f(u.uScA, sa[2] * (SA >= 5 ? Math.max(fit, .75) : fit)); gl.uniform1f(u.uScB, sb[2] * (SB >= 5 ? Math.max(fit, .75) : fit));
    var ra = rot(SA, t), rb = rot(SB, t); gl.uniform2f(u.uRotA, ra[0], ra[1]); gl.uniform2f(u.uRotB, rb[0], rb[1]);
    gl.uniform1f(u.uWaveA, reduce ? 0 : WAVE[SA]); gl.uniform1f(u.uWaveB, reduce ? 0 : WAVE[SB]); gl.uniform1f(u.uFlowA, FLOW[SA]); gl.uniform1f(u.uFlowB, FLOW[SB]);
    gl.uniform1f(u.uDimA, DM[A]); gl.uniform1f(u.uDimB, DM[Bi]);
    gl.uniform1f(u.uAspect, aspect); gl.uniform1f(u.uPx, cv.height * (mobile ? .0046 : .0036));
    gl.uniform2f(u.uMouse, mouse[0], mouse[1]); gl.uniform1f(u.uMouseOn, mouseOn);
    gl.uniform3f(u.uShock, shock[0], shock[1], now - shockT0); gl.uniform1f(u.uDawn, dawn); gl.uniform2f(u.uCam, cam[0], cam[1]);
    gl.uniform1i(u.uSky, SKY); gl.uniform1f(u.uIntro, intro); gl.uniform1f(u.uVel, reduce ? 0 : NS.vel); gl.uniform1f(u.uMotion, reduce ? 0 : 1);
    fadeC = lerp(fadeC, NS.fade == null ? 1 : NS.fade, 1 - Math.exp(-dt * 7)); gl.uniform1f(u.uFade, fadeC);
    if (texReady) gl.drawArrays(gl.POINTS, 0, drawN);
    NS.dawn = dawn;
    /* adaptive quality: measure the first 90 frames, drop resolution then particles if slow */
    if (quality > .45) {
      frames++; if (frames === 1) fpsT0 = now; else if (frames === 90) {
        var fps = 89 / (now - fpsT0); if (fps < 42) { if (dprCap > 1.05) { dprCap = 1; resize(true); } else { quality -= .25; drawN = SKY + Math.round((N - SKY) * quality); } }
        frames = 0;
      }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return function stop() {
    alive = false;
    cancelAnimationFrame(raf);
    clearTimeout(fallbackTimer);
    if (worker) worker.terminate();
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    removeEventListener("resize", onResize);
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerleave", onLeave);
    removeEventListener("pointerdown", onDown);
    NS.ok = false;
    NS.pulse = undefined;
  };
}
