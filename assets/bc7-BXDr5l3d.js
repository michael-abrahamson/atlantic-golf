import{Ht as e,Lt as t,Rt as n}from"./index-DAe3L_kB.js";var r=`
@group(0) @binding(0) var src: texture_2d_array<f32>;
@group(0) @binding(1) var<storage, read_write> o: array<vec4u>;
struct P { w: u32, h: u32, row: u32, srgb: u32 };
@group(0) @binding(2) var<uniform> P_: P;
fn enc(c: vec3f) -> vec3f { return select(1.055 * pow(max(c, vec3f(0.0)), vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308)); }
const W = array<f32, 16>(0.0, 4.0, 9.0, 13.0, 17.0, 21.0, 26.0, 30.0, 34.0, 38.0, 43.0, 47.0, 51.0, 55.0, 60.0, 64.0);
var<private> t: array<vec4f, 16>; var<private> ix: array<u32, 16>;
/** ends as 8 bit numbers whose last bit is shared by the four channels */
struct Q { v: vec4u, p: u32 };
fn ends(e: vec4f) -> Q { var best = Q(vec4u(0u), 0u); var err = 1e9; for (var p = 0u; p < 2u; p++) { let q = vec4u(clamp(floor((e - f32(p)) * 0.5 + 0.5), vec4f(0.0), vec4f(127.0))); let d = vec4f(q * 2u + p) - e; let k = dot(d, d); if (k < err) { err = k; best = Q(q, p); } } return best; }
fn index(a: vec4f, b: vec4f) -> f32 { let d = b - a; let l = dot(d, d); var sum = 0.0;
  for (var i = 0; i < 16; i++) { let g = select(0.0, clamp(dot(t[i] - a, d) / l, 0.0, 1.0) * 15.0, l > 0.0); var bi = 0u; var be = 1e9; let m = i32(g); for (var k = max(m - 1, 0); k <= min(m + 2, 15); k++) { let w = W[k]; let c = floor((a * (64.0 - w) + b * w + 32.0) / 64.0) - t[i]; let e = dot(c, c); if (e < be) { be = e; bi = u32(k); } } ix[i] = bi; sum += be; } return sum; }
@compute @workgroup_size(8, 8) fn cs(@builtin(global_invocation_id) g: vec3u) {
  if (g.x * 4u >= max(P_.w, 4u) || g.y * 4u >= max(P_.h, 4u)) { return; }
  var mean = vec4f(0.0); for (var i = 0u; i < 16u; i++) { var c = textureLoad(src, min(g.xy * 4u + vec2u(i & 3u, i >> 2u), vec2u(P_.w, P_.h) - 1u), 0, 0); if (P_.srgb == 1u) { c = vec4f(enc(c.rgb), c.a); } t[i] = round(clamp(c, vec4f(0.0), vec4f(1.0)) * 255.0); mean += t[i] / 16.0; }
  // the direction in which the 16 colours differ most
  var m = mat4x4f(); for (var i = 0; i < 16; i++) { let d = t[i] - mean; m[0] += d * d.x; m[1] += d * d.y; m[2] += d * d.z; m[3] += d * d.w; }
  var ax = vec4f(m[0].x, m[1].y, m[2].z, m[3].w); { var b = 0; for (var k = 1; k < 4; k++) { if (ax[k] > ax[b]) { b = k; } } ax = m[b]; } for (var k = 0; k < 8; k++) { let v = m * ax; let l = length(v); if (l < 1e-6) { break; } ax = v / l; } if (dot(ax, ax) < 1e-9) { ax = vec4f(0.5); } ax = normalize(ax);
  var lo = 1e9; var hi = -1e9; for (var i = 0; i < 16; i++) { let s = dot(t[i] - mean, ax); lo = min(lo, s); hi = max(hi, s); }
  var a = clamp(mean + ax * lo, vec4f(0.0), vec4f(255.0)); var b = clamp(mean + ax * hi, vec4f(0.0), vec4f(255.0)); var err = 1e12; var A: Q; var B: Q; var keep: array<u32, 16>;
  for (var r = 0; r < 4; r++) { let qa = ends(a); let qb = ends(b); let e = index(vec4f(qa.v * 2u + qa.p), vec4f(qb.v * 2u + qb.p)); if (e >= err) { break; } err = e; A = qa; B = qb; keep = ix;
    // the best ends for these steps (least squares)
    var aa = 0.0; var bb = 0.0; var ab = 0.0; var x = vec4f(0.0); var y = vec4f(0.0); for (var i = 0; i < 16; i++) { let v = W[ix[i]] / 64.0; let u = 1.0 - v; aa += u * u; bb += v * v; ab += u * v; x += t[i] * u; y += t[i] * v; }
    let det = aa * bb - ab * ab; if (abs(det) < 1e-5) { break; } a = clamp((x * bb - y * ab) / det, vec4f(0.0), vec4f(255.0)); b = clamp((y * aa - x * ab) / det, vec4f(0.0), vec4f(255.0)); }
  if (keep[0] > 7u) { let q = A; A = B; B = q; for (var i = 0; i < 16; i++) { keep[i] = 15u - keep[i]; } } // the first step has 3 bits only
  var bits = vec4u(0u); // mode 6: bit 6; then R0 R1 G0 G1 B0 B1 A0 A1 with 7 bits each, two last bits, steps
  bits.x = 64u | (A.v.x << 7u) | (B.v.x << 14u) | (A.v.y << 21u) | (B.v.y << 28u); bits.y = (B.v.y >> 4u) | (A.v.z << 3u) | (B.v.z << 10u) | (A.v.w << 17u) | (B.v.w << 24u) | (A.p << 31u);
  bits.z = B.p | (keep[0] << 1u); for (var i = 1u; i < 8u; i++) { bits.z |= keep[i] << (i * 4u); } for (var i = 8u; i < 16u; i++) { bits.w |= keep[i] << ((i - 8u) * 4u); }
  o[g.y * P_.row + g.x] = bits;
}`,i=null,a=null,o=async()=>{s()&&(a=await(i??=(async()=>{let e=t(),n=e.createShaderModule({label:`bc7`,code:r});return e.createComputePipelineAsync({label:`bc7`,layout:`auto`,compute:{module:n,entryPoint:`cs`}})})()))},s=()=>t().features.has(`texture-compression-bc`);function c(r,i=!1){let o=t();if(!a||!s())return null;let c=e(r),{width:l,height:u,depthOrArrayLayers:d,mipLevelCount:f,format:p}=c,m=p.endsWith(`-srgb`);if(!p.startsWith(`rgba8unorm`)||l%4||u%4)return null;let h=o.createTexture({label:c.label,size:[l,u,d],mipLevelCount:f,format:m?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`,usage:6}),g=Math.ceil(l/4/16)*16,_=o.createBuffer({label:`bc7`,size:g*Math.ceil(u/4)*16,usage:132}),v=[_];for(let e=0;e<f;e++){let t=Math.max(1,l>>e),n=Math.max(1,u>>e),r=Math.ceil(t/4),i=Math.ceil(n/4),s=Math.ceil(r/16)*16,f=o.createBuffer({size:16,usage:72});o.queue.writeBuffer(f,0,new Uint32Array([t,n,s,+m])),v.push(f);for(let t=0;t<d;t++){let n=o.createCommandEncoder(),l=n.beginComputePass();l.setPipeline(a),l.setBindGroup(0,o.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:c.createView({dimension:`2d-array`,baseMipLevel:e,mipLevelCount:1,baseArrayLayer:t,arrayLayerCount:1})},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:f}}]})),l.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(i/8)),l.end(),n.copyBufferToTexture({buffer:_,bytesPerRow:s*16,rowsPerImage:i},{texture:h,mipLevel:e,origin:[0,0,t]},[r*4,i*4]),o.queue.submit([n.finish()])}}return i?(v.forEach(e=>e.destroy()),{from:c,to:h}):(n().backend.get(r).texture=h,o.queue.onSubmittedWorkDone().then(()=>{v.forEach(e=>e.destroy()),c.destroy()}),null)}export{o as n,c as t};