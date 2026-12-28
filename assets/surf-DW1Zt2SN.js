import{Ii as e,Jr as t,Li as n,N as r,Tr as i,Xn as p,br as o,hr as s,ma as c,qr as l,vr as u,wr as d,xr as f}from"./index-DAe3L_kB.js";import{a}from"./ground-Br-JVkE-.js";var m=e=>e.toFixed(4),h=()=>{let e=c.height,t=c.far;return`
fn sBil(t: texture_2d<f32>, uv: vec2f) -> f32 { let n = f32(textureDimensions(t).x); let u = clamp(uv * n - 0.5, vec2f(0.0), vec2f(n - 1.001)); let i = vec2i(u); let f = u - vec2f(i);
  return mix(mix(textureLoad(t, i, 0).r, textureLoad(t, i + vec2i(1, 0), 0).r, f.x), mix(textureLoad(t, i + vec2i(0, 1), 0).r, textureLoad(t, i + vec2i(1, 1), 0).r, f.x), f.y); }
fn sGroundH(hn: texture_2d<f32>, hf: texture_2d<f32>, p: vec2f) -> f32 { let NB = vec3f(${m(e.x0)}, ${m(e.z0)}, ${m(e.size)}); let FB = vec3f(${m(t.x0)}, ${m(t.z0)}, ${m(t.size)});
  let e2 = min(p - NB.xy, NB.xy + NB.z - p); let e = min(e2.x, e2.y); if (e > 6.0) { return sBil(hn, (p - NB.xy) / NB.z); } let f = sBil(hf, (p - FB.xy) / FB.z); if (e <= 0.0) { return f; } return mix(f, sBil(hn, (p - NB.xy) / NB.z), e / 6.0); }
fn sCurveDrop(d_: f32) -> f32 { let d = max(0.0, d_ - 1500.0); return d * d * 6.828e-8; }
`},g=1024,_=10,v=`
const PER = ${9 .toFixed(1)};
/** seconds a wave needs from s metres out to the shore line, and the reverse */
fn secs(s: f32) -> f32 { return 3.415 * (sqrt(max(s, 0.0) + 8.57) - 2.9275); }
fn outAt(x: f32) -> f32 { let a = max(x, 0.0) / 3.415 + 2.9275; return select(1.714 * x - 0.12 * x * x, a * a - 8.57, x > 0.0); }
fn shoreRow(rows: texture_2d<f32>, l: f32) -> vec4f { let f = clamp(l / ${4 .toFixed(1)}, 0.0, f32(textureDimensions(rows).x) - 1.001); let i = i32(f); let r = mix(textureLoad(rows, vec2i(i, 0), 0), textureLoad(rows, vec2i(i + 1, 0), 0), f - f32(i)); return vec4f(r.xy, normalize(r.zw)); }
fn slant(l: f32) -> f32 { return l * 0.0011 + 0.30 * sin(l * 0.0052) + 0.13 * sin(l * 0.0137 + 2.0); }
fn when_(id: f32, l: f32) -> f32 { return PER * (id + slant(l) + 0.15 * sin(id * 2.1 + l * 0.013) + 0.07 * sin(id * 4.3 - l * 0.031 + 1.0) + 0.018 * sin(l * 0.107 + id * 3.1) + 0.010 * sin(l * 0.236 + id * 1.3)); }
/** sets: a few big ones, then small ones; and humps along each crest */
fn power(id: f32, l: f32) -> f32 { let e = 0.60 + 0.30 * sin(id * 1.02 + 0.9) + 0.14 * sin(id * 2.9); return clamp(e * (0.82 + 0.30 * sin(l * 0.0171 + id * 2.4) + 0.15 * sin(l * 0.041 + id * 5.3 + 1.0)), 0.10, 1.05); }
/** a sand bar lies further out where the flight comes in, so waves break beside it */
fn breakAt(a: f32, l: f32) -> f32 { let b = (l - 6215.0) / 120.0; return 34.0 + 66.0 * a + 30.0 * exp(-b * b) + 8.0 * sin(l * 0.023 + 0.7) + 4.0 * sin(l * 0.061); }
/** s: metres out, H: height, th: place in the profile table, tau: seconds since the crest began to throw, a: power */
struct Wave { s: f32, H: f32, th: f32, tau: f32, a: f32 };
fn wave(id: f32, l: f32, t: f32) -> Wave {
  var w: Wave; let X = when_(id, l) - t; w.s = outAt(X); w.a = power(id, l); let sb = breakAt(w.a, l); let H0 = 2.35 * w.a;
  w.tau = secs(sb) - X + 0.055 * sin(l * 0.61 + id * 7.0) * sin(l * 0.37 + id) + 0.018 * sin(l * 2.3 + id * 3.0);
  w.H = H0 * (0.42 + 0.58 * smoothstep(sb + 95.0, sb + 6.0, w.s)) * smoothstep(${285 .toFixed(1)}, 175.0, w.s) * mix(1.0, 0.30, smoothstep(0.6, 3.6, w.tau)) * smoothstep(0.0, 26.0, w.s);
  w.th = w.tau / (0.52 * sqrt(max(H0, 0.12)));
  // once it is white water every stretch of it runs and sinks at its own pace: lobes, and gaps where little is left
  let br = smoothstep(1.0, 3.2, w.th); if (br > 0.0) { let a = sin(l * 0.19 + id * 5.0 + t * 0.22); let b = sin(l * 0.47 + id * 3.0 - t * 0.41 + a); let c = sin(l * 1.21 + id * 9.0 + t * 0.7 + 1.5 * b);
    w.s -= br * smoothstep(2.0, 26.0, w.s) * (1.5 * a + 0.9 * b + 0.42 * c + 0.20 * sin(l * 2.6 + id * 4.0 - t * 0.9 + 2.0 * c)); w.H *= 1.0 + br * (0.26 * a + 0.24 * b + 0.16 * c - 0.12); }
  return w;
}
/** seconds after tau = 0 at which the lip lands */
fn landsAfter(a: f32) -> f32 { return 0.52 * sqrt(max(2.35 * a, 0.12)); }
/** how high above the sea the wash stands at the beach: each wave runs up the sand and falls back like a thrown ball */
fn runHigh(id: f32, l: f32) -> f32 { return 0.22 + 0.62 * power(id, l) + 0.10 * sin(l * 0.21 + id * 1.7) + 0.05 * sin(l * 0.53 + id); }
fn runUp(l: f32, t: f32) -> f32 { let n = floor(t / PER - slant(l)); var R = 0.03; for (var k = 1.0; k > -2.5; k -= 1.0) { let a = t - when_(n + k, l) + 1.5; let D = 14.0; if (a > 0.0 && a < D) { R = max(R, runHigh(n + k, l) * 4.0 * a / D * (1.0 - a / D)); } } return R; }
/** how wet the sand is at height y, 0..1: soaked up to the last high mark, then drying */
fn wetSand(l: f32, y: f32, t: f32) -> f32 { let n = floor(t / PER - slant(l)); var w = 0.0; for (var k = 1.0; k > -4.5; k -= 1.0) { let a = t - when_(n + k, l) + 1.5; let D = 14.0; let top = runHigh(n + k, l) * select(1.0, max(0.0, 4.0 * a / D * (1.0 - a / D)), a < D * 0.5); if (a > 0.0) { w = max(w, smoothstep(top + 0.025, top - 0.05, y) * (1.0 - smoothstep(7.0, 52.0, a) * 0.75)); } } return w; }
`,y=`
fn hash3(i: vec3i) -> f32 { var v = vec3u(i) * vec3u(1664525u, 747796405u, 2891336453u); var h = v.x ^ (v.y >> 3u) ^ (v.z << 5u); h = (h ^ (h >> 15u)) * 2246822519u; h = (h ^ (h >> 13u)) * 3266489917u; return f32((h ^ (h >> 16u)) >> 8u) / 16777216.0; }
fn lump3(p: vec3f) -> f32 { let i = vec3i(floor(p)); let f = fract(p); let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let n = mix(mix(mix(hash3(i), hash3(i + vec3i(1, 0, 0)), u.x), mix(hash3(i + vec3i(0, 1, 0)), hash3(i + vec3i(1, 1, 0)), u.x), u.y), mix(mix(hash3(i + vec3i(0, 0, 1)), hash3(i + vec3i(1, 0, 1)), u.x), mix(hash3(i + vec3i(0, 1, 1)), hash3(i + vec3i(1, 1, 1)), u.x), u.y), u.z); return abs(2.0 * n - 1.0); }
fn boilAt(p: vec2f, t: f32, sizes: f32) -> f32 { let w = p + vec2f(sin(p.y * 0.9 + t), sin(p.x * 0.7 - t * 0.6)) * 0.35; var o = 0.0;
  for (var i = 0; i < 4; i++) { var q = vec4f(w * 0.36, t * 0.35, 0.46); if (i == 1) { q = vec4f(w.yx * 0.83 + 7.0, t * 0.6, 0.28); } if (i == 2) { q = vec4f(w * 1.9 + 3.0, t * 0.9, 0.16 * clamp(sizes - 1.0, 0.0, 1.0)); } if (i == 3) { q = vec4f(w.yx * 4.1, t * 1.3, 0.10 * clamp(sizes - 2.0, 0.0, 1.0)); }
    if (q.w > 0.0) { o += q.w * lump3(q.xyz); } } return o; }`,b=`
${v}
fn prof(tp: texture_2d<f32>, th: f32, c: i32) -> vec4f { let f = clamp((th + 4.0) * 8.0, 0.0, ${72 .toFixed(1)} - 0.001); let r = i32(f); return mix(textureLoad(tp, vec2i(c, r), 0), textureLoad(tp, vec2i(c, r + 1), 0), f - f32(r)); }
/** the water's own swell away from the breakers; the open sea uses the same */
fn wide(w: Wave) -> f32 { return mix(w.H, max(w.H, 1.5), smoothstep(0.0, -2.5, w.th)); }
/** q: metres out, height. o: length along the surface from the crest, thickness, x over height, tau */
struct Sheet { q: vec2f, o: vec4f, b: vec3f };
${y}
fn tableAt(tp: texture_2d<f32>, tn: texture_2d<f32>, sn: sampler, w: Wave, c: i32, l: f32, t: f32, fine: f32) -> Sheet {
  let p = prof(tp, w.th, c); let W = max(wide(w), 0.55 * smoothstep(1.0, 2.0, w.th)); var r: Sheet; r.o = vec4f(p.z * W, p.w * W, p.x, w.tau); r.q = vec2f(w.s - p.x * W, p.y * w.H);
  // the crashed water tumbles: lumps that roll over the front
  let rough = smoothstep(1.02, 1.9, w.th) * smoothstep(-3.2, 0.2, p.x) * smoothstep(3.0, 2.0, p.x); let u = vec2f(l, w.s * 0.35 - p.z * W * 0.9 + t * 1.6); r.b = vec3f(u.y, 0.3, rough);
  if (rough > 0.0) { let n = boilAt(u, t, fine); let front = smoothstep(-0.6, 1.3, p.x); r.b.y = n; r.q += vec2f(-0.9 * front, 1.0 - 0.35 * front) * (n - 0.30) * rough * (0.75 * w.H + 0.12); }
  // where the lip lands the water jumps up and piles in heaps
  let land = smoothstep(0.86, 1.08, w.th) * smoothstep(1.9, 1.25, w.th) * exp(-pow((p.x - 1.85) / 0.55, 2.0)) * smoothstep(0.30, 0.05, p.y); if (land > 0.01) { let n = boilAt(vec2f(l, t * 2.2 + p.x * W) * 1.6, t, fine); r.q.y += land * w.H * (0.10 + 0.62 * n); r.b.y = max(r.b.y, n); r.b.z = max(r.b.z, land); }
  return r;
}
/** column 0..128: table, then flat; between two columns a straight line. n: the wave in front (nearer the beach). Loops with one call each: the driver copies every call in place, and all those copies took it 11 to 15 s to build */
fn surfMix(tp: texture_2d<f32>, tn: texture_2d<f32>, sn: sampler, w: Wave, n: Wave, col: f32, l: f32, t: f32, fine: f32) -> Sheet {
  let f = fract(col); var R: array<Sheet, 2>; var P: Sheet;
  for (var j = 0; j < 4; j++) { let side = j >> 1; let c = floor(col) + f32(side); if (side == 1 && f < 0.001) { break; } let flat_ = c >= ${111.5.toFixed(1)}; let front = (j & 1) == 1; if (front && !flat_) { continue; }
    var ww = w; if (front) { ww = n; } var at_ = i32(c + 0.5); if (flat_) { at_ = select(111, 0, front); }
    var q = tableAt(tp, tn, sn, ww, at_, l, t, fine); if (!flat_) { R[side] = q; continue; } if (!front) { P = q; continue; }
    let k = (c - ${111 .toFixed(1)}) / ${17 .toFixed(1)}; q.q.x = min(q.q.x, P.q.x); R[side] = Sheet(mix(P.q, q.q, k), vec4f(mix(P.o.x, w.s - n.s + q.o.x, k), 9.0, 6.0, w.tau), vec3f(0.0, 0.3, 0.0)); }
  if (f < 0.001) { return R[0]; } return Sheet(mix(R[0].q, R[1].q, f), mix(R[0].o, R[1].o, f), mix(R[0].b, R[1].b, f)); }`,x=[80,200,500,1300,3200,1e9],S=[5.5,2,1],C=40,w=[256,128,64,32,16,8],T=[128,64,32,16,8,8],E={attributes:{aChunk:`vec4f`},varyings:{vP:`vec3f`,vQ:`vec2f`,vN:`vec3f`,vAlong:`vec3f`,vFoam:`vec4f`,vTrail:`vec4f`,vLast:`vec4f`,vShore:`vec3f`,vFilm:`f32`,vBoil:`vec3f`},lib:[b],body:D(4),place:D(1)};function D(e){return`
  let t = uSurf; let LV = aChunk.y; let rise = array<f32, 6>(${x.map(e=>e.toFixed(1)).join(`, `)}); var u = position0.x * ${C.toFixed(1)}; var col = position0.z; let dist = length(vec3f(aChunk.x + u - uCamS.x, uCamS.y, uCamS.z));
  // slide to the coarser levels' points before they take over, as the land does; two of them, for the next chunk may lie two levels on
  for (var i = 0; i < 2; i++) { let v = i32(LV) + i; let k = clamp((dist * aChunk.w / rise[min(v, 5)] - 0.72) / 0.25, 0.0, 1.0); if (k <= 0.0) { break; } let cs = f32(1 << u32(v)); let st = ${(C/w[0]).toFixed(6)} * cs; let n = floor(u / st + 0.5); let m = select(floor(col / cs + 0.5), 0.0, v > 3); u -= (n - 2.0 * floor(n * 0.5)) * k * st; col -= (m - 2.0 * floor(m * 0.5)) * k * cs; }
  let l = aChunk.x + u; var LK = 0.0; for (var i = 0; i < 4; i++) { LK += clamp((dist / rise[i] - 0.72) / 0.25, 0.0, 1.0); } // how fine the lumps are and how closely the slopes are looked at goes by distance alone
  let fine = 3.0 - LK; let id = floor(t / PER - slant(aChunk.x + ${(C/2).toFixed(1)})) - 3.0 + aChunk.z;
  // between two table columns the surface is a straight line
  let w = wave(id, l, t); let nx = wave(id - 1.0, l, t); let e = max(0.10, 0.09375 * exp2(LK)); let dc = max(1.0, exp2(LK) * 0.5);
  // the point itself, one a step along the shore, one a column on, one a column back
  var four: array<Sheet, 4>; for (var i = 0; i < ${e}; i++) { var a = w; var b = nx; var cc = col; var ll = l; if (i == 1) { ll = l + e; a = wave(id, ll, t); b = wave(id - 1.0, ll, t); } if (i == 2) { cc = min(col + dc, ${128 .toFixed(1)}); } if (i == 3) { cc = max(col - dc, 0.0); } four[i] = surfMix(uProf, uNoise, uNoise_s, a, b, cc, ll, t, fine); }
  let S0 = four[0]; var q = S0.q; vBoil = S0.b; let o = S0.o; let ql = four[1].q; let qc = four[2].q; let qb = four[3].q;
  let row = shoreRow(uRows, l); let out_ = row.zw; let along = vec2f(out_.y, -out_.x); let under = step(${127.5.toFixed(1)}, position0.z); /* the last column goes a little under the wave in front, whose points stand elsewhere: no gap */ q.x -= 0.5 * under; let s = clamp(q.x, ${(-46).toFixed(1)}, ${285 .toFixed(1)}); let clip = s != q.x; if (clip) { q.y = 0.0; }
  var p = row.xy + out_ * s; let open_ = uSea * smoothstep(150.0, 255.0, s); var sea = vec3f(0.0); if (open_ > 0.0) { sea = oceanAt(uDisp, uDisp_s, p, length(vec3f(p.x, 0.0, p.y) - uCam.xyz), s) * open_; } let hs = swell(uWaves, uWaves_s, p, s, uTime); var y = q.y - 0.03 * under + hs * (1.0 - open_) + sea.y; var g = -3.0; if (s < 60.0) { g = sGroundH(uHN, uHF, p); }
  // surface direction across and along the shore
  let across = vec3f((qc.x - qb.x) * out_.x, qc.y - qb.y, (qc.x - qb.x) * out_.y); let al = vec3f(along.x * e + (ql.x - q.x - 0.5 * under) * out_.x, ql.y - q.y, along.y * e + (ql.x - q.x - 0.5 * under) * out_.y);
  var N = cross(al, across); if (dot(N, N) < 1e-8 || clip) { N = vec3f(0.0, 1.0, 0.0); } N = normalize(N);
  // the wash: a thin sheet over the sand, highest at the sea's edge
  var R = 0.0; vFilm = 1.0;
  if (s < 60.0) { R = runUp(l, t); let up = clamp(g / R, -1.0, 1.4); let film = 0.26 * R * select((1.0 - up) * (1.0 - up) * step(up, 1.0), 1.0, up < 0.0); let sheet = max(g, 0.0) + film * smoothstep(34.0, 8.0, s); vFilm = select(1.0, (R - g) / R, g > 0.0); let m = smoothstep(26.0, 6.0, s); y = max(y * smoothstep(-2.0, 14.0, s), sheet); if (g > R) { y = g - 0.06 - (g - R) * 0.2; } N = normalize(mix(N, vec3f(0.0, 1.0, 0.0), m)); }
  // white water: what the crash throws up, what the front pushes, what every wave leaves behind it
  let x = o.z; let own = smoothstep(0.85, 1.35, w.th); var speed = 0.5856 * sqrt(max(w.s, 0.0) + 8.57);
  var foam = smoothstep(-0.5, 0.0, w.th) * smoothstep(1.6, 0.9, w.th) * (0.62 * smoothstep(-0.55, -0.05, x) * smoothstep(0.30 + max(w.th, 0.0) * 1.9, 0.05 + max(w.th, 0.0) * 1.1, x) * smoothstep(0.62, 0.9, q.y / max(w.H, 0.1) + max(w.th, 0.0)));
  // metres behind each of the last three fronts that ran over this spot, and how far broken each was here; the pixels make the torn foam of it
  speed = max(speed, 2.0); { let f = nx; let h = wave(id - 2.0, l, t); var d = s - vec3f(w.s, f.s, h.s); let was = vec3f(w.th, f.th, h.th) - max(d, vec3f(0.0)) / speed / vec3f(landsAfter(w.a), landsAfter(f.a), landsAfter(h.a));
    if (x < 6.0) { d.x = select(-x * max(wide(w), 0.55 * smoothstep(1.0, 2.0, w.th)), -x * 0.85, x > 0.0); } vTrail = vec4f(d.x, was.x, d.y, was.y); vLast = vec4f(d.z, was.z, max(own * smoothstep(-5.0, -1.6, x) * smoothstep(5.0, 3.2, x), S0.b.z * step(0.86, w.th)), speed); }
  let wash = smoothstep(24.0, 6.0, s); foam = max(foam * (1.0 - wash * 0.4), wash * (0.22 + 0.45 * smoothstep(0.35, 0.02, vFilm)));
  vFoam = vec4f(foam, w.th, o.y, w.H); vN = N; vAlong = vec3f(along.x, l, along.y); vShore = vec3f(out_, s);
  vQ = row.xy + out_ * s; // the water stays where it is while the wave runs through it: on the steep face its ripples are drawn long by themselves
  p += sea.xz; vP = vec3f(p.x, y, p.y); V.position = vP; V.position.y -= sCurveDrop(length(p - uCam.xz)); V.normal = N;`}var O=e=>e*.0011+.3*Math.sin(e*.0052)+.13*Math.sin(e*.0137+2),k=(e,t,n)=>{let r=9*(e+O(t)+.15*Math.sin(e*2.1+t*.013)+.07*Math.sin(e*4.3-t*.031+1))-n,i=r/3.415+2.9275;return r>0?i*i-8.57:1.714*r-.12*r*r},A=new p,j=new e,M=class{group=new f;cam=new n;sets=[];boxes=[];inView=!0;fr=new o;pv=new l;count=[0,0,0,0,0,0];near=[];once=!1;direct=!1;constructor(n,r){let o=Math.floor(a().length/C),c=a().rows;for(let t=0;t<o;t++){let n=new p;for(let r=t*C;r<=(t+1)*C;r+=4){let t=Math.min(c.length/4-1,r/4)*4;for(let r of[-46,285])n.expandByPoint(new e(c[t]+c[t+2]*r,0,c[t+1]+c[t+3]*r))}n.min.y=-1.2,n.max.y=4,n.expandByScalar(1),this.boxes.push(n)}for(let e=0;e<6;e++){let p=new i,c=[],l=[],f=w[e],a=128/T[e],m=T[e]+1;for(let t=0;t<=f;t++)for(let n=0;n<m;n++)if(c.push(t/f,0,n*a),t<f&&n<T[e]){let e=t*m+n;l.push(e,e+m,e+1,e+1,e+m,e+m+1)}p.setAttribute(`position`,new u(c,3)),p.setAttribute(`normal`,new u(new Float32Array(c.length),3)),p.setIndex(l);let h=new d(new Float32Array(o*_*4),4);h.setUsage(s),p.setAttribute(`aChunk`,h),p.instanceCount=0;let g=new t(p,n(e+1));if(g.frustumCulled=!1,g.renderOrder=3,g.receiveShadow=!0,g.matrixAutoUpdate=!1,this.group.add(g),this.sets.push({m:g,a:h}),r){let e=new t(p,r);e.frustumCulled=!1,e.renderOrder=3,e.receiveShadow=!0,e.matrixAutoUpdate=!1,this.group.add(e),this.near.push(e)}}}update(e,t,n,i,p){let o=e.matrixWorld.elements[13];this.cam.set(t[0],Math.max(0,t[1]-200,-t[1]),Math.max(0,o),0),this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth),this.count.fill(0);let s=t[1]>-50;this.inView=!n||s;let c=a().rows,l=e=>{let n=1e9;for(let r of[-300,-150,0,150,300])n=Math.min(n,k(e,t[0]+r,p));return n},u=(e,t,n)=>{let r=Math.min(1,Math.max(0,(t-e)/(t-n)));return r*r*(3-2*r)},d=S[2]+.6*Math.min(1,Math.max(0,(t[1]-20)/60))+4.5*Math.min(1,Math.max(0,(-60-t[1])/190)),f=e=>{let t=S[0]+(S[1]-S[0])*u(l(e),175,145);return t+(d-t)*u(l(e-1),45,25)},m=new Map;this.boxes.forEach((e,l)=>{if(this.inView||(A.copy(e),A.max.y=Math.max(4,o),this.fr.intersectsBox(A)&&!r(A)&&(this.inView=!0)),n&&(!this.fr.intersectsBox(e)||!s&&r(e)))return;let u=Math.hypot(Math.max(l*C-t[0],0,t[0]-(l+1)*C),this.cam.y,this.cam.z),d=l*C,a=d+C,h=Math.floor(p/9-O(d+C/2))-3,g=k(h-1,d,p),v=k(h-1,a,p);for(let e=0;e<_;e++){let t=k(h+e,d,p),o=k(h+e,a,p),l=Math.min(g,v)-24,_=Math.max(t,o)+24;if(g=t,v=o,_<-46||l>285)continue;let y=m.get(h+e);y===void 0&&m.set(h+e,y=f(h+e));let b=0;for(;u*y>=x[b];)b++;if(i&&(b=i-1),n){A.makeEmpty();for(let e of[d,a]){let t=Math.min(c.length/4-1,Math.round(e/4))*4;for(let e of[Math.max(l,-46),Math.min(_,285)])A.expandByPoint(j.set(c[t]+c[t+2]*e,0,c[t+1]+c[t+3]*e))}if(A.expandByScalar(3),A.min.y=-4,A.max.y=4.5,!this.fr.intersectsBox(A)||!s&&r(A))continue}this.sets[b].a.setXYZW(this.count[b]++,d,b,e,y)}}),this.sets.forEach(({m:e,a:n},r)=>{let i=this.count[r];e.geometry.instanceCount=i,this.once=this.near.length>0&&!this.direct&&t[1]>=-60,e.visible=i>0&&!this.once,this.near[r]&&(this.near[r].visible=i>0&&this.once),i&&(n.clearUpdateRanges(),n.addUpdateRange(0,i*4),n.needsUpdate=!0)})}};export{g as a,E as i,v as n,h as o,M as r,y as t};