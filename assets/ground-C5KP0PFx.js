import{E,En as N,Ft as L,Gn as q,It as i,Jt as a,M as o,Mt as s,On as c,Ot as l,Qn as u,St as d,T,Tn as p,Vn as m,X,Xn as g,Z,_t as v,ar as y,cn as b,cr as e,ct as S,kn as C,kt as w,nn as f,nr as x,qt as D,tn as O,ut as k,vt as A,yt as ee}from"./index-D2i5l849.js";var j=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),M={x0:-3600,z0:-5700,size:9e3,n:512};function t(e,t,n){let r=e.length/4,i=0,a=1e12;for(let o=0;o<r;o+=8){let r=(e[o*4]-t)**2+(e[o*4+1]-n)**2;r<a&&(a=r,i=o)}let o=i;for(let i=0;i<12;i++){let i=j(Math.floor(o),0,r-2),a=o-i,s=t=>e[i*4+t]*(1-a)+e[i*4+4+t]*a,c=((t-s(0))*-s(3)+(n-s(1))*s(2))*-1;o=j(o+j(c/4,-6,6)*.7,0,r-1)}let s=j(Math.floor(o),0,r-2),c=o-s,l=t=>e[s*4+t]*(1-c)+e[s*4+4+t]*c;return[o*4,(t-l(0))*l(2)+(n-l(1))*l(3)]}function P(e,t,n,r,i,a,o){let s=j((a-n)/i*t-.5,0,t-1.001),c=j((o-r)/i*t-.5,0,t-1.001),l=Math.floor(s),u=Math.floor(c),d=s-l,T=c-u,p=u*t+l;return(e[p]*(1-d)+e[p+1]*d)*(1-T)+(e[p+t]*(1-d)+e[p+t+1]*d)*T}var F=globalThis.Float16Array;function I(e,t){return new Promise((n,r)=>{performance.now();let i=new Worker(new URL(new URL(`world.worker-B0iaJeBP.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i.onmessage=e=>{n(e.data.out),i.terminate()},i.onerror=t=>{r(Error(`[world] ${e}: ${t.message}`)),i.terminate()},i.postMessage({kind:e,data:t})})}var n=e({ground:()=>G,groundReady:()=>W}),R=(e,t,n,r,i=!0)=>{let a=new A(e,t,n,p,r);return a.minFilter=a.magFilter=i?D:b,a.needsUpdate=!0,a},z=(e,t)=>{let n=new A(e,t,t,N,l);return n.needsUpdate=!0,n},B=(e,t=8)=>(e.generateMipmaps=!0,e.minFilter=a,e.magFilter=D,e.anisotropy=t,e),V=e=>(e.wrapS=e.wrapT=c,e),H=null,U=null,W=()=>U??=Promise.all([I(`ground`,{world:y,heights:u,farHeights:g}),I(`tiles`,null),I(`lines`,y),I(`home`,{world:y,c:x.c,fill:o().map(e=>({p:e.p}))})]).then(([e,t,n,r])=>{let{x0:i,z0:a,size:o}=y.height,c=o/512;for(let t=0,r=2;t<512;t++)for(let o=0;o<512;o++,r+=4)n[r]=j(P(e.coast,M.n,M.x0,M.z0,M.size,i+(o+.5)*c,a+(t+.5)*c),-2e3,2e3);H=function(e){let{n:t,x0:n,z0:r,size:i}=y.height,a=y.far,o=i/512,c=y.mask.n,u=e=>B(R(new Uint8Array(e.buffer,e.byteOffset,e.length),c,c,m));return{U:{uHN:{value:z(e.near,t)},uHF:{value:z(e.far,a.n)},uSN:{value:R(e.sn,t,t,s)},uSF:{value:R(e.sf,a.n,a.n,s)},uMA:{value:u(x.a)},uMB:{value:u(x.b)},uMC:{value:B(R(e.home,c,c,m))},uLN:{value:R(e.lnh,512,512,s)},uCoast:{value:R(e.cT,M.n,M.n,l)},uRows:{value:R(e.rows,e.rows.length/4,1,l,!1)},uNoise:{value:V(B(R(e.noise,256,256,s),4))},uSand:{value:V(B(R(e.sand,512,512,m)))},uCam:{value:new q},uSurf:{value:0},uTime:X.uTime,uSunDir:X.uSunDir,uSunCol:X.uSunCol,uSkyCol:X.uSkyCol,uWind:X.uWind},lakes:e.lakes,near:e.near,rows:e.rows,length:(e.rows.length/4-1)*4,coastAt:(t,n)=>P(e.coast,M.n,M.x0,M.z0,M.size,t,n),homeAt:(t,a)=>e.home[(j(Math.floor((a-r)/i*c),0,c-1)*c+j(Math.floor((t-n)/i*c),0,c-1))*4+2]/255,drawnAt:(o,s)=>o>n&&s>r&&o<n+i&&s<r+i?P(e.near,t,n,r,i,o,s):P(e.far,a.n,a.x0,a.z0,a.size,o,s),lineAt:(t,i,a)=>e.ln[(j(Math.floor((i-r)/o),0,511)*512+j(Math.floor((t-n)/o),0,511))*4+a]}}({...e,...t,ln:n,lnh:F?new Uint16Array(new F(n).buffer):Uint16Array.from(n,ee.toHalfFloat),home:r})}),G=()=>{if(H)return H;throw W()};function K(e){let t=e.matrixWorld.elements;return G().U.uCam.value.set(t[12],t[13],t[14],Math.max(0,t[13]-G().drawnAt(t[12],t[14])))}var r={height:()=>{let e=y.height,t=y.far,n=e=>e.toFixed(4);return`
uniform highp sampler2D uHN, uHF; uniform vec4 uCam;
const vec3 NB = vec3(${n(e.x0)}, ${n(e.z0)}, ${n(e.size)}), FB = vec3(${n(t.x0)}, ${n(t.z0)}, ${n(t.size)});
vec2 nearUv(vec2 p) { return (p - NB.xy) / NB.z; }
float bilH(highp sampler2D t, vec2 u, int n) {
  u = clamp(u * float(n) - 0.5, 0.0, float(n) - 1.001); ivec2 i = ivec2(u); vec2 f = u - vec2(i);
  return mix(mix(texelFetch(t, i, 0).r, texelFetch(t, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(t, i + ivec2(0, 1), 0).r, texelFetch(t, i + ivec2(1, 1), 0).r, f.x), f.y);
}
float groundH(vec2 p) {
  vec2 e2 = min(p - NB.xy, NB.xy + NB.z - p); float e = min(e2.x, e2.y);
  if (e > 6.0) return bilH(uHN, nearUv(p), ${e.n});
  float f = bilH(uHF, (p - FB.xy) / FB.z, ${t.n});
  return e <= 0.0 ? f : mix(f, bilH(uHN, nearUv(p), ${e.n}), e / 6.0);
}
float curveDrop(float d) { d = max(0.0, d - 1500.0); return d * d * 6.828e-8; }
`},cover:`
uniform sampler2D uMA, uMB, uMC, uLN, uNoise;
/** two turned copies of the noise, so its tile does not show from the air */
vec4 nz2(vec2 p) { return clamp((texture2D(uNoise, p) + texture2D(uNoise, mat2(0.799, 0.602, -0.602, 0.799) * p * 0.731 + 0.37) - 1.0) * 0.72 + 0.5, 0.0, 1.0); }
struct Cover { float fair, green, bunker, road, path, tee, build, estate, home, across, along, coast, ends, turf; };
Cover coverAt(vec2 p) {
  vec2 u = nearUv(p); Cover c;
  vec3 a = (texture2D(uMA, u).rgb * 255.0 - 128.0) * 0.12598, b = (texture2D(uMB, u).rgb * 255.0 - 128.0) * 0.12598, m = texture2D(uMC, u).rgb; vec4 l = texture2D(uLN, u);
  c.fair = a.r; c.green = a.g; c.bunker = a.b; c.road = b.r; c.path = b.g; c.tee = b.b; c.build = (m.r * 255.0 - 128.0) * 0.12598; c.estate = m.g; c.home = m.b;
  c.across = l.x; c.along = l.y; c.coast = l.z; c.ends = l.w; c.turf = max(max(a.r, a.g + 1.5), a.b - 1.0); return c;
}
/** 0 lush .. 1 straw */
float dryness(vec2 p, Cover c) {
  float n = nz2(p * 0.0043).r * 0.55 + nz2(p * 0.017 + 0.3).g * 0.33 + texture2D(uNoise, p * 0.09).b * 0.12;
  float d = smoothstep(0.46, 0.80, n + 0.05 - 0.17 * (1.0 - smoothstep(0.0, 38.0, c.ends)));
  float edge = 1.0 - smoothstep(-7.0, 2.0, c.turf);
  return clamp(max(d * 0.85, edge * smoothstep(0.32, 0.6, n)) * (1.0 - smoothstep(-2.5, 0.5, max(c.green, c.tee))), 0.0, 1.0);
}
vec3 turfColor(vec2 p, Cover c, float dry) {
  float n = nz2(p * 0.031).g, g = smoothstep(-0.1, 0.1, c.green), t = smoothstep(-0.1, 0.1, c.tee);
  vec3 lush = mix(vec3(0.088, 0.124, 0.019), vec3(0.130, 0.160, 0.031), n), straw = mix(vec3(0.250, 0.206, 0.100), vec3(0.190, 0.172, 0.074), n);
  float stripe = smoothstep(-0.25, 0.25, sin(c.across * 0.5236)) - 0.5;
  lush *= 1.0 + stripe * 0.07 * smoothstep(0.0, 1.5, c.fair) * (1.0 - g);
  vec3 col = mix(lush, straw, dry * 0.86);
  col = mix(col, vec3(0.098, 0.102, 0.036), (1.0 - smoothstep(-0.6, 0.4, c.turf)) * (1.0 - dry) * 0.7);
  vec2 k = vec2(c.across, c.along); float mow = smoothstep(-0.2, 0.2, sin(k.x * 2.6 + k.y * 2.6)) * 0.5 + smoothstep(-0.2, 0.2, sin(k.x * 2.6 - k.y * 2.6)) * 0.5 - 0.5;
  col = mix(col, vec3(0.112, 0.152, 0.031) * (0.92 + 0.16 * n) * (1.0 + mow * 0.03), g);
  return mix(col, vec3(0.078, 0.120, 0.031) * (1.0 + stripe * 0.08), t * (1.0 - g) * 0.8);
}
`},J=32,Y=10.9375,h=Y/4,_=e=>e>=5600?e*5:e*2.5,te=class{geo=new i;mesh;a;n=0;box=new Map;fr=new w;m=new O;b=new S;R;NB=y.height;near;detail=1;least=h;constructor(e,t,n=700){this.near=e;let r=J,i=new Float32Array(3267),a=[];for(let e=0,t=0;e<=r;e++)for(let n=0;n<=r;n++)if(i[t++]=n,i[t++]=0,i[t++]=e,n<r&&e<r){let t=e*33+n;a.push(t,t+r+1,t+1,t+1,t+r+1,t+r+2)}this.geo.setAttribute(`position`,new k(i,3)),this.geo.setAttribute(`normal`,new k(new Float32Array(i.length),3)),this.geo.setIndex(a),this.a=new L(new Float32Array(n*4),4),this.a.setUsage(d),this.geo.setAttribute(`aNode`,this.a),this.geo.instanceCount=0;let{x0:o,z0:s,size:c}=this.NB;this.R={x0:o-c*7,z0:s-c*3,size:c*16},this.mesh=new f(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?1:2,this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,this.mesh.layers.enable(Z.REFLECT)}range(e,t,n){n<Y*.9&&(e=this.R.x0+Math.floor((e-this.R.x0)/Y+.001)*Y,t=this.R.z0+Math.floor((t-this.R.z0)/Y+.001)*Y,n=Y);let r=Math.round((e-this.R.x0)/Y)*8192+Math.round((t-this.R.z0)/Y)+n*1e8,i=this.box.get(r);if(!i){let a=G(),o=n>1400?24:8,s=1e9,c=-1e9;for(let r=0;r<=o;r++)for(let i=0;i<=o;i++){let l=a.drawnAt(e+n*i/o,t+n*r/o);s=Math.min(s,l),c=Math.max(c,l)}let l=2+(c-s)*.15+(n>1e3?6:0);this.box.set(r,i=[s-l,c+l])}return i}visit(e,t,n,r){let i=this.NB,a=e>=i.x0-1&&t>=i.z0-1&&e+n<=i.x0+i.size+1&&t+n<=i.z0+i.size+1,o=e<i.x0+i.size-1&&t<i.z0+i.size-1&&e+n>i.x0+1&&t+n>i.z0+1;if(this.near?!o:a)return;let[s,c]=this.range(e,t,n);if(c<-7&&!o)return;let l=Math.max(e-r.x,0,r.x-e-n),u=Math.max(t-r.z,0,r.z-t-n),d=l*l+u*u;if(this.b.min.set(e,s-d*1e-7-6,t),this.b.max.set(e+n,c+3,t+n),(!T||this.fr.intersectsBox(this.b))&&!(T&&n>=Y&&n<200&&d>1e4&&E(this.b))){if(o&&!a||n>(this.near?this.least:Y)*1.01&&Math.sqrt(d+r.w*r.w)<_(n)*this.detail){let i=n/2;this.visit(e,t,i,r),this.visit(e+i,t,i,r),this.visit(e,t+i,i,r),this.visit(e+i,t+i,i,r)}else this.n*4>=this.a.array.length||this.a.setXYZW(this.n++,e,t,n,_(n*2)*this.detail)}}update(e,t=1){this.detail=t,this.n=0,this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth),this.visit(this.R.x0,this.R.z0,this.R.size,K(e)),this.geo.instanceCount=this.n,this.a.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.a.needsUpdate=!0}},ne=`
  vec2 gp = aNode.xy + position.xz / ${J}.0 * aNode.z; float gd = length(vec3(gp - uCam.xz, uCam.w));
  { vec2 q = position.xz; q -= mod(q, 2.0) * clamp((gd / aNode.w - 0.8) / 0.18, 0.0, 1.0); gp = aNode.xy + q / ${J}.0 * aNode.z; }
  float gh = groundH(gp);
`;function re(e,t,n,r){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,n),r(e)},e.customProgramCacheKey=()=>t,e}var ie=6,ae=[[.4255,.3041,.2019],[.3199,.236,.1062],[.283,.2382,.196],[.2276,.174,.1098],[.1096,.0819,.0562],[.2326,.1455,.0839]],oe=null,Q=null,$=()=>oe??=Promise.all([`d`,`n`].map(async e=>{let t=new v(await I(`layers`,e),1024,1024,ie);return t.format=p,t.wrapS=t.wrapT=c,t.minFilter=a,t.magFilter=D,t.generateMipmaps=!0,t.anisotropy=8,e===`d`&&(t.colorSpace=C),t.needsUpdate=!0,t})).then(([e,t])=>Q={d:e,n:t}),se=()=>{if(Q)return Q;throw $()},ce=`
uniform highp sampler2DArray uLD, uLR;
const vec3 LM[6] = vec3[6](${ae.map(e=>`vec3(${e.join(`,`)})`).join(`,`)});
/** detail colour round 1, normal slope xy and height; two shifted copies hide the tile */
void lay(int L, vec2 uv, out vec3 d, out vec3 n) {
  float k = texture2D(uNoise, uv * 0.061).r * 7.0, i = floor(k), f = k - i; vec2 dx = dFdx(uv), dy = dFdy(uv), o1 = sin(vec2(3.0, 7.0) * i), o2 = sin(vec2(3.0, 7.0) * (i + 1.0));
  vec3 a = textureGrad(uLD, vec3(uv + o1, L), dx, dy).rgb, b = textureGrad(uLD, vec3(uv + o2, L), dx, dy).rgb;
  float w = smoothstep(0.2, 0.8, f - 0.12 * dot(a - b, vec3(1.0)));
  d = mix(a, b, w) / LM[L]; n = mix(textureGrad(uLR, vec3(uv + o1, L), dx, dy).rgb, textureGrad(uLR, vec3(uv + o2, L), dx, dy).rgb, w); n.xy = n.xy * 2.0 - 1.0;
}
void layPlain(int L, vec2 uv, out vec3 d, out vec3 n) { d = texture(uLD, vec3(uv, L)).rgb / LM[L]; n = texture(uLR, vec3(uv, L)).rgb; n.xy = n.xy * 2.0 - 1.0; }
`;y&&(W(),$());export{n as a,B as c,K as d,se as f,W as i,ne as l,t as m,r as n,ce as o,I as p,G as r,re as s,te as t,V as u};