import{G as e,ar as p,lr as c,on as d,rt as i,sr as a,tt as u}from"./index-D2i5l849.js";import{f,l,n,o,r,s,t}from"./ground-C5KP0PFx.js";var m=c(a(),1),h=i();function g(){r();let c=f(),i=m.useMemo(()=>new t(!1,function(e,c){let i=p.far;return s(new d({roughness:.95,metalness:0}),`golf-far`,{...r().U,uLD:{value:e},uLR:{value:c}},e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aNode; varying vec3 vGP; ${n.height()}`).replace(`#include <beginnormal_vertex>`,`${l} vec3 objectNormal = vec3(0.0, 1.0, 0.0);`).replace(`#include <begin_vertex>`,`vGP = vec3(gp.x, gh, gp.y); vec3 transformed = vec3(gp.x, gh - curveDrop(gd), gp.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vGP; uniform sampler2D uSF, uNoise, uCoast; uniform vec4 uCam; ${o}
      vec3 gN; float gAO;
      void shade(inout vec3 col) {
        vec2 p = vGP.xz; vec4 sl = texture2D(uSF, (p - vec2(${i.x0.toFixed(1)}, ${i.z0.toFixed(1)})) / ${i.size.toFixed(1)}); float h = vGP.y, dist = length(vGP - uCam.xyz);
        vec3 a = texture2D(uNoise, p * 0.00021).rgb, b = texture2D(uNoise, p * 0.0017).rgb, c = texture2D(uNoise, p * 0.011).rgb, e = texture2D(uNoise, p * 0.053).rgb;
        float steep = length(sl.xy), relief = smoothstep(90.0, 260.0, h) + smoothstep(0.12, 0.3, steep); relief = min(relief, 1.0);
        // gullies: noise stretched down the slope, stronger where it is steep
        vec2 dn = normalize(sl.xy + 1e-4), cs = vec2(-dn.y, dn.x); float gul = texture2D(uNoise, vec2(dot(p, cs) * 0.0033, h * 0.0011)).r * 0.6 + texture2D(uNoise, vec2(dot(p, cs) * 0.011, h * 0.0024)).g * 0.4;
        vec3 fyn = mix(vec3(0.040, 0.050, 0.022), vec3(0.098, 0.092, 0.046), b.g * 0.5 + c.r * 0.5) * (0.65 + 0.6 * e.b);
        vec3 rk, rn; lay(5, vec2(dot(p, cs), h * 1.4) / 190.0, rk, rn);
        float strata = texture2D(uNoise, vec2(0.13, h * 0.0062 + a.r * 0.1)).g * 0.6 + texture2D(uNoise, vec2(0.7, h * 0.027)).b * 0.4;
        vec3 rock = mix(vec3(0.185, 0.165, 0.145), vec3(0.33, 0.295, 0.25), strata) * mix(vec3(1.0), rk, 0.6) * (0.6 + 0.7 * gul);
        float cliff = smoothstep(0.62, 1.05, steep + (gul - 0.5) * 0.7 + (strata - 0.5) * 0.35 + smoothstep(350.0, 800.0, h) * 0.18);
        // flats: dry veld, wheat, dark thicket near the coast, pale speckle of the suburbs
        vec2 fld = floor((p * mat2(0.94, 0.34, -0.34, 0.94)) / vec2(620.0, 430.0)); float fr = fract(sin(dot(fld, vec2(12.9, 78.2))) * 43758.5);
        vec3 veld = mix(vec3(0.205, 0.165, 0.088), vec3(0.090, 0.098, 0.040), smoothstep(0.42, 0.6, b.r * 0.6 + a.g * 0.4)) * (0.75 + 0.5 * c.g); veld = mix(veld, mix(vec3(0.27, 0.215, 0.12), vec3(0.075, 0.095, 0.03), step(0.62, fr)), 0.45 * smoothstep(4000.0, 6000.0, p.x) + 0.15);
        float cd = p.x > -3500.0 && p.x < 5000.0 && p.y > -5400.0 && p.y < 3000.0 ? texture2D(uCoast, (p - vec2(-3600.0, -5700.0)) / 9000.0).r : h * 40.0;
        float dune = (1.0 - smoothstep(900.0, 1700.0, cd + (b.g - 0.5) * 900.0)) * step(p.y, 5200.0); veld = mix(veld, fyn * 0.75, dune);
        float town = smoothstep(4200.0, 5600.0, p.y + (a.b - 0.5) * 3000.0) * smoothstep(120.0, 60.0, h) * (0.35 + 0.65 * smoothstep(0.38, 0.5, a.g * 0.5 + b.r * 0.5)) * (1.0 - smoothstep(9000.0, 13000.0, p.x));
        town = max(town, smoothstep(-650.0, -350.0, -abs(p.y + 2150.0)) * smoothstep(250.0, 50.0, p.x) * smoothstep(60.0, 120.0, cd) * smoothstep(1500.0, 1000.0, cd));
        vec2 blk = floor(p / vec2(23.0, 17.0)); float br = fract(sin(dot(blk, vec2(41.3, 17.7))) * 24634.6); float px = fwidth(p.x) + fwidth(p.y);
        vec3 roofs = mix(mix(vec3(0.17, 0.165, 0.155), vec3(0.085, 0.088, 0.06), step(p.y, 0.0)), mix(vec3(0.06, 0.075, 0.035), mix(vec3(0.11, 0.10, 0.10), vec3(0.52, 0.49, 0.45), step(0.72, br)), step(0.42, br)), 1.0 - smoothstep(12.0, 40.0, px)); veld = mix(veld, roofs * (0.8 + 0.4 * c.g), town * 0.85);
        col = mix(mix(veld, fyn, relief), rock, cliff * relief);
        float beach = 1.0 - smoothstep(35.0, 70.0, cd + (e.r - 0.5) * 20.0); if (cliff < 0.3 && steep < 0.25) col = mix(col, vec3(0.55, 0.485, 0.385) * (0.4 + 0.6 * smoothstep(0.2, 1.4, h)), beach);
        float rough = relief * (0.35 + cliff * 0.9); vec2 bump = (gul - 0.5) * cs * 1.1 * relief + rn.xy * vec2(0.6) * cliff + (c.rg - 0.5) * 0.7 * (0.3 + relief);
        gN = normalize(vec3(-sl.x * 1.12 - bump.x, 1.0, -sl.y * 1.12 - bump.y)); gAO = clamp(1.0 - clamp(sl.z * 0.004, -0.1, 0.45) - (0.5 - gul) * 0.6 * relief, 0.35, 1.0);
      }`).replace(`#include <map_fragment>`,`if (vGP.y < -4.0) discard; shade(diffuseColor.rgb);`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * 0.4; reflectedLight.directSpecular *= 0.3;`)})}(c.d,c.n)),[c]);return m.useEffect(()=>{i.mesh.receiveShadow=!1,e().set({loaded:{...e().loaded,far:!0}})},[i]),u(({camera:p})=>{i.update(p,e().quality===`low`?.6:1)}),h.jsx(`primitive`,{object:i.mesh})}export{g as default};