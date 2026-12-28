var e=`
struct Hill { col: vec3f, tilt: vec2f, ao: f32 };
fn hillAt(p: vec2f) -> f32 { return 1.0 - smoothstep(900.0, 1700.0, length(p - vec2f(1500.0, 1000.0))); }
fn hillRun(u: vec2f, x: vec2f, y: vec2f) -> f32 { return textureSampleGrad(uNoise, uNoise_s, u, x, y).r; }
fn hill(p: vec2f, h: f32, g: vec2f) -> Hill {
  let steep = length(g); let px = max(length(GX), length(GY)); let a = nz2(p, 0.00083, 0.1).rgb; let b = nz2(p, 0.0031, 0.3).rgb; let c = nz2(p, 0.0127, 0.0).rgb; let e = nz(p, 0.061, 0.2).rgb;
  // gullies run down the slope: noise drawn long along x where the ground falls that way, along z where it falls the other
  let w = g * g / max(dot(g, g), 1e-5); let bend = (b.rg - 0.5) * 90.0; let ku = vec2f(0.0052, 0.0009); let q = p + bend;
  let run = hillRun(q.yx * ku, GX.yx * ku, GY.yx * ku) * w.x + hillRun(q * ku + 0.4, GX * ku, GY * ku) * w.y;
  let gully = smoothstep(0.52, 0.30, run) * smoothstep(0.08, 0.22, steep);
  // fynbos: patches of every size melt into each other
  let bush = smoothstep(0.36, 0.64, a.r * 0.30 + b.g * 0.34 + c.r * 0.24 + e.g * 0.12); var col = mix(vec3f(0.026, 0.034, 0.016), vec3f(0.115, 0.108, 0.060), bush);
  col = mix(col, vec3f(0.215, 0.178, 0.108), 0.70 * smoothstep(0.48, 0.66, a.g * 0.35 + b.b * 0.40 + c.g * 0.25)); // dry restio
  col = mix(col, vec3f(0.016, 0.022, 0.011), gully * 0.80); col *= 0.86 + 0.28 * e.r;
  // sandstone through the bushes near the top
  let rock = smoothstep(115.0, 165.0, h + (b.r - 0.5) * 60.0) * smoothstep(0.46, 0.66, c.b * 0.6 + e.b * 0.4); col = mix(col, vec3f(0.300, 0.270, 0.230) * (0.7 + 0.6 * e.g), rock * 0.75);
  // two sandy tracks round the hill, lost behind bushes here and there
  let lv = vec2f(64.0 + p.y * 0.018, 121.0 - p.y * 0.012) + (b.g - 0.5) * 26.0; let off = abs(vec2f(h) - lv) / max(steep, 0.09); let path = smoothstep(vec2f(3.4 + px), vec2f(0.8), off) * min(1.0, 3.0 / (px + 1.5));
  col = mix(col, vec3f(0.520, 0.430, 0.300), max(path.x, path.y) * 0.85 * smoothstep(0.36, 0.52, c.g * 0.5 + b.r * 0.5));
  return Hill(col, (b.gb - 0.5) * 0.10 + (c.rg - 0.5) * 0.10 + (e.rg - 0.5) * 0.06 * (1.0 - smoothstep(3.0, 14.0, px)), 1.0 - 0.45 * gully); }
`;export{e as t};