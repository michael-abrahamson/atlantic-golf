import{Gn as e,Un as t,Wn as n,X as r,at as i,in as a,on as o,rn as s}from"./index-D2i5l849.js";var c=1024,l={uWindK:{value:1},uVaryK:{value:1}},u=.14,d={tPlant:{value:null},uEye:{value:new e(0,0,0,1)},uForce:{value:0},uShow:{value:0},uThin:{value:new n(120,760,960)}},f=`uniform highp sampler2D tPlant; uniform vec4 uEye; uniform float uForce, uShow;
  void plantRead(float id, out vec4 a, out vec4 b){ int i = int(id + 0.5); ivec2 p = ivec2((i % ${c}) * 2, i / ${c}); a = texelFetch(tPlant, p, 0); b = texelFetch(tPlant, p + ivec2(1, 0), 0); }
  mat4 plantMatrix(vec4 a, vec4 b){ float y = mod(a.w, 8.0), c = cos(y) * b.y, s = sin(y) * b.y; vec2 k = vec2(0.0); if (b.w < 0.0) { float q = -b.w - 1.0; k = vec2(floor(q / 4096.0), mod(q, 4096.0)) / 2048.0 - 1.0; }
    return mat4(c, c * k.x - s * k.y, -s, 0.0, 0.0, b.x, 0.0, 0.0, s, s * k.x + c * k.y, c, 0.0, a.xyz, 1.0); }
  vec3 plantShade(float c){ return vec3(floor(c / 65536.0), mod(floor(c / 256.0), 256.0), mod(c, 256.0)) / 128.0; }
  /** 1 = this level alone, 0 = not drawn, f and -f = the two halves of one dither */
  float melt(float d, float from, float to){ const float B = ${u}; if (d >= to || d <= from * (1.0 - B)) return 0.0; if (d > to * (1.0 - B)) return max((to - d) / (to * B), 0.001); return d < from ? -max((from - d) / (from * B), 0.001) : 1.0; }
  vec3 levelTint(float l){ return l < 1.5 ? vec3(0.1, 1.0, 0.1) : l < 2.5 ? vec3(1.0, 0.9, 0.05) : l < 3.5 ? vec3(1.0, 0.4, 0.02) : l < 4.5 ? vec3(1.0, 0.05, 0.03) : vec3(0.08, 0.2, 1.0); }`,p=`uniform float uTime, uWindK, uTall, uStiff; uniform vec2 uWind;
  vec3 plantWind(vec3 p, mat4 im, float rnd, float out_, float leaf){
    float sy = length(im[1].xyz), h = clamp(p.y / uTall, 0.0, 1.3), v = length(uWind) * uWindK; vec2 at = im[3].xz, d = uWind / max(length(uWind), 0.1);
    float ph = dot(at, vec2(0.21, 0.17)) - uTime * 1.5, gust = 0.55 + 0.3 * sin(ph * 0.37 + dot(at, d) * 0.05) + 0.15 * sin(ph * 1.3);
    float sway = v * uStiff * 0.0065 * sqrt(uTall * sy) * pow(h, 1.6) * (gust + 0.35 * sin(ph * 2.6 + p.x * 2.0) * gust);
    float fl = v * leaf * uStiff * 0.0011 * (0.35 + out_) * sin(uTime * (6.0 + 5.0 * rnd) + rnd * 47.0 + dot(p, vec3(7.0, 5.0, 9.0)));
    vec3 o = vec3(d.x * sway + fl, -0.25 * sway * h + fl * 0.7, d.y * sway - fl);
    return vec3(dot(o, im[0].xyz) / max(dot(im[0].xyz, im[0].xyz), 1e-4), o.y / max(sy, 1e-2), dot(o, im[2].xyz) / max(dot(im[2].xyz, im[2].xyz), 1e-4)); }`,m=`uniform float uVaryK;
  vec3 plantVary(vec2 at){ vec3 h = fract(sin(vec3(dot(at, vec2(12.9898, 78.233)), dot(at, vec2(39.346, 11.135)), dot(at, vec2(73.156, 52.235)))) * 43758.5453); return mix(vec3(1.0), (0.84 + 0.32 * h.x) * vec3(1.0 + (h.y - 0.5) * 0.26, 1.0, 1.0 - (h.y - 0.5) * 0.22 + (h.z - 0.5) * 0.12), uVaryK); }`,h=`if (vFade < 0.999) { float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (vFade >= 0.0 ? n > vFade : n <= -vFade) discard; }`,g=e=>`{ vec2 q = ${e} * uSize, qx = dFdx(q), qy = dFdy(q); float l = clamp(0.5 * log2(max(max(dot(qx, qx), dot(qy, qy)), 1.0)), 0.0, 5.99); int i = int(l); diffuseColor.a *= mix(uCut[i], uCut[i + 1], l - float(i)); }`,_=e=>`${i.lights_fragment_begin}
#if NUM_DIR_LIGHTS > 0
  { float bk = pow(clamp(dot(-geometryViewDir, directLight.direction), 0.0, 1.0), 4.0) * 0.30 + clamp(dot(-normal, directLight.direction) * 0.6 + 0.3, 0.0, 1.0) * 0.26;
    reflectedLight.directDiffuse += directLight.color * diffuseColor.rgb * vec3(1.3, 1.4, 0.45) * RECIPROCAL_PI * bk * (${e}); }
#endif`,v=e=>({uTime:r.uTime,uWind:r.uWind,...l,...d,uTall:{value:e.tall},uStiff:{value:e.stiff},uCut:{value:e.cut},uSize:{value:new t(...e.size)},uTint:{value:e.tint},uGlow:{value:e.glow}}),y=`vec4 pa, pb; plantRead(aId.x, pa, pb); mat4 im = plantMatrix(pa, pb); float pf = melt(distance(uEye.xyz, pa.xyz), aId.y, aId.z);`,b=(e,t)=>e.replace(`#include <common>`,`#include <common>
invariant gl_Position; attribute vec4 aPlant; ${p}
varying float vFade, vCard;
#ifdef USE_INSTANCING
attribute float aFade;
#else
attribute vec4 aId; ${f}
#endif
${t?`varying vec4 vPlant; flat varying vec3 vVary; ${m}`:``}`).replace(`#include <beginnormal_vertex>`,t?`vec3 objectNormal = normal;
  #ifndef USE_INSTANCING
    ${y} objectNormal = normalize(mat3(im) * (normal / vec3(pb.y * pb.y, pb.x * pb.x, pb.y * pb.y)));
  #endif`:`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vFade = 1.0; vCard = aPlant.y; ${t?`vPlant = aPlant; vVary = vec3(1.0);`:``}
  #ifdef USE_INSTANCING
    vFade = aFade; transformed += plantWind(position, instanceMatrix, aPlant.y, aPlant.z, aPlant.w); ${t?`vVary = plantVary(instanceMatrix[3].xz);`:``}
  #else
    ${t?``:y} vFade = pf; transformed = (im * vec4(position + plantWind(position, im, aPlant.y, aPlant.z, aPlant.w), 1.0)).xyz; ${t?`vVary = plantVary(pa.xz) * plantShade(pb.z); if (uShow > 0.5) vVary = levelTint(aId.w) * 2.0;`:``}
  #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
  #ifndef USE_INSTANCING
    if (pf == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif`),x=(e,t)=>{let n=i.shadowmap_pars_fragment,r=Number(/uv\.x \+ tile\) \/ (\d)/.exec(n)?.[1]??0),a=Number(/wide = ([\d.]+) \* s/.exec(n)?.[1]??0);return r>0&&a>0?e.replace(`#include <shadowmap_pars_fragment>`,`${n}
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  float plantShadow( sampler2DShadow map, vec2 size, vec4 at ) {
    vec3 p = at.xyz / at.w; vec2 c = p.xy * 2.0 - 1.0; float m = max(abs(c.x), abs(c.y)), n = interleavedGradientNoise(gl_FragCoord.xy); m *= 1.0 + 0.07 * n; if (m > ${(3**(r-1)*.96).toFixed(2)} || p.z <= 0.0 || p.z >= 1.0) return 1.0;
    float tile = m < 0.97 ? 0.0 : m < 2.91 ? 1.0 : m < 8.73 ? 2.0 : 3.0, s = tile < 0.5 ? 1.0 : tile < 1.5 ? 3.0 : tile < 2.5 ? 9.0 : 27.0, px = 1.0 / size.x, tx = ${a.toFixed(1)} * s * px, a = n * 6.2832, lit = 0.0; vec2 uv = c / s * 0.5 + 0.5, q = vec2(cos(a), sin(a)) * max(px, 0.045 / (${a.toFixed(1)} * s)), r = vec2(-q.y, q.x); float z = p.z + SUNWARD(0.03 + tx);
    ${[`q * 0.5`,`-q`,`r * 1.3`,`-r * 0.8`].slice(0,t).map(e=>`lit += sunTap(map, uv + ${e}, tile, z, 1.5 * px);`).join(` `)} return lit / ${t}.0;
  }
  #endif`).replace(`#include <lights_fragment_maps>`,`#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM ) && defined( RE_IndirectDiffuse )
 iblIrradiance += getIBLIrradiance( geometryNormal );
#endif`).replace(i.lights_fragment_begin,i.lights_fragment_begin.replace(/getShadow\( (directionalShadowMap\[ i \]), (directionalLightShadow\.shadowMapSize),.*?(vDirectionalShadowCoord\[ i \]) \)/,`plantShadow( $1, $2, $3 )`)):e};function S(e){let t=!!e.alphaMap,n=new o({map:e.map,normalMap:e.normalMap,roughness:e.roughness,metalness:0,...t&&{side:2,depthFunc:4,depthWrite:!1}});return n.normalScale.set(.9,-.9),n.onBeforeCompile=n=>{Object.assign(n.uniforms,v(e)),n.vertexShader=b(n.vertexShader,!0),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFade; varying vec4 vPlant; flat varying vec3 vVary; uniform float uGlow; uniform vec3 uTint;`).replace(`#include <map_fragment>`,`${t?``:h}
#include <map_fragment>
diffuseColor.rgb *= vVary * uTint * (${t?`mix(1.0, 0.84 + 0.32 * vPlant.y, vPlant.w) * mix(0.55, 1.0, vPlant.x)`:`1.0`});`).replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.0; vec3 normal = normalize(vNormal), nonPerturbedNormal = normal; mat3 tbn = getTangentFrame(-vViewPosition, normal, vNormalMapUv);`).replace(`#include <lights_fragment_begin>`,t?_(`uGlow * vPlant.w * mix(0.35, 1.0, vPlant.x)`):`#include <lights_fragment_begin>`).replace(`#include <aomap_fragment>`,t?`float pao = mix(0.3, 1.0, vPlant.x); reflectedLight.indirectDiffuse *= pao; reflectedLight.indirectSpecular *= pao * pao * 0.3; reflectedLight.directSpecular = min(reflectedLight.directSpecular * 0.15 * pao, vec3(0.012) * directLight.color); /* a low sun turns every leaf into a mirror, and a mirror smaller than a pixel into a spark */`:`reflectedLight.indirectSpecular *= 0.6;`),t&&(n.fragmentShader=x(n.fragmentShader,4))},n.customProgramCacheKey=()=>`golf-plants-${t}`,n}var C=(e,t,n)=>`{ float w = ${e}, n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 17.0 + floor(${t} * 255.0) * vec2(5.588, 3.17), vec2(0.06711056, 0.00583715)))); diffuseColor.a = clamp((diffuseColor.a - 0.5) / mix(max(fwidth(diffuseColor.a), 1e-3), 1.0, w) + 0.5, 0.0, 1.0); if (diffuseColor.a < 0.03) discard; diffuseColor.a += (n - 0.5) * w * ${n}; }`;function w(e){let t=new s({alphaMap:e.alphaMap,alphaTest:.5,alphaToCoverage:!0,side:2,colorWrite:!1});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,v(e)),t.vertexShader=b(t.vertexShader,!1),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFade, vCard; uniform float uCut[7]; uniform vec2 uSize;`).replace(`#include <alphamap_fragment>`,`${h}
diffuseColor.a = texture2D(alphaMap, vAlphaMapUv).r; float whole = diffuseColor.a, small; { vec2 q = vAlphaMapUv * uSize; small = clamp(0.25 * log2(max(max(dot(dFdx(q), dFdx(q)), dot(dFdy(q), dFdy(q))), 1.0)) - 0.25, 0.0, 1.0); } ${g(`vAlphaMapUv`)} diffuseColor.a = mix(diffuseColor.a, whole, small);`).replace(`#include <alphatest_fragment>`,C(`small`,`vCard`,`(0.24 + 2.0 * diffuseColor.a * (1.0 - diffuseColor.a))`))},t.customProgramCacheKey=()=>`golf-plants-cut`,t}function T(e){let t=!!e.alphaMap,n=new a({side:2,...t&&{alphaMap:e.alphaMap,alphaTest:.5}});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,v(e)),n.vertexShader=b(n.vertexShader,!1),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFade; uniform float uCut[7]; uniform vec2 uSize;`).replace(`#include <alphamap_fragment>`,t?`diffuseColor.a = texture2D(alphaMap, vAlphaMapUv).r; ${g(`vAlphaMapUv`)}`:``).replace(`#include <alphatest_fragment>`,t?`if (diffuseColor.a < 0.5) discard;`:``)},n.customProgramCacheKey=()=>`golf-plants-depth-${t}`,n}var E=2.3,D=e=>`vec3 cellDir(vec2 c){ vec2 e = c / (${e} - 1.0) * 2.0 - 1.0; vec3 d = vec3((e.x + e.y) * 0.5, 0.0, (e.x - e.y) * 0.5); d.y = 1.0 - abs(d.x) - abs(d.z); return normalize(d); }
      vec2 cellAt(vec3 look){ vec3 l1 = look / (abs(look.x) + abs(look.y) + abs(look.z)); return clamp(vec2(l1.x + l1.z, l1.x - l1.z) * 0.5 + 0.5, 0.0, 1.0) * (${e} - 1.0); }`,O=(e,t)=>`vec4 pa, pb; plantRead(aId, pa, pb); mat4 iM = plantMatrix(pa, pb); vec3 at = pa.xyz; int li = int(floor(pa.w / 8.0) + 0.5); float d_ = distance(uEye.xyz, at), size_ = max(pb.x, pb.y) * uEye.w, end_ = uEnd[li].x * size_, card_ = max(end_ * ${E.toFixed(1)}, 130.0);
        float keep_ = min(1.0, pow(uThin.x / d_, 1.25)), grow_ = clamp((keep_ + 0.06 - pb.w) / 0.12, 0.0, 1.0) * smoothstep(uThin.z, uThin.y, d_) * smoothstep(1.5, 3.0, uEnd[li].y * pb.x * uEnd[li].z / d_), wide_ = min(pow(keep_, -0.5), 2.2);
        float pf = ${t===4?`uForce > 0.5 ? (uForce == 4.0 ? 1.0 : 0.0) : melt(d_, end_, card_)`:t===5?`uForce > 0.5 ? (uForce == 5.0 ? 1.0 : 0.0) : melt(d_, card_, 1e9)`:`d_ > uFrom ? 1.0 : 0.0`}; if (grow_ < 0.02) pf = 0.0;
        iM[0] *= wide_ * grow_; iM[2] *= wide_ * grow_; iM[1] *= grow_;`,k=e=>({...l,...d,tCol:{value:e.colour},tDat:{value:e.data},uBall:{value:e.ball},uTints:{value:e.tint},uFarCut:{value:e.cut},uEnd:{value:e.end.map((t,r)=>new n(t,e.tall[r],975))}}),A=e=>`attribute float aId; uniform vec3 uEnd[${e}], uThin; ${f}`;function j(e,t=4,n=`whole`){let r=new o({roughness:.75,metalness:0,side:2,...n===`shade`?{depthFunc:4,depthWrite:!1}:{alphaTest:.5,alphaToCoverage:!0,colorWrite:n===`whole`}}),i=e.grid.toFixed(1),a=e.ball.length;return r.onBeforeCompile=r=>{Object.assign(r.uniforms,k(e)),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
      invariant gl_Position; uniform vec4 uBall[${a}]; uniform vec4 uTints[${a}]; ${m}
      #ifdef USE_INSTANCING
      attribute vec2 aFar;
      #else
      ${A(a)}
      #endif
      varying vec3 vQ0, vQ1, vQ2; flat varying vec3 vV0, vV1, vV2, vWgt, vVary; flat varying vec4 vCell; flat varying vec2 vCell2; flat varying mat3 vNM; flat varying float vLayer, vGlow; varying float vFade; ${D(i)}
      void cell(vec2 c, vec3 p, vec3 dir, out vec3 q, out vec3 v){ vec3 fw = cellDir(c), r = normalize(cross(vec3(0.0, 1.0, 0.0), fw)), u = cross(fw, r); q = vec3(dot(p, r), dot(p, u), dot(p, fw)); v = vec3(dot(dir, r), dot(dir, u), dot(dir, fw)); }`).replace(`#include <beginnormal_vertex>`,`
        #ifdef USE_INSTANCING
        int li = int(aFar.x + 0.5); mat4 iM = instanceMatrix; vec3 at = iM[3].xyz; float pf = aFar.y; vVary = plantVary(at.xz);
        #else
        ${O(a,t)} vVary = plantVary(at.xz) * plantShade(pb.z);
        #endif
        vec4 ball = uBall[li]; vec3 s2 = max(vec3(dot(iM[0].xyz, iM[0].xyz), dot(iM[1].xyz, iM[1].xyz), dot(iM[2].xyz, iM[2].xyz)), vec3(1e-6));
        vec3 rel = cameraPosition - at, eye = vec3(dot(rel, iM[0].xyz), dot(rel, iM[1].xyz), dot(rel, iM[2].xyz)) / s2 - ball.xyz, dir = normalize(eye); vec3 look = normalize(vec3(dir.x, max(dir.y, 0.02), dir.z));
        vec3 qr = normalize(cross(vec3(0.0, 1.0, 0.0), look)), qu = cross(look, qr), pl = qr * position.x + qu * position.y;
        vec2 g = cellAt(look), b = min(floor(g), ${i} - 2.0), fr = g - b, mid = fr.x > fr.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vWgt = vec3(1.0 - max(fr.x, fr.y), abs(fr.x - fr.y), min(fr.x, fr.y)); vCell = vec4(b, b + mid); vCell2 = b + 1.0; cell(b, pl, look, vQ0, vV0); cell(b + mid, pl, look, vQ1, vV1); cell(b + 1.0, pl, look, vQ2, vV2);
        vNM = normalMatrix * mat3(iM[0].xyz / s2.x, iM[1].xyz / s2.y, iM[2].xyz / s2.z); vLayer = float(li); vFade = pf; vVary *= uTints[li].rgb; vGlow = uTints[li].a; vec3 objectNormal = look;
        #ifndef USE_INSTANCING
        if (uShow > 0.5) vVary = levelTint(${t}.0) * 2.0;
        #endif`).replace(`#include <begin_vertex>`,`vec3 transformed = ball.xyz + pl * ball.w; vec3 closer = transformed + look * ball.w * 0.45;
        #ifndef USE_INSTANCING
        transformed = (iM * vec4(transformed, 1.0)).xyz - modelMatrix[3].xyz; closer = (iM * vec4(closer, 1.0)).xyz - modelMatrix[3].xyz;
        #else
        closer = (iM * vec4(closer, 1.0)).xyz;
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 near_ = projectionMatrix * modelViewMatrix * vec4(closer, 1.0); if (near_.w > 0.1) gl_Position.z = near_.z / near_.w * gl_Position.w; } if (pf == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2DArray tCol, tDat; uniform float uFarCut[4];
      varying vec3 vQ0, vQ1, vQ2; flat varying vec3 vV0, vV1, vV2, vWgt, vVary; flat varying vec4 vCell; flat varying vec2 vCell2; flat varying mat3 vNM; flat varying float vLayer, vGlow; varying float vFade; vec3 farN; float farLod;
      vec3 farUv(vec2 c, vec2 q){ return vec3((c + clamp(vec2(0.5 + 0.5 * q.x, 0.5 - 0.5 * q.y), 0.012, 0.988)) / ${i}, vLayer); }
      void far(vec2 c, vec3 q, vec3 v, float w, inout vec4 col, inout vec3 n){ if (w < 0.02) return; float d = textureLod(tDat, farUv(c, q.xy), farLod + 1.0).a * 2.0 - 1.0; vec3 uv = farUv(c, q.xy + v.xy * (d - q.z) / max(v.z, 0.3)); vec4 t = textureLod(tCol, uv, farLod); col += vec4(t.rgb * t.a, t.a) * w; n += (textureLod(tDat, uv, farLod).rgb * 2.0 - 1.0) * t.a * w; }`).replace(`#include <map_fragment>`,`${h}
        { vec2 q = vQ0.xy * ${(e.tile/2).toFixed(1)}, qx = dFdx(q), qy = dFdy(q); farLod = clamp(0.5 * log2(max(max(dot(qx, qx), dot(qy, qy)), 1.0)) - 0.25, 0.0, 2.99); }
        vec4 fc = vec4(0.0); farN = vec3(0.0); ${t===4?`far(vCell.xy, vQ0, vV0, vWgt.x, fc, farN); far(vCell.zw, vQ1, vV1, vWgt.y, fc, farN); far(vCell2, vQ2, vV2, vWgt.z, fc, farN);`:`{ float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 31.0, vec2(0.06711056, 0.00583715)))); vec3 uv = n < vWgt.x ? farUv(vCell.xy, vQ0.xy) : n < vWgt.x + vWgt.y ? farUv(vCell.zw, vQ1.xy) : farUv(vCell2, vQ2.xy); fc = textureLod(tCol, uv, farLod); fc.rgb *= fc.a; farN = textureLod(tDat, uv, farLod).rgb * 2.0 - 1.0; }`}
        { int i = int(farLod); vec3 c = fc.rgb / max(fc.a, 0.01) * vVary; diffuseColor = vec4(mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))), 0.14), fc.a * mix(uFarCut[i], uFarCut[i + 1], farLod - float(i))); }`).replace(`#include <alphatest_fragment>`,C(`0.6`,`0.0`,`0.24`)+(n===`cut`?`
gl_FragColor = vec4(0.0, 0.0, 0.0, diffuseColor.a); return;`:``)).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNM * farN), nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_begin>`,_(`vGlow * 0.35`)).replace(`#include <aomap_fragment>`,`reflectedLight.directDiffuse *= 0.72 /* the crown shading on itself */; reflectedLight.indirectDiffuse *= 0.66; reflectedLight.indirectSpecular *= 0.2; reflectedLight.directSpecular = min(reflectedLight.directSpecular * 0.1, vec3(0.01) * directLight.color);`),r.fragmentShader=x(r.fragmentShader,t===4?3:1)},r.customProgramCacheKey=()=>`golf-plants-far-${a}-${t}-${n}`,r}function M(e,t){let n=new a({side:2}),i=e.grid.toFixed(1),o=e.ball.length;return n.onBeforeCompile=n=>{Object.assign(n.uniforms,k(e),{uSunDir:r.uSunDir,uFrom:t}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uBall[${o}]; uniform vec3 uSunDir; uniform float uFrom; ${A(o)} ${D(i)}
varying vec3 vUv3;`).replace(`#include <begin_vertex>`,`${O(o,0)} vec4 ball = uBall[li]; vec3 s2 = max(vec3(dot(iM[0].xyz, iM[0].xyz), dot(iM[1].xyz, iM[1].xyz), dot(iM[2].xyz, iM[2].xyz)), vec3(1e-6));
        vec3 look = normalize(vec3(dot(uSunDir, iM[0].xyz), dot(uSunDir, iM[1].xyz), dot(uSunDir, iM[2].xyz)) / s2); look = normalize(vec3(look.x, max(look.y, 0.02), look.z)); vec2 c = floor(cellAt(look) + 0.5); vec3 fw = cellDir(c), r = normalize(cross(vec3(0.0, 1.0, 0.0), fw)), u = cross(fw, r);
        vUv3 = vec3((c + vec2(0.5 + 0.49 * position.x, 0.5 - 0.49 * position.y)) / ${i}, float(li)); vec3 transformed = (iM * vec4(ball.xyz + (r * position.x + u * position.y - fw * 0.55) * ball.w, 1.0)).xyz - modelMatrix[3].xyz;`).replace(`#include <project_vertex>`,`#include <project_vertex>
if (pf == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2DArray tCol; varying vec3 vUv3;`).replace(`#include <map_fragment>`,`if (texture(tCol, vUv3).a < 0.42) discard;`)},n.customProgramCacheKey=()=>`golf-plants-far-depth-${o}`,n}export{l as a,w as c,c as d,u as i,T as l,d as n,M as o,_ as r,j as s,f as t,S as u};