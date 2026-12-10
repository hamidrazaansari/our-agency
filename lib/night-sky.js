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

  function bez(a, b, c, d, t) { var m = 1 - t; return [0, 1, 2].map(function (k) { return m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]; }); }
  function segs(put, S, cnt, hotP, jit) {
    var L = [], tot = 0, i;
    for (i = 0; i < S.length; i++) { var a = S[i][0], b = S[i][1]; tot += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]) + (b[2] - a[2]) * (b[2] - a[2])); L.push(tot); }
    for (i = 0; i < cnt; i++) {
      var r = R() * tot, j = 0; while (L[j] < r) j++;
      var p = S[j][0], e = S[j][1], t = R();
      put(p[0] + (e[0] - p[0]) * t + G() * jit, p[1] + (e[1] - p[1]) * t + G() * jit, p[2] + (e[2] - p[2]) * t + G() * jit, R() < hotP);
    }
  }

  /* 0 GEM - a cut diamond: the brand worth noticing */
  build(0, function (put, q) {
    var i, k, a, t, TY = .5, GY = .28, CY = -.78, TR = .52, GR = 1.0, C = [0, CY, 0], S = [];
    function tv(k) { var a = k / 8 * TAU + TAU / 16; return [Math.cos(a) * TR, TY, Math.sin(a) * TR]; }
    function gv(k) { var a = k / 16 * TAU; return [Math.cos(a) * GR, GY, Math.sin(a) * GR]; }
    function mix(p, e, t) { return [p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t, p[2] + (e[2] - p[2]) * t]; }
    for (k = 0; k < 8; k++) { S.push([tv(k), tv(k + 1)]); S.push([tv(k), gv(2 * k)]); S.push([tv(k), gv(2 * k + 1)]); S.push([tv(k), gv(2 * k + 2)]); }
    for (k = 0; k < 16; k++) { S.push([gv(k), gv(k + 1)]); if (k % 2 === 0) S.push([gv(k), C]); else S.push([gv(k), mix(gv(k), C, .55)]); }
    segs(put, S, q(.5), .06, .004);
    for (i = 0; i < q(.08); i++) { a = R() * TAU; t = R(); var p1 = [Math.cos(a) * TR, TY, Math.sin(a) * TR], p2 = [Math.cos(a) * GR, GY, Math.sin(a) * GR]; var p = mix(p1, p2, t); put(p[0], p[1], p[2], false); }
    for (i = 0; i < q(.12); i++) { a = R() * TAU; t = R(); p = mix([Math.cos(a) * GR, GY, Math.sin(a) * GR], C, t); put(p[0], p[1], p[2], false); }
    for (i = 0; i < q(.05); i++) { var z = (((R() * 7) | 0) - 3) * .13, w = Math.sqrt(Math.max(TR * TR * .85 - z * z, 0)); put((R() * 2 - 1) * w, TY, z, false); }
    for (i = 0; i < q(.04); i++) { var rr = Math.abs(G()) * .05; a = R() * TAU; put(Math.cos(a) * rr, CY + Math.abs(G()) * .05, Math.sin(a) * rr, true); }
    var GL = [[.88, .78, .2], [-.95, .02, .3], [.34, -.55, .6], [-.38, .98, -.1]];
    for (i = 0; i < q(.06); i++) { var g = GL[(R() * 4) | 0], s = (R() * 2 - 1) * .14; if (R() < .5) put(g[0] + s, g[1], g[2], true); else put(g[0], g[1] + s, g[2], true); }
    for (i = 0; i < q(.1); i++) { a = R() * TAU; rr = 1.25 + Math.abs(G()) * .2; put(Math.cos(a) * rr, (R() * 2 - 1) * .9, Math.sin(a) * rr * .6, R() < .06); }
  });

  /* 1 CONVERGE - four disciplines merge into one direction */
  build(1, function (put, q) {
    var i, k, t, p, Y = [-.72, -.24, .24, .72], Z = [.15, -.1, .1, -.15], E = [.2, 0, 0];
    for (k = 0; k < 4; k++) {
      var P0 = [-1.3, Y[k], Z[k]], P1 = [-.55, Y[k], Z[k]], P2 = [-.25, 0, 0];
      for (i = 0; i < q(.15); i++) { t = R(); p = bez(P0, P1, P2, E, t); var sp = .035 * (1 - t) + .006; put(p[0] + G() * sp, p[1] + G() * sp, p[2] + G() * sp, false, t * .6); }
      for (i = 0; i < q(.015); i++) { var a = R() * TAU; put(P0[0] + Math.cos(a) * .075, P0[1] + Math.sin(a) * .075, P0[2], true, 0); }
      for (i = 0; i < q(.008); i++) { a = R() * TAU; var rr = Math.sqrt(R()) * .035; put(P0[0] + Math.cos(a) * rr, P0[1] + Math.sin(a) * rr, P0[2], true, 0); }
    }
    for (i = 0; i < q(.03); i++) { rr = Math.abs(G()) * .05; a = R() * TAU; var b = Math.acos(2 * R() - 1); put(E[0] + rr * Math.sin(b) * Math.cos(a), rr * Math.cos(b), rr * Math.sin(b) * Math.sin(a), true, .6); }
    for (i = 0; i < q(.12); i++) { t = R(); put(E[0] + (1.08 - E[0]) * t + G() * .004, G() * .012, G() * .012, R() < .3, .6 + t * .4); }
    for (i = 0; i < q(.03); i++) { t = R(); var sg = R() < .5 ? 1 : -1; put(1.1 - .22 * t, sg * .2 * t + G() * .004, 0, true, 1); }
    for (i = 0; i < q(.06); i++) put((R() * 2 - 1) * 1.5, (R() * 2 - 1) * 1, (R() - .5) * .8, false, R());
  });

  /* 2 ORBIT - seven services circling one core */
  build(2, function (put, q) {
    var i, j, a, rr, RAD = [.55, .82, 1.05], T = [0, 1, 2].map(function (k) { return chain(rotX(1.25 + k * .18), rotY(k * .5)); }), b;
    for (i = 0; i < q(.16); i++) { rr = R() < .75 ? .22 : .22 * Math.cbrt(R()); a = R() * TAU; b = Math.acos(2 * R() - 1); put(rr * Math.sin(b) * Math.cos(a), rr * Math.cos(b), rr * Math.sin(b) * Math.sin(a), R() < .25); }
    for (var k = 0; k < 3; k++) for (i = 0; i < q(.12); i++) { a = R() * TAU; var p = T[k](Math.cos(a) * RAD[k], G() * .004, Math.sin(a) * RAD[k]); put(p[0], p[1], p[2], false); }
    var RI = [0, 0, 1, 1, 1, 2, 2], AN = [.3, 3.4, 1.2, 3.3, 5.2, 2.2, 5.0];
    for (j = 0; j < 7; j++) {
      var c = T[RI[j]](Math.cos(AN[j]) * RAD[RI[j]], 0, Math.sin(AN[j]) * RAD[RI[j]]), hot = j % 2 === 0;
      for (i = 0; i < q(.03); i++) { rr = .065 * Math.cbrt(R()); a = R() * TAU; b = Math.acos(2 * R() - 1); put(c[0] + rr * Math.sin(b) * Math.cos(a), c[1] + rr * Math.cos(b), c[2] + rr * Math.sin(b) * Math.sin(a), hot); }
      for (i = 0; i < q(.008); i++) { a = R() * TAU; put(c[0] + Math.cos(a) * .11, c[1] + Math.sin(a) * .11, c[2], hot); }
      for (i = 0; i < q(.008);) { var t = .2 + R() * .7; if ((t * 12) % 1 > .5) continue; put(c[0] * t, c[1] * t, c[2] * t, false); i++; }
    }
    for (i = 0; i < q(.05); i++) put((R() * 2 - 1) * 1.3, (R() * 2 - 1) * 1, (R() * 2 - 1) * .8, false);
  });

  /* 3 RIBBONS - soft twisting bands behind the work grid */
  build(3, function (put, q) {
    var OFF = [-.45, .05, .5], F = [.9, 1.25, .7], i;
    for (var k = 0; k < 3; k++) {
      for (i = 0; i < q(.25); i++) {
        var x = (R() * 2 - 1) * 2.7, yc = OFF[k] + .32 * Math.sin(x * F[k] + k * 1.7), tw = x * 1.2 + k * 2.1, s = R() < .55 ? (R() < .5 ? -1 : 1) : R() * 2 - 1, w = .16 + .06 * Math.sin(x * .8 + k);
        put(x + G() * .004, yc + Math.cos(tw) * w * s + G() * .004, Math.sin(tw) * w * s * 2, R() < .03, (x + 2.7) / 5.4);
      }
    }
    for (i = 0; i < q(.15); i++) put((R() * 2 - 1) * 2.6, (R() * 2 - 1) * 1.3, (R() - .5) * 1.6, false);
  });

  /* 4 RINGS - three principles, interlocked */
  build(4, function (put, q) {
    var i, a, b, R0 = .55, tr = .035;
    for (var k = 0; k < 3; k++) {
      var th = k * TAU / 3 + TAU / 4, cx = Math.cos(th) * .3, cy = Math.sin(th) * .3, M = chain(rotX(.9), rotZ(th));
      for (i = 0; i < q(.27); i++) {
        a = R() * TAU; b = R() * TAU; var rr = R0 + tr * Math.cos(b);
        var p = M(Math.cos(a) * rr, Math.sin(a) * rr, tr * Math.sin(b));
        put(p[0] + cx, p[1] + cy, p[2], k === 0 && R() < .55);
      }
    }
    for (i = 0; i < q(.03); i++) { var r = Math.abs(G()) * .05; a = R() * TAU; b = Math.acos(2 * R() - 1); put(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a), true); }
    for (i = 0; i < q(.16); i++) { var x = G(), y = G(), z = G(), l = Math.sqrt(x * x + y * y + z * z) || 1, rad = 1.15 + Math.abs(G()) * .25; put(x / l * rad, y / l * rad * .85, z / l * rad * .5, R() < .05); }
  });

  /* 5 STEPS - three blocks rising, a flag on the last */
  build(5, function (put, q) {
    var i, B = -.62;
    var EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    function box(cx, cz, w, h, d, cnt, hot) {
      var C = [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(function (c) { return [cx + c[0] * w / 2, B + c[1] * h, cz + c[2] * d / 2]; });
      for (var i = 0; i < cnt; i++) { var e = EDGES[(R() * 12) | 0], a = C[e[0]], b = C[e[1]], t = R(); put(a[0] + (b[0] - a[0]) * t + G() * .003, a[1] + (b[1] - a[1]) * t + G() * .003, a[2] + (b[2] - a[2]) * t + G() * .003, hot); }
      for (i = 0; i < cnt * .45; i++) { var l = (R() * 6) | 0; put(cx + (R() - .5) * w * .9, B + h, cz - d / 2 + (l + .5) * d / 6 + G() * .003, hot && R() < .5); }
      for (i = 0; i < cnt * .3; i++) { put(cx + (R() - .5) * w, B + R() * h, cz + d / 2, false); }
    }
    for (var s = 0; s < 3; s++) box(-.55 + s * .55, 0, .48, .35 + s * .35, .55, q(.2), s === 2);
    var fx = .55, fy = B + 1.05;
    for (i = 0; i < q(.02); i++) put(fx, fy + R() * .42, 0, false);
    for (i = 0; i < q(.035); i++) { var u = R(), v = R() * (1 - u); put(fx + u * .26, fy + .42 - v * .2 - u * .1, 0, true); }
    for (s = 0; s < 3; s++) for (i = 0; i < q(.01); i++) { var a = R() * TAU, r = .05 * Math.sqrt(R()); put(-.55 + s * .55 + Math.cos(a) * r, B + .35 + s * .35 + .07, Math.sin(a) * r, true); }
    for (i = 0; i < q(.05); i++) put((R() * 2 - 1) * 1.3, B, (R() * 2 - 1) * .7, false);
  });

  /* 6 SIGNAL - a call going out across the floor */
  build(6, function (put, q) {
    var i, x, z, a, k, rad;
    for (i = 0; i < q(.3); i++) {
      if (R() < .55) { x = (((R() * 17) | 0) - 8) * .34; z = -1.6 + R() * 2.4; } else { z = -1.6 + ((R() * 9) | 0) * .3; x = (R() * 2 - 1) * 2.8; }
      put(x, G() * .003, z, Math.sqrt(x * x + z * z) < .3);
    }
    for (i = 0; i < q(.4);) { k = (R() * 6) | 0; rad = .22 + k * .24; a = R() * Math.PI; if (((a / Math.PI) * (10 + k * 6)) % 1 > .55) continue; put(Math.cos(a) * rad, Math.sin(a) * rad + G() * .004, G() * .01, k < 2); i++; }
    for (i = 0; i < q(.08); i++) { rad = Math.abs(G()) * .06; a = R() * TAU; var b = Math.acos(2 * R() - 1); put(rad * Math.sin(b) * Math.cos(a), Math.abs(rad * Math.cos(b)), rad * Math.sin(b) * Math.sin(a), true); }
    for (i = 0; i < q(.12); i++) put(G() * .5, .05 + Math.pow(R(), .7) * 1.6, G() * .3, R() < .3);
  });

  /* 7 BUBBLES - questions floating up */
  build(7, function (put, q) {
    var BB = [], i, b;
    for (i = 0; i < 34; i++) BB.push([(R() * 2 - 1) * 2.5, (R() * 2 - 1) * 1.3, (R() - .5) * 1.4, .05 + Math.pow(R(), 2) * .22, R() < .18]);
    for (i = 0; i < q(.7);) { b = BB[(R() * BB.length) | 0]; if (R() > b[3] / .27) continue; var a = R() * TAU; put(b[0] + Math.cos(a) * b[3], b[1] + Math.sin(a) * b[3], b[2], b[4]); i++; }
    for (i = 0; i < q(.1); i++) { b = BB[(R() * BB.length) | 0]; a = 1.9 + R() * .9; put(b[0] + Math.cos(a) * b[3] * .7, b[1] + Math.sin(a) * b[3] * .7, b[2], false); }
    for (i = 0; i < q(.17); i++) put((R() * 2 - 1) * 2.6, (R() * 2 - 1) * 1.3, (R() - .5) * 1.8, false);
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
  "float hA=step(2.,a.w),hB=step(2.,b.w);float uuA=a.w-2.*hA,uuB=b.w-2.*hB;vec3 pa,pb;float wv=0.;" +
  /* background: an even dot grid laid on a slowly undulating sheet (replaces the old random star field) */
  "if(sky){float fs=float(uSky);float cols=max(floor(sqrt(fs*uAspect)),1.);float rows=floor(fs/cols);float ix=mod(fid,cols),iy=floor(fid/cols);" +
  "if(iy>=rows){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}\n" +
  "vec2 g=vec2((ix+.5)/cols,(iy+.5)/rows)*2.-1.;" +
  "wv=sin(g.x*2.4+g.y*1.1+uTime*.42)*.6+sin(g.y*3.3-g.x*.8-uTime*.31)*.4;" +
  "vec3 s=vec3(g.x*uAspect*1.24,g.y*1.24,-.35+wv*.3);pa=s;pb=s;}\n" +
  "else{pa=place(a.xyz,uOffA,uScA,uRotA,uWaveA);pb=place(b.xyz,uOffB,uScB,uRotB,uWaveB);}\n" +
  "float d0=r1*.42;float k=clamp((uT-d0)/.58,0.,1.);k=k*k*(3.-2.*k);" +
  "vec3 p=mix(pa,pb,k);float burst=sin(k*3.14159)*uMotion*.2;" +
  "if(!sky){p+=swirl(p*1.25+r2*6.,uTime*.55)*burst*.16*(.4+r2)+vec3(0.,0.,burst*(r3-.5)*.9);}\n" +
  "p+=swirl(p*.8+r3*3.,uTime*.22)*(.0022+min(abs(uVel),1.)*.003)*uMotion;" +
  "if(uIntro<1.){vec3 dir=normalize(vec3(r1-.5,r2-.5,r3-.5)+1e-3);vec3 far=dir*(3.+r2*4.)+vec3(0.,0.,1.2);float e=clamp(uIntro*1.35-r1*.35,0.,1.);e=1.-pow(1.-e,4.);p=mix(far,p,e);}\n" +
  "p=rX(uCam.y)*(rY(uCam.x)*p);" +
  "float D=4.;float dz=D-p.z;if(dz<.35){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}\n" +
  "float persp=D/dz;vec2 c=vec2(p.x/uAspect,p.y)*persp;" +
  "vec2 dm=c-uMouse;dm.x*=uAspect;float dist=length(dm);float rep=uMouseOn*smoothstep(.24,0.,dist)*(sky?.9:1.)*uMotion;" +
  "c+=(dm/(dist+1e-4))*rep*(sky?.03:.016)*vec2(1./uAspect,1.);float near=sky?uMouseOn*smoothstep(.3,0.,dist)*uMotion:0.;" +
  "float sh=0.;if(uShock.z>=0.&&uShock.z<1.6){vec2 ds=c-uShock.xy;ds.x*=uAspect;float sd=length(ds);float rad=uShock.z*1.6;sh=exp(-pow((sd-rad)*7.,2.))*(1.-uShock.z/1.6);c+=(ds/(sd+1e-4))*sh*.06*vec2(1./uAspect,1.)*uMotion;}\n" +
  "gl_Position=vec4(c,0.,1.);" +
  "float hot=mix(hA,hB,k);float uu=mix(uuA,uuB,k);float flow=mix(uFlowA,uFlowB,k);" +
  "float tw=.8+.2*sin(uTime*(.8+r1*2.2)+uu*41.+r3*6.);" +
  "float pulse=pow(.5+.5*sin(uu*16.-uTime*2.1),7.);float br=mix(tw,.45+1.6*pulse,flow);" +
  "float size=(.78+pow(r2,3.)*1.15)*persp*(1.+hot*.3)*(1.+sh*1.5);" +
  /* depth cue: front of a shape reads dark, back fades, so 3D forms stay legible on the light sky */
  "float dep=sky?1.:clamp(.6+p.z*.5,.32,1.2);" +
  "if(sky){size=.62*persp*(1.+sh*1.5)*(1.+near*.9);br=min((.3+.7*smoothstep(-.7,1.,wv))*(1.-uDawn*.82)+near*.9,1.);}\n" +
  "gl_PointSize=uPx*size;" +
  /* light theme: ink (#0d1b2a) to royal blue (#1a44d6 / #2557f5) particles with bright cobalt hot spots */
  "vec3 cool=mix(vec3(.051,.106,.165),vec3(.145,.341,.961),r2*.85);vec3 warm=mix(vec3(.102,.267,.839),vec3(.231,.431,1.),r2);" +
  "vec3 base=mix(cool,warm,uDawn*.85);vec3 hc=mix(vec3(.145,.341,.961),vec3(.357,.518,1.),r1*.7);" +
  "vec3 col=mix(base,hc,hot);if(sky)col=mix(col,mix(vec3(.25,.45,.95),vec3(.145,.341,.961),uDawn),smoothstep(.3,1.,wv)*.55);col=mix(col,vec3(.145,.341,.961),min(sh,1.));col=mix(col,vec3(.145,.341,.961),near*.85);" +
  "float dim=sky?.36+near*.6:mix(uDimA,uDimB,k)*uFade*dep;" +
  "vA=clamp(br*(.85+hot*.3)*dim*(.75+.25*uIntro)*(sky?.8:1.05),0.,1.);vCol=col;}\n";
/* premultiplied alpha output, drawn with normal (over) blending so dark dots show on a light sky */
var FS = "#version 300 es\nprecision mediump float;in vec3 vCol;in float vA;out vec4 o;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;if(r>1.)discard;float a=(1.-smoothstep(.62,1.,r))*vA;o=vec4(vCol*a,a);}\n";
var BVS = "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\n";
var BFS = "#version 300 es\nprecision highp float;uniform vec2 uRes;uniform float uDawn;uniform float uGlow;uniform float uTime;uniform vec2 uM;uniform vec2 uSc;uniform vec3 uGc;uniform float uGi;out vec4 o;\n" +
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n" +
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fb(vec2 p){float a=0.,m=.5;for(int i=0;i<4;i++){a+=m*n(p);p=p*2.03+vec2(1.7,9.2);m*=.5;}return a;}\n" +
  "void main(){vec2 uv=gl_FragCoord.xy/uRes;float y=uv.y;float asp=uRes.x/uRes.y;" +
  /* light theme: crisp white sky (#ffffff) warming softly to #e2ecfd blue at the contact/footer stops */
  "vec3 night=vec3(1.);" +
  "vec3 dawn=mix(vec3(.91,.945,1.),vec3(.955,.975,1.),smoothstep(0.,.34,y));dawn=mix(dawn,vec3(.985,.99,1.),smoothstep(.3,.9,y));" +
  "dawn=mix(mix(vec3(.965,.98,1.),vec3(.985,.99,1.),smoothstep(0.,.9,y)),dawn,uGlow);" +
  "vec3 col=mix(night,dawn,uDawn);" +
  "vec2 q=vec2(uv.x*asp,uv.y);float f=fb(q*1.4+vec2(uTime*.008,0.));float f2=fb(q*2.6-vec2(0.,uTime*.006)+f*1.3);" +
  "vec3 neb=mix(vec3(.66,.77,1.),vec3(.56,.69,1.),uDawn);col=mix(col,neb,pow(f2,2.5)*.08);vec2 hs=(uv-uSc)*vec2(asp,1.);float hd=dot(hs,hs);col=mix(col,uGc*.25+.75,clamp((.32*exp(-hd*3.4)+.14*exp(-hd*.8))*uGi*.15,0.,1.));vec2 au=(uv-vec2(.06,.98))*vec2(asp,1.);col=mix(col,vec3(.90,.93,1.),.12*exp(-dot(au,au)*1.4)*(1.-uDawn));vec2 au2=(uv-vec2(.98,.05))*vec2(asp,1.);col=mix(col,vec3(.88,.92,1.),.12*exp(-dot(au2,au2)*1.8)*(1.-uDawn));" +
  "vec2 m=(uv-uM)*vec2(asp,1.);col=mix(col,vec3(.80,.87,1.),.3*exp(-dot(m,m)*7.));" +
  "vec2 c=uv-.5;col*=1.-dot(c,c)*.02;col+=(h(gl_FragCoord.xy+fract(uTime*7.))-.5)*.014;o=vec4(col,1.);}\n";

/* Per-stop staging. Stops: start, capabilities, services, work, about, process, talk, faq */
var MAP = [0, 1, 2, 3, 4, 5, 6, 7];
var GC = [[.145, .341, .961], [.122, .310, .902], [.231, .431, 1], [.102, .267, .839], [.18, .38, .98], [.145, .341, .961], [.102, .267, .839], [.231, .431, 1]], GI = [1, .85, 1, .85, 1, .85, .45, .6];
var STAGE_D = [[.53, .04, .62], [.46, .3, .5], [.56, .04, .64], [0, 0, 1], [.58, .02, .72], [.46, .5, .5], [0, -.56, 1], [0, 0, 1]];
var STAGE_M = [[0, .52, .42], [0, .6, .56], [0, .6, .46], [0, 0, 1], [0, .58, .46], [0, .6, .56], [0, -.62, .8], [0, 0, 1]];
var WAVE = [0, 0, 0, .6, 0, 0, .35, 1.2], FLOW = [0, .7, 0, 0, 0, 0, 0, 0], BIG = [0, 0, 0, 1, 0, 0, 1, 1];
var DIM_D = [1.25, 1, 1.2, .5, 1.15, 1, 1, .9], DIM_M = [1, .7, .95, .4, .9, .7, .9, .75];

/**
 * Start the sky on a canvas. Returns a cleanup function.
 * @param {HTMLCanvasElement} cv
 * @param {{ shapes?: boolean }} [opts] shapes:false draws only the background (dot grid, glow,
 *   pointer/tap ripple) and skips building the particle shapes entirely. Used on phones.
 * @returns {() => void}
 */
export function startNightSky(cv, opts) {
  var withShapes = !opts || opts.shapes !== false;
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

  /* Background only: the dot grid is computed in the shader, so a 1x1 empty texture is enough. */
  if (!withShapes) {
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 1, 1, 0, gl.RGBA, gl.FLOAT, new Float32Array(4)); texReady = true;
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add("sky-on"); }); });
  }
  /* Generate shapes off the main thread, falling back to the main thread. */
  else (function () {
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
      case 0: return [t * .25 * m, .28];
      case 1: return [Math.sin(t * .2) * .12 * m, Math.sin(t * .15) * .05 * m];
      case 2: return [t * .15 * m, .35];
      case 4: return [t * .12 * m, .2 + Math.sin(t * .2) * .06 * m];
      case 5: return [-.55 + Math.sin(t * .22) * .07 * m, .38 + Math.sin(t * .17) * .03 * m];
      case 6: return [0, .25]; default: return [Math.sin(t * .05) * .05 * m, 0];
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
  var mouse = [0, 0], mouseOn = 0, mouseT = 0, mUV = [-2, -2], shock = [0, 0, -1], shockT0 = -10;
  function onMove(e) { mouse[0] = e.clientX / W * 2 - 1; mouse[1] = -(e.clientY / H * 2 - 1); mUV = [e.clientX / W, 1 - e.clientY / H]; mouseT = 1; }
  function onLeave() { mouseT = 0; }
  function onDown(e) { if (e.target.closest && e.target.closest("input,textarea,label,select")) return; shock = [e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)]; shockT0 = performance.now() / 1000; }
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("pointerleave", onLeave);
  addEventListener("pointerdown", onDown, { passive: true });
  /* Ripple the particles out from an element (used when a service is picked). */
  NS.pulse = function (el) { var r = el.getBoundingClientRect(); shock = [(r.left + r.width / 2) / W * 2 - 1, -((r.top + r.height / 2) / H * 2 - 1)]; shockT0 = performance.now() / 1000; };

  var lastNow = 0, cam = [0, 0], pg = 0, dawn = 0, mCur = 0, mNext = 0, mT = 0, MORPH = 1.1, fadeC = 1, frames = 0, fpsT0 = 0, quality = 1, drawN = withShapes ? N : SKY, t0 = performance.now() / 1000;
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
    gl.uniform1f(u.uScA, sa[2] * (BIG[SA] ? Math.max(fit, .75) : fit)); gl.uniform1f(u.uScB, sb[2] * (BIG[SB] ? Math.max(fit, .75) : fit));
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
        var fps = 89 / (now - fpsT0); if (fps < 42) { if (dprCap > 1.05) { dprCap = 1; resize(true); } else if (withShapes) { quality -= .25; drawN = SKY + Math.round((N - SKY) * quality); } else quality = 0; }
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
