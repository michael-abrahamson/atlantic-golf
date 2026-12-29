import{r}from"./rolldown-runtime-BLXQ4ufn.js";import{Dt as p,Gt as l,L as e,ga as u,ma as c,qt as o,z as s}from"./index-DNPDW3Fn.js";import{a,d,i,n,r as f,t}from"./ground-69I9FUFq.js";import{t as m}from"./hillW-D-Gl7sM5.js";import{n as h}from"./weave-BieLnl8c.js";var g=r(u(),1),_=o(),v=()=>{let r=c.far;return`
var<private> gN: vec3f; var<private> gAO: f32; var<private> gG: vec3f;
fn n1(p: vec2f, k: f32) -> vec3f { return textureSampleGrad(uNoise, uNoise_s, p * k, GX * k, GY * k).rgb; }
fn shadeFar(w: vec3f) -> vec3f {
  let p = w.xz; let sl = textureSampleLevel(uSF, uSF_s, (p - vec2f(${r.x0.toFixed(1)}, ${r.z0.toFixed(1)})) / ${r.size.toFixed(1)}, 0.0); let h = w.y;
  let a = n1(p, 0.00021); let b = n1(p, 0.0017); let c = n1(p, 0.011); let e = n1(p, 0.053);
  let steep = length(sl.xy); let relief = min(smoothstep(90.0, 260.0, h) + smoothstep(0.12, 0.3, steep), 1.0);
  // gullies: noise stretched down the slope, stronger where it is steep
  let dn = normalize(sl.xy + 1e-4); let cs = vec2f(-dn.y, dn.x); let side = dot(p, cs); let gul = textureSample(uNoise, uNoise_s, vec2f(side * 0.0033, h * 0.0011)).r * 0.6 + textureSample(uNoise, uNoise_s, vec2f(side * 0.011, h * 0.0024)).g * 0.4;
  let fyn = mix(vec3f(0.040, 0.050, 0.022), vec3f(0.098, 0.092, 0.046), b.g * 0.5 + c.r * 0.5) * (0.65 + 0.6 * e.b);
  let q = vec2f(side, h * 1.4); let gx = GX; let gy = GY; let RX = dpdx(q); let RY = dpdy(q);
  let strata = textureSample(uNoise, uNoise_s, vec2f(0.13, h * 0.0062 + a.r * 0.1)).g * 0.6 + textureSample(uNoise, uNoise_s, vec2f(0.7, h * 0.027)).b * 0.4;
  let cliff = smoothstep(0.62, 1.05, steep + (gul - 0.5) * 0.7 + (strata - 0.5) * 0.35 + smoothstep(350.0, 800.0, h) * 0.18); var R = Lay(vec3f(1.0), vec3f(0.0, 0.0, 1.0)); if (cliff > 0.0) { GX = RX; GY = RY; R = lay(5, q, 190.0); GX = gx; GY = gy; }
  let rock = mix(vec3f(0.185, 0.165, 0.145), vec3f(0.33, 0.295, 0.25), strata) * mix(vec3f(1.0), R.d, 0.6) * (0.6 + 0.7 * gul);
  // flats: dry veld, wheat, dark thicket near the coast, pale speckle of the suburbs
  let fld = floor((p * mat2x2f(0.94, 0.34, -0.34, 0.94)) / vec2f(620.0, 430.0)); let fr = fract(sin(dot(fld, vec2f(12.9, 78.2))) * 43758.5);
  var veld = mix(vec3f(0.205, 0.165, 0.088), vec3f(0.090, 0.098, 0.040), smoothstep(0.42, 0.6, b.r * 0.6 + a.g * 0.4)) * (0.75 + 0.5 * c.g); veld = mix(veld, mix(vec3f(0.27, 0.215, 0.12), vec3f(0.075, 0.095, 0.03), step(0.62, fr)), 0.45 * smoothstep(4000.0, 6000.0, p.x) + 0.15);
  let cd = select(h * 40.0, textureSampleLevel(uCoast, uCoast_s, (p - vec2f(-3600.0, -5700.0)) / 9000.0, 0.0).r, p.x > -3500.0 && p.x < 5000.0 && p.y > -5400.0 && p.y < 3000.0);
  let dune = (1.0 - smoothstep(900.0, 1700.0, cd + (b.g - 0.5) * 900.0)) * step(p.y, 5200.0); veld = mix(veld, fyn * 0.75, dune);
  var town = smoothstep(4200.0, 5600.0, p.y + (a.b - 0.5) * 3000.0) * smoothstep(120.0, 60.0, h) * (0.35 + 0.65 * smoothstep(0.38, 0.5, a.g * 0.5 + b.r * 0.5)) * (1.0 - smoothstep(9000.0, 13000.0, p.x));
  town = max(town, smoothstep(-650.0, -350.0, -abs(p.y + 2150.0)) * smoothstep(250.0, 50.0, p.x) * smoothstep(60.0, 120.0, cd) * smoothstep(1500.0, 1000.0, cd));
  let blk = floor(p / vec2f(23.0, 17.0)); let br = fract(sin(dot(blk, vec2f(41.3, 17.7))) * 24634.6); let px = fwidth(p.x) + fwidth(p.y);
  let roofs = mix(mix(vec3f(0.17, 0.165, 0.155), vec3f(0.085, 0.088, 0.06), step(p.y, 0.0)), mix(vec3f(0.06, 0.075, 0.035), mix(vec3f(0.11, 0.10, 0.10), vec3f(0.52, 0.49, 0.45), step(0.72, br)), step(0.42, br)), 1.0 - smoothstep(12.0, 40.0, px)); veld = mix(veld, roofs * (0.8 + 0.4 * c.g), town * 0.85);
  var col = mix(mix(veld, fyn, relief), rock, cliff * relief);
  let hw = hillAt(p); var H = Hill(col, vec2f(0.0), 1.0); if (hw > 0.0) { H = hill(p, h, sl.xy); col = mix(col, H.col, hw); }
  let beach = 1.0 - smoothstep(35.0, 70.0, cd + (e.r - 0.5) * 20.0); if (cliff < 0.3 && steep < 0.25) { col = mix(col, vec3f(0.55, 0.485, 0.385) * (0.4 + 0.6 * smoothstep(0.2, 1.4, h)), beach); }
  let bump = (gul - 0.5) * cs * 1.1 * relief + R.n.xy * 0.6 * cliff + (c.rg - 0.5) * 0.7 * (0.3 + relief); let tilt = mix(bump, H.tilt, hw); gG = normalize(vec3f(-sl.x * 1.12, 1.0, -sl.y * 1.12));
  gN = normalize(vec3f(-sl.x * 1.12 - tilt.x, 1.0, -sl.y * 1.12 - tilt.y)); gAO = clamp(1.0 - clamp(sl.z * 0.004, -0.1, 0.45) - (0.5 - gul) * 0.6 * relief * (1.0 - hw), 0.35, 1.0) * mix(1.0, H.ao, hw); return col; }
`};function y(r,p,l,u=r=>r){let{uTime:c,uSunDir:o,uSunCol:d,uSkyCol:i,uWind:g,..._}=a().U,y={..._,uLD:{value:r},uLR:{value:p}},b=h({...s,...y},[t.height(),t.cover,n,m,u(v())],{vertex:f+`vGP = vec3f(gp.x, gh, gp.y); V.normal = vec3f(0.0, 1.0, 0.0); V.position = vec3f(gp.x, gh - curveDrop(gd), gp.y);`,surface:`GX = dpdx(vGP.xz); GY = dpdy(vGP.xz); let col = shadeFar(vGP); `+(l?`if (vGP.y < -4.0) { discard; } `:``)+`S.albedo = col; S.normal = normalize((viewMatrix * vec4f(gN, 0.0)).xyz);`,light:`S.diffuse *= smoothstep(-0.03, 0.10, dot(normalize((viewMatrix * vec4f(gG, 0.0)).xyz), L)); S.specular *= 0.3;`,ambient:`S.diffuse *= gAO; S.specular *= gAO * 0.4;`});return e({name:l?`far land edge`:`far land`,params:{roughness:.95},uniforms:y,attributes:{aNode:`vec4f`},varyings:{vGP:`vec3f`},lib:b.lib,...b.hooks})}function b(){a();let r=d(),e=g.useMemo(()=>new i(!1,y(r.d,r.n,!1),y(r.d,r.n,!0),-4),[r]);return g.useEffect(()=>{e.mesh.receiveShadow=e.edge.receiveShadow=!1,p().set({loaded:{...p().loaded,far:!0}})},[e]),l(({camera:r})=>{e.update(r,p().quality===`low`?.6:2)}),_.jsx(`primitive`,{object:e.mesh})}export{b as default};