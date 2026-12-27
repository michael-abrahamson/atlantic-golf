import{Gt as e,It as t,Ut as n,Vt as d,Xt as i,Yt as a,_n as o,dr as s,ur as c,vn as l,xt as u}from"./index-vcQ2cy9l.js";import{r}from"./ground-DX9S7cyx.js";var f=10,p=`
#ifndef GOLF_SURF
#define GOLF_SURF
uniform highp sampler2D uRows; uniform highp sampler2D uProf; uniform float uSurf;
const float PER = ${9 .toFixed(1)};
/** seconds a wave needs from s metres out to the shore line, and the reverse */
float secs(float s) { return 3.415 * (sqrt(max(s, 0.0) + 8.57) - 2.9275); }
float outAt(float x) { float a = max(x, 0.0) / 3.415 + 2.9275; return x > 0.0 ? a * a - 8.57 : 1.714 * x - 0.12 * x * x; }
vec4 shoreRow(float l) { float f = clamp(l / ${4 .toFixed(1)}, 0.0, float(textureSize(uRows, 0).x) - 1.001); int i = int(f); vec4 r = mix(texelFetch(uRows, ivec2(i, 0), 0), texelFetch(uRows, ivec2(i + 1, 0), 0), f - float(i)); r.zw = normalize(r.zw); return r; }
float slant(float l) { return l * 0.0011 + 0.30 * sin(l * 0.0052) + 0.13 * sin(l * 0.0137 + 2.0); }
float when(float id, float l) { return PER * (id + slant(l) + 0.15 * sin(id * 2.1 + l * 0.013) + 0.07 * sin(id * 4.3 - l * 0.031 + 1.0) + 0.018 * sin(l * 0.107 + id * 3.1) + 0.010 * sin(l * 0.236 + id * 1.3)); }
/** sets: a few big ones, then small ones; and humps along each crest */
float power(float id, float l) { float e = 0.60 + 0.30 * sin(id * 1.02 + 0.9) + 0.14 * sin(id * 2.9); return clamp(e * (0.82 + 0.30 * sin(l * 0.0171 + id * 2.4) + 0.15 * sin(l * 0.041 + id * 5.3 + 1.0)), 0.10, 1.05); }
/** a sand bar lies further out where the flight comes in, so waves break beside it */
float breakAt(float a, float l) { float b = (l - 6215.0) / 120.0; return 34.0 + 66.0 * a + 30.0 * exp(-b * b) + 8.0 * sin(l * 0.023 + 0.7) + 4.0 * sin(l * 0.061); }
struct Wave { float s, H, th, tau, a; };
/** s: metres out, H: height, th: place in the profile table, tau: seconds since the crest began to throw, a: power */
Wave wave(float id, float l, float t) {
  Wave w; float X = when(id, l) - t; w.s = outAt(X); w.a = power(id, l); float sb = breakAt(w.a, l), H0 = 2.35 * w.a;
  w.tau = secs(sb) - X + 0.10 * sin(l * 0.9 + id * 7.0) * sin(l * 0.37 + id) + 0.05 * sin(l * 2.3 + id * 3.0);
  w.H = H0 * (0.42 + 0.58 * smoothstep(sb + 95.0, sb + 6.0, w.s)) * smoothstep(${285 .toFixed(1)}, 175.0, w.s) * mix(1.0, 0.30, smoothstep(0.6, 3.6, w.tau)) * smoothstep(0.0, 26.0, w.s);
  w.th = w.tau / (0.52 * sqrt(max(H0, 0.12)));
  // once it is white water every stretch of it runs and sinks at its own pace: lobes, and gaps where little is left
  float br = smoothstep(1.0, 3.2, w.th); if (br > 0.0) { float a = sin(l * 0.19 + id * 5.0 + t * 0.22), b = sin(l * 0.47 + id * 3.0 - t * 0.41 + a), c = sin(l * 1.21 + id * 9.0 + t * 0.7 + 1.5 * b);
    w.s -= br * smoothstep(2.0, 26.0, w.s) * (1.5 * a + 0.9 * b + 0.42 * c + 0.20 * sin(l * 2.6 + id * 4.0 - t * 0.9 + 2.0 * c)); w.H *= 1.0 + br * (0.26 * a + 0.24 * b + 0.16 * c - 0.12); }
  return w;
}
/** seconds after \`tau\` = 0 at which the lip lands */
float landsAfter(float a) { return 0.52 * sqrt(max(2.35 * a, 0.12)); }
/** how high above the sea the wash stands at the beach: each wave runs up the sand and falls back like a thrown ball */
float runHigh(float id, float l) { return 0.22 + 0.62 * power(id, l) + 0.10 * sin(l * 0.21 + id * 1.7) + 0.05 * sin(l * 0.53 + id); }
float runUp(float l, float t) { float n = floor(t / PER - slant(l)), R = 0.03; for (float k = 1.0; k > -2.5; k--) { float a = t - when(n + k, l) + 1.5, D = 14.0; if (a > 0.0 && a < D) R = max(R, runHigh(n + k, l) * 4.0 * a / D * (1.0 - a / D)); } return R; }
/** how wet the sand is at height y, 0..1: soaked up to the last high mark, then drying */
float wetSand(float l, float y, float t) { float n = floor(t / PER - slant(l)), w = 0.0; for (float k = 1.0; k > -4.5; k--) { float a = t - when(n + k, l) + 1.5, D = 14.0, top = runHigh(n + k, l) * (a < D * 0.5 ? max(0.0, 4.0 * a / D * (1.0 - a / D)) : 1.0); if (a > 0.0) w = max(w, smoothstep(top + 0.025, top - 0.05, y) * (1.0 - smoothstep(7.0, 52.0, a) * 0.75)); } return w; }
#endif
`,m=`
${p}
uniform highp sampler2D uNoise;
vec4 prof(float th, int c) { float f = clamp((th + 4.0) * 8.0, 0.0, ${72 .toFixed(1)} - 0.001); int r = int(f); return mix(texelFetch(uProf, ivec2(c, r), 0), texelFetch(uProf, ivec2(c, r + 1), 0), f - float(r)); }
/** the water's own swell away from the breakers; the open sea uses the same */
float wide(Wave w) { return mix(w.H, max(w.H, 1.5), smoothstep(0.0, -2.5, w.th)); }
/** out: metres out, height. o: length along the surface from the crest, thickness, x over height, tau */
vec2 tableAt(Wave w, int c, float l, float t, out vec4 o) {
  vec4 p = prof(w.th, c); float W = max(wide(w), 0.55 * smoothstep(1.0, 2.0, w.th)); o = vec4(p.z * W, p.w * W, p.x, w.tau); vec2 q = vec2(w.s - p.x * W, p.y * w.H);
  // the crashed water tumbles: lumps that roll over the front
  float rough = smoothstep(0.95, 1.5, w.th) * smoothstep(-1.6, 0.4, p.x) * smoothstep(3.0, 2.0, p.x);
  if (rough > 0.0) { vec2 u = vec2(l, w.s * 0.35 - p.z * W * 0.8 + t * 1.3); // round heads with creases between them, as cloud and cauliflower have
    float n = abs(textureLod(uNoise, u * 0.051, 3.5).b - 0.5) * 0.65 + abs(textureLod(uNoise, u * 0.13 + 0.3, 3.0).r - 0.5) * 0.8 + abs(textureLod(uNoise, u * 0.31 + 0.7, 2.5).g - 0.5) * 0.6; n = 0.55 * tanh(n * 1.9) - 0.26; q += vec2(-0.9 * n, n) * rough * w.H * 0.72; }
  return q;
}
/** column 0..128: table, then flat. n: the wave in front (nearer the beach) */
vec2 surfAt(Wave w, Wave n, float col, float l, float t, out vec4 o) {
  if (col < ${111.5.toFixed(1)}) return tableAt(w, int(col + 0.5), l, t, o);
  vec4 a, b; vec2 p = tableAt(w, 111, l, t, a), q = tableAt(n, 0, l, t, b); float k = (col - ${111 .toFixed(1)}) / ${17 .toFixed(1)};
  q.x = min(q.x, p.x); o = vec4(mix(a.x, w.s - n.s + b.x, k), 9.0, 6.0, w.tau); return mix(p, q, k);
}`,h=[80,200,500,1300,1e9],g=40,_=[64,32,16,8,4],v=[128,64,32,16,8],y={head:`
attribute vec3 aChunk; uniform vec4 uCamS; varying vec3 vP; varying vec2 vQ; varying vec3 vN, vAlong; varying vec4 vFoam, vTrail, vLast; varying vec3 vShore; varying float vFilm;
${m}`,body:`
  float t = uSurf, LV = aChunk.y, l = aChunk.x + position.x * ${g.toFixed(1)}, id, col = position.z, stepL = ${g.toFixed(1)} / ${_[0].toFixed(1)} * exp2(LV);
  { // slide to the coarser level's points before it takes over, as the land does
    float d = length(vec3(l - uCamS.x, uCamS.y, uCamS.z)), far = LV < 0.5 ? ${h[0].toFixed(1)} : LV < 1.5 ? ${h[1].toFixed(1)} : LV < 2.5 ? ${h[2].toFixed(1)} : LV < 3.5 ? ${h[3].toFixed(1)} : 1e9, k = clamp((d / far - 0.72) / 0.25, 0.0, 1.0), n = position.x * ${g.toFixed(1)} / stepL;
    l -= mod(floor(n + 0.5), 2.0) * k * stepL; float cs = exp2(LV); col -= mod(floor(col / cs + 0.5), 2.0) * k * cs; }
  id = floor(t / PER - slant(aChunk.x + ${(g/2).toFixed(1)})) - 3.0 + aChunk.z;
  // between two table columns the surface is a straight line
  vec4 o, o1; Wave w = wave(id, l, t), nx = wave(id - 1.0, l, t); vec2 q = surfMix(w, nx, col, l, t, o); float e = max(0.35, stepL * 0.5), dc = max(1.0, exp2(LV) * 0.5);
  vec2 ql = surfMix(wave(id, l + e, t), wave(id - 1.0, l + e, t), col, l + e, t, o1), qc = surfMix(w, nx, min(col + dc, ${128 .toFixed(1)}), l, t, o1), qb = surfMix(w, nx, max(col - dc, 0.0), l, t, o1);
  vec4 row = shoreRow(l); vec2 out_ = row.zw, along = vec2(out_.y, -out_.x); float s = clamp(q.x, ${(-46).toFixed(1)}, ${285 .toFixed(1)}); bool clip = s != q.x; if (clip) q.y = 0.0;
  vec2 p = row.xy + out_ * s; float open_ = uSea * smoothstep(150.0, 255.0, s); vec3 sea = open_ > 0.0 ? ocean(p, length(vec3(p.x, 0.0, p.y) - uCam.xyz), s) * open_ : vec3(0.0); float hs = swell(p, s), y = q.y + hs * (1.0 - open_) + sea.y, g = s < 60.0 ? groundH(p) : -3.0;
  // surface direction across and along the shore
  vec3 across = vec3((qc.x - qb.x) * out_.x, qc.y - qb.y, (qc.x - qb.x) * out_.y), al = vec3(along.x * e + (ql.x - q.x) * out_.x, ql.y - q.y, along.y * e + (ql.x - q.x) * out_.y);
  vec3 N = cross(al, across); if (dot(N, N) < 1e-8 || clip) N = vec3(0.0, 1.0, 0.0); N = normalize(N);
  // the wash: a thin sheet over the sand, highest at the sea's edge
  float R = 0.0; vFilm = 1.0;
  if (s < 60.0) { R = runUp(l, t); float up = clamp(g / R, -1.0, 1.4), film = 0.26 * R * (up < 0.0 ? 1.0 : (1.0 - up) * (1.0 - up) * step(up, 1.0)); float sheet = max(g, 0.0) + film * smoothstep(34.0, 8.0, s); vFilm = g > 0.0 ? (R - g) / R : 1.0; float m = smoothstep(26.0, 6.0, s); y = max(y * smoothstep(-2.0, 14.0, s), sheet); if (g > R) y = g - 0.06 - (g - R) * 0.2; N = normalize(mix(N, vec3(0.0, 1.0, 0.0), m)); }
  // white water: what the crash throws up, what the front pushes, what every wave leaves behind it
  float x = o.z, own = smoothstep(0.85, 1.35, w.th), speed = 0.5856 * sqrt(max(w.s, 0.0) + 8.57), foam = 0.0, Hs = max(w.H, 0.3);
  foam = smoothstep(-0.5, 0.0, w.th) * smoothstep(1.6, 0.9, w.th) * (0.62 * smoothstep(-0.55, -0.05, x) * smoothstep(0.30 + max(w.th, 0.0) * 1.9, 0.05 + max(w.th, 0.0) * 1.1, x) * smoothstep(0.62, 0.9, q.y / max(w.H, 0.1) + max(w.th, 0.0)));
  // metres behind each of the last three fronts that ran over this spot, and how far broken each was here; the pixels make the torn foam of it
  speed = max(speed, 2.0); { Wave f = nx, h = wave(id - 2.0, l, t); vec3 d = s - vec3(w.s, f.s, h.s), was = vec3(w.th, f.th, h.th) - max(d, 0.0) / speed / vec3(landsAfter(w.a), landsAfter(f.a), landsAfter(h.a));
    if (x < 6.0) d.x = x > 0.0 ? -x * 0.85 : -x * max(wide(w), 0.55 * smoothstep(1.0, 2.0, w.th)); vTrail = vec4(d.x, was.x, d.y, was.y); vLast = vec4(d.z, was.z, own * smoothstep(-5.0, -1.6, x) * smoothstep(5.0, 3.2, x), speed); }
  float wash = smoothstep(24.0, 6.0, s); foam = max(foam * (1.0 - wash * 0.4), wash * (0.22 + 0.45 * smoothstep(0.35, 0.02, vFilm)));
  vFoam = vec4(foam, w.th, o.y, w.H); vN = N; vAlong = vec3(along.x, l, along.y); vShore = vec3(out_, s);
  float rest = mix(s, w.s - o.x, smoothstep(5.0, 2.8, x) * smoothstep(-5.0, -2.0, x)); vQ = row.xy + out_ * (s < 14.0 ? s : mix(s, rest, smoothstep(14.0, 24.0, s)));
  p += sea.xz; vec3 transformed = vec3(p.x, y, p.y); vP = transformed; transformed.y -= curveDrop(length(p - uCam.xz)); vec3 objectNormal = N;`,mix:`
vec2 surfMix(Wave w, Wave n, float col, float l, float t, out vec4 o) { float f = fract(col); vec2 a = surfAt(w, n, floor(col), l, t, o); if (f < 0.001) return a; vec4 o2; vec2 b = surfAt(w, n, floor(col) + 1.0, l, t, o2); o = mix(o, o2, f); return mix(a, b, f); }`},b=e=>e*.0011+.3*Math.sin(e*.0052)+.13*Math.sin(e*.0137+2),x=(e,t,n)=>{let d=9*(e+b(t)+.15*Math.sin(e*2.1+t*.013)+.07*Math.sin(e*4.3-t*.031+1))-n,i=d/3.415+2.9275;return d>0?i*i-8.57:1.714*d-.12*d*d},S=new u,C=new c,w=class{group=new e;cam=new s;sets=[];boxes=[];fr=new n;pv=new o;count=[0,0,0,0,0];constructor(e){let n=Math.floor(r().length/g),o=r().rows;for(let e=0;e<n;e++){let t=new u;for(let n=e*g;n<=(e+1)*g;n+=4){let e=Math.min(o.length/4-1,n/4)*4;for(let n of[-46,285])t.expandByPoint(new c(o[e]+o[e+2]*n,0,o[e+1]+o[e+3]*n))}t.min.y=-1.2,t.max.y=4,t.expandByScalar(1),this.boxes.push(t)}for(let o=0;o<5;o++){let s=new i,c=[],u=[],r=_[o],p=1<<o,m=v[o]+1;for(let e=0;e<=r;e++)for(let t=0;t<m;t++)if(c.push(e/r,0,t*p),e<r&&t<v[o]){let n=e*m+t;u.push(n,n+m,n+1,n+1,n+m,n+m+1)}s.setAttribute(`position`,new d(c,3)),s.setAttribute(`normal`,new d(new Float32Array(c.length),3)),s.setIndex(u);let h=new a(new Float32Array(n*f*3),3);h.setUsage(t),s.setAttribute(`aChunk`,h),s.instanceCount=0;let g=new l(s,e(o+1));g.frustumCulled=!1,g.renderOrder=3,g.receiveShadow=!0,g.matrixAutoUpdate=!1,this.group.add(g),this.sets.push({m:g,a:h})}}update(e,t,n,d,i){let a=e.matrixWorld.elements[13];this.cam.set(t[0],Math.max(0,t[1]-200,-t[1]),Math.max(0,a),0),this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth),this.count.fill(0),this.boxes.forEach((e,a)=>{if(n&&!this.fr.intersectsBox(e))return;let o=Math.hypot(Math.max(a*g-t[0],0,t[0]-(a+1)*g),this.cam.y,this.cam.z),s=0;for(;o>=h[s];)s++;d&&(s=d-1);let c=r().rows,l=a*g,u=l+g,p=Math.floor(i/9-b(l+g/2))-3,m=x(p-1,l,i),_=x(p-1,u,i);for(let e=0;e<f;e++){let t=x(p+e,l,i),d=x(p+e,u,i),a=Math.min(m,_)-24,o=Math.max(t,d)+24;if(m=t,_=d,!(o<-46||a>285)){if(n&&s<3){S.makeEmpty();for(let e of[l,u]){let t=Math.min(c.length/4-1,Math.round(e/4))*4;for(let e of[Math.max(a,-46),Math.min(o,285)])S.expandByPoint(C.set(c[t]+c[t+2]*e,0,c[t+1]+c[t+3]*e))}if(S.min.y=-3,S.max.y=5,S.expandByScalar(3),!this.fr.intersectsBox(S))continue}this.sets[s].a.setXYZ(this.count[s]++,l,s,e)}}}),this.sets.forEach(({m:e,a:t},n)=>{let d=this.count[n];e.geometry.instanceCount=d,e.visible=d>0,d&&(t.clearUpdateRanges(),t.addUpdateRange(0,d*3),t.needsUpdate=!0)})}};export{w as n,y as r,p as t};