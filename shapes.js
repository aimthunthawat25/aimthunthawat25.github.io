/*
  Every shape is a Float32Array of COUNT points: x, y, z, size.
  A negative size means "draw this dot in the accent colour".
  Shapes live in a box of roughly -1..1.
*/
(() => {
  const small = Math.min(innerWidth, innerHeight) < 600;
  const COLS = small ? 136 : 184, ROWS = small ? 170 : 230;
  const COUNT = COLS * ROWS;
  const FACE_W = 1.52, FACE_H = 1.9;

  // Seeded random numbers, so every visit draws the same shapes.
  let seed = 7;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const TAU = Math.PI * 2;

  function build(fn) {
    const out = new Float32Array(COUNT * 4);
    for (let i = 0; i < COUNT; i++) out.set(fn(i, i / COUNT), i * 4);
    return out;
  }

  /* Halftone: one dot per cell, odd rows shifted half a cell. "dark" is how much of the cell the dot fills. */
  function halftone(sample) {
    const cell = FACE_W / COLS;
    return build(i => {
      const c = i % COLS, r = (i / COLS) | 0;
      const u = (c + (r % 2 ? 0.75 : 0.25)) / COLS, v = (r + 0.5) / ROWS;
      const s = sample(u, v);
      const size = s.dark < 0.05 ? 0 : cell * 1.42 * Math.sqrt(s.dark);
      return [(u - 0.5) * FACE_W, (0.5 - v) * FACE_H, s.z, s.accent ? -size : size];
    });
  }

  /* ---------- stand-in head, used until a real photo is supplied ---------- */
  const len = Math.hypot;
  const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return b + (a - b) * h - k * h * (1 - h); };
  const smax = (a, b, k) => -smin(-a, -b, k);
  const ell = (x, y, z, cx, cy, cz, rx, ry, rz) => {
    x -= cx; y -= cy; z -= cz;
    const k0 = len(x / rx, y / ry, z / rz), k1 = len(x / rx / rx, y / ry / ry, z / rz / rz);
    return k1 < 1e-6 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
  };
  const cap = (x, y, z, ax, ay, az, bx, by, bz, ra, rb) => {
    const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az;
    const h = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
    return len(px - dx * h, py - dy * h, pz - dz * h) - (ra + (rb - ra) * h);
  };
  const SKIN = 0, HAIR = 1, SHIRT = 2, EYE = 3;
  let mat = SKIN;
  function head(x, y, z) {
    const m = Math.abs(x);
    let d = ell(m, y, z, 0, 0.38, -0.03, 0.345, 0.40, 0.40);
    d = smin(d, ell(m, y, z, 0, 0.09, 0.07, 0.255, 0.33, 0.29), 0.12);
    d = smin(d, len(m, y + 0.17, z - 0.25) - 0.075, 0.12);
    d = smin(d, len(m - 0.18, y - 0.13, z - 0.22) - 0.10, 0.09);
    d = smin(d, ell(m, y, z, 0.12, 0.335, 0.315, 0.12, 0.035, 0.06), 0.06);
    d = smax(d, -(len(m - 0.13, (y - 0.25) * 1.25, z - 0.445) - 0.085), 0.06);
    d = smin(d, cap(m, y, z, 0, 0.29, 0.355, 0, 0.115, 0.455, 0.026, 0.046), 0.045);
    d = smin(d, len(m - 0.047, y - 0.098, z - 0.41) - 0.034, 0.03);
    d = smin(d, ell(m, y, z, 0, -0.012, 0.355, 0.088, 0.024, 0.045), 0.025);
    d = smin(d, ell(m, y, z, 0, -0.056, 0.345, 0.074, 0.028, 0.048), 0.018);
    d = smin(d, ell(m, y, z, 0.345, 0.2, -0.02, 0.035, 0.1, 0.065), 0.03);
    d = smin(d, cap(m, y, z, 0, -0.05, -0.08, 0, -0.6, -0.12, 0.165, 0.175), 0.07);
    const eye = len(m - 0.13, y - 0.243, z - 0.297) - 0.064;
    let hair = ell(m, y, z, 0, 0.47, -0.08, 0.405, 0.41, 0.43);
    hair = smax(hair, -ell(x, y, z, 0.05, 0.12, 0.42, 0.33, 0.395, 0.42), 0.03);
    const shirt = smax(
      smin(ell(m, y, z, 0, -0.98, -0.12, 0.80, 0.42, 0.30), cap(m, y, z, 0, -0.52, -0.1, 0, -0.8, -0.1, 0.215, 0.3), 0.12),
      -(cap(m, y, z, 0, -0.3, -0.02, 0, -0.56, 0.02, 0.2, 0.16)), 0.02);
    mat = SKIN;
    if (eye < d) { d = eye; mat = EYE; }
    if (hair < d) { d = hair; mat = HAIR; }
    if (shirt < d) { d = shirt; mat = SHIRT; }
    return d;
  }
  function standInHead() {
    const yaw = -0.3, cy = Math.cos(yaw), sy = Math.sin(yaw);
    const map = (x, y, z) => head(x * cy + z * sy, y, z * cy - x * sy);
    const L = [-0.62, 0.52, 0.59];
    return halftone((u, v) => {
      const x = (u - 0.5) * FACE_W, y = (0.5 - v) * FACE_H - 0.02;
      let z = 0.8, d = 1, n = 0;
      while (n++ < 60 && z > -0.7) { d = map(x, y, z); if (d < 0.002) break; z -= d * 0.85; }
      if (d >= 0.01) return { dark: 0, z: 0 };
      const m = mat, e = 0.004;
      let nx = map(x + e, y, z) - map(x - e, y, z), ny = map(x, y + e, z) - map(x, y - e, z), nz = map(x, y, z + e) - map(x, y, z - e);
      const l = len(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      const diff = clamp(nx * L[0] + ny * L[1] + nz * L[2]);
      const ao = clamp(map(x + nx * 0.07, y + ny * 0.07, z + nz * 0.07) / 0.07, 0.25, 1);
      const rim = Math.pow(1 - clamp(nz), 3) * clamp(nx) * 0.4;
      const hx = x * cy + z * sy, hz = z * cy - x * sy;
      let light = 0.10 + 0.92 * diff * ao + rim;
      if (m === HAIR) light = 0.03 + 0.42 * Math.pow(diff, 2) * (0.72 + 0.28 * Math.sin(hx * 74 + hz * 30 + y * 22 + 3 * Math.sin(y * 9)));
      if (m === SHIRT) light *= 0.42;
      if (m === EYE) light = len(Math.abs(hx) - 0.128, y - 0.243) < 0.031 ? 0 : 0.45 + 0.5 * diff;
      if (m === SKIN) {
        const ax = Math.abs(hx), arc = 0.352 - Math.pow((ax - 0.12) * 2.1, 2) * 0.55;
        if (hz > 0.1 && ax > 0.05 && ax < 0.215 && Math.abs(y - arc) < 0.017) light *= 0.2;
        if (hz > 0.2 && ax < 0.085 && y < 0.012 && y > -0.08) light *= 0.72;
        if (hz > 0.2 && ax < 0.08 && Math.abs(y + 0.034) < 0.006) light = 0;
      }
      return { dark: Math.max(0.08, clamp(light)), z: z * 0.6, accent: m === SHIRT };
    });
  }

  /* ---------- photo to halftone ---------- */
  function photoFace(img) {
    const cv = document.createElement("canvas");
    cv.width = COLS; cv.height = ROWS;
    const g = cv.getContext("2d", { willReadFrequently: true });
    g.imageSmoothingQuality = "high";
    const k = Math.max(cv.width / img.width, cv.height / img.height);
    const w = img.width * k, h = img.height * k;
    g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height);
    g.drawImage(img, (cv.width - w) / 2, (cv.height - h) * 0.3, w, h);
    const px = g.getImageData(0, 0, cv.width, cv.height).data;
    const lum = new Float32Array(cv.width * cv.height);
    for (let i = 0; i < lum.length; i++) lum[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    // Stretch contrast between the 3rd and 97th percentile.
    const sorted = Float32Array.from(lum).sort();
    const lo = sorted[(sorted.length * 0.03) | 0], hi = Math.max(lo + 0.05, sorted[(sorted.length * 0.97) | 0]);
    // Steps from the plain background, 0 = background. Light dots on a dark ground must skip it.
    const W = cv.width, H = cv.height, depth = new Uint8Array(lum.length).fill(99), queue = [];
    const visit = (x, y, d, floor) => {
      const i = y * W + x;
      if (x < 0 || y < 0 || x >= W || y >= H || depth[i] <= d || lum[i] < floor) return false;
      depth[i] = d; return true;
    };
    const around = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let x = 0; x < W; x++) if (visit(x, 0, 0, 0.9)) queue.push([x, 0]);
    for (let y = 0; y < H; y++) for (const x of [0, W - 1]) if (visit(x, y, 0, 0.9)) queue.push([x, y]);
    for (let q = 0; q < queue.length; q++) for (const [a, b] of around) {
      const x = queue[q][0] + a, y = queue[q][1] + b;
      if (visit(x, y, 0, 0.9)) queue.push([x, y]);
    }
    let ring = queue;
    for (let d = 1; d <= 5; d++) {
      const nextRing = [];
      for (const [px0, py0] of ring) for (const [a, b] of around) {
        const x = px0 + a, y = py0 + b, soft = d <= 2 && lum[y * W + x] > 0.3; // blurred outline still counts as background
        if (visit(x, y, soft ? 0 : d, 0)) nextRing.push([x, y]);
      }
      ring = nextRing;
    }
    return halftone((u, v) => {
      const at = ((v * H) | 0) * W + ((u * W) | 0), far = depth[at];
      if (!far) return { dark: 0, z: 0 };
      const l = clamp((lum[at] - lo) / (hi - lo));
      const rim = far < 6 && l < 0.35 ? 0.62 * (1 - (far - 1) / 5) : 0; // edge light keeps black hair and shirt visible
      const edge = 1 - smooth(0.82, 1.02, len((u - 0.5) * 2, Math.min(0, v - 0.5) * 2));
      const side = smooth(0, 0.07, Math.min(u, 1 - u));
      const foot = innerWidth < innerHeight ? 1 - smooth(0.46, 0.6, v) : 1; // on phones the name sits here
      return { dark: Math.max(0.075, Math.pow(l, 1.05) * (1 - 0.6 * smooth(0.54, 0.74, v)), rim) * edge * side * foot, z: (l - 0.4) * 0.09, accent: rim > 0 };
    });
  }

  /* ---------- chapter shapes ---------- */
  const wobble = (x, y) => Math.sin(x * 3.1 + y * 1.7) * 0.5 + Math.sin(y * 4.3 - x * 2.2 + 1.3) * 0.35 + Math.sin(x * 7 + y * 6) * 0.15;

  function fingerprint() {
    const RINGS = 21, acc = [];
    let total = 0;
    for (let k = 1; k <= RINGS; k++) acc.push(total += k);
    return build(() => {
      const pick = rnd() * total, k = acc.findIndex(a => a >= pick) + 1;
      const a = rnd() * TAU, r = (k - 0.4) / RINGS;
      let x = Math.cos(a) * r * 0.66, y = Math.sin(a) * r * 0.92;
      x *= 1 + 0.14 * r * smooth(0.1, -0.9, y);
      const wx = x + 0.036 * wobble(x * 1.6, y * 1.6) * (0.4 + r), wy = y + 0.045 * wobble(y * 1.5 + 4, x * 1.9) * (0.4 + r);
      const gap = Math.sin(a * 5 + k * 2.4) + Math.sin(a * 11 + k * 5.1) > 1.45;
      const jitter = 0.0045;
      return [wx + (rnd() - 0.5) * jitter, wy + (rnd() - 0.5) * jitter, 0.28 * (1 - r * r) - 0.1, gap ? 0 : (k <= 3 ? -1 : 1) * (0.011 + rnd() * 0.006)];
    });
  }

  function cube() {
    const n = 3;
    return build(i => {
      const g = [0, 1, 2].map(() => ((rnd() * n) | 0) / (n - 1) * 2 - 1);
      const solo = g[0] === 1 && g[1] === 1 && g[2] === 1;
      const h = 0.185, f = (rnd() * 6) | 0, p = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1];
      p[f % 3] = f < 3 ? 1 : -1;
      if (i % 5) p[(f + 1) % 3] = rnd() < 0.5 ? 1 : -1; // most dots sit on the edges
      const push = solo ? 1.3 : 1;
      return [g[0] * 0.55 * push + p[0] * h, g[1] * 0.55 * push + p[1] * h, g[2] * 0.55 * push + p[2] * h, (solo ? -1 : 1) * (i % 5 ? 0.0125 : 0.007)];
    });
  }

  const peak = (x, z) => {
    const r = len(x, z), a = Math.atan2(z, x);
    return Math.max(0, 1.35 * Math.exp(-r * 2.3) + 0.34 * Math.exp(-len(x - 0.55, z + 0.25) * 4.2)
      + 0.1 * Math.sin(a * 5 + r * 5) * r * Math.exp(-r * 1.7) + 0.05 * wobble(x * 4, z * 4) * smooth(0.05, 0.4, r)) - 0.72;
  };
  function mountain() {
    return build((i, t) => {
      if (t < 0.09) { // trail to the summit
        const s = t / 0.09, r = 0.92 * (1 - s) + 0.012, a = s * TAU * 2.1 + 0.6;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        return [x, peak(x, z) + 0.025, z, -0.021];
      }
      if (t < 0.1) { // flag
        const s = rnd(), y = peak(0, 0) + rnd() * 0.3;
        return rnd() < 0.3 ? [0, y, 0, -0.014] : [s * 0.2, peak(0, 0) + 0.18 + rnd() * 0.12 * (1 - s), 0, -0.014];
      }
      const ring = ((i % 46) + 1) / 46, a = rnd() * TAU;
      const x = Math.cos(a) * ring, z = Math.sin(a) * ring;
      return [x, peak(x, z), z, 0.0065 + 0.008 * ring];
    });
  }

  /* ---------- project shapes ---------- */
  const onSphere = r => { const z = rnd() * 2 - 1, a = rnd() * TAU, s = Math.sqrt(1 - z * z); return [r * s * Math.cos(a), r * s * Math.sin(a), r * z]; };

  function network() {
    const nodes = Array.from({ length: 11 }, (_, i) => {
      const y = 1 - (i + 0.5) / 11 * 2, a = i * 2.4, s = Math.sqrt(1 - y * y);
      return [Math.cos(a) * s * 0.8, y * 0.8, Math.sin(a) * s * 0.8, 0.09 + (i % 3) * 0.035];
    });
    return build((i, t) => {
      if (t < 0.24) { const p = onSphere(0.27); return [...p, -0.013]; }
      const n = nodes[i % nodes.length];
      if (t < 0.7) { const p = onSphere(n[3]); return [n[0] + p[0], n[1] + p[1], n[2] + p[2], 0.010]; }
      const s = rnd(), m = i % 3 ? [0, 0, 0] : nodes[(i + 3) % nodes.length];
      return [m[0] + (n[0] - m[0]) * s, m[1] + (n[1] - m[1]) * s, m[2] + (n[2] - m[2]) * s, 0.0075];
    });
  }
  function globe() {
    return build((i, t) => {
      if (t > 0.86) { const a = rnd() * TAU, r = 1 + rnd() * 0.07; return [Math.cos(a) * r, Math.sin(a) * r * 0.28, Math.sin(a) * r * 0.96, -0.011]; }
      const k = i + 0.5, y = 1 - 2 * k / (COUNT * 0.86), s = Math.sqrt(Math.max(0, 1 - y * y)), a = k * 2.399963;
      const x = Math.cos(a) * s, z = Math.sin(a) * s;
      const land = wobble(x * 1.5 + 2, y * 1.6 + z * 1.4) > 0.05;
      return [x * 0.74, y * 0.74, z * 0.74, land ? 0.0155 : 0.004];
    });
  }
  function wave() {
    return build(i => {
      const x = (i % COLS) / COLS * 2 - 1, z = ((i / COLS) | 0) / ROWS * 2 - 1;
      const y = 0.26 * Math.sin(x * 4 + z * 2.2) * Math.cos(z * 3.4 - x) + 0.07 * Math.sin(x * 11 + z * 7);
      return [x, y, z, (y > 0.2 ? -1 : 1) * (0.006 + 0.012 * clamp(y * 1.6 + 0.4))];
    });
  }
  function knot() {
    return build((i, t) => {
      const at = a => { const r = 0.5 + 0.2 * Math.cos(3 * a); return [r * Math.cos(2 * a), r * Math.sin(2 * a), 0.3 * Math.sin(3 * a)]; };
      const a = t * TAU, p = at(a), q = onSphere(0.135);
      return [p[0] * 1.15 + q[0], p[1] * 1.15 + q[1], p[2] + q[2], (i % 9 ? 1 : -1) * 0.0105];
    });
  }

  /* A person raising one arm, with the tracked joints in the accent colour. */
  function pose() {
    const J = { neck: [0, 0.5, 0], hip: [0, -0.08, 0], sl: [-0.2, 0.46, 0], sr: [0.2, 0.46, 0], el: [-0.4, 0.68, 0.06], hl: [-0.36, 0.98, 0.1], er: [0.31, 0.2, 0.03], hr: [0.36, -0.06, 0.1], pl: [-0.12, -0.1, 0], pr: [0.12, -0.1, 0], kl: [-0.15, -0.52, 0.05], kr: [0.15, -0.52, 0.05], al: [-0.16, -0.95, 0], ar: [0.16, -0.95, 0] };
    const bones = [["neck", "hip", 0.15, 4], ["sl", "sr", 0.075, 2], ["pl", "pr", 0.09, 1], ["sl", "el", 0.055, 1], ["el", "hl", 0.043, 1], ["sr", "er", 0.055, 1], ["er", "hr", 0.043, 1], ["pl", "kl", 0.078, 2], ["kl", "al", 0.055, 2], ["pr", "kr", 0.078, 2], ["kr", "ar", 0.055, 2]].flatMap(b => Array(b[3]).fill(b));
    const joints = ["sl", "sr", "el", "er", "hl", "hr", "pl", "pr", "kl", "kr", "al", "ar"];
    return build((i, t) => {
      if (t < 0.22) { const c = J[joints[i % joints.length]], p = onSphere(0.062); return [c[0] + p[0], c[1] + p[1], c[2] + p[2] + 0.02, -0.0135]; }
      if (t < 0.34) { const p = onSphere(0.135); return [p[0] * 0.88, 0.75 + p[1] * 1.12, p[2], 0.0095]; }
      const [m, n, r] = bones[i % bones.length], s = rnd(), p = onSphere(r);
      return [0, 1, 2].map(k => J[m][k] + (J[n][k] - J[m][k]) * s + p[k]).concat(0.0088);
    });
  }
  /* A rosette: scalloped rim, inner ring, star and two ribbons. */
  function medal() {
    return build((i, t) => {
      const a = rnd() * TAU, cy = 0.26;
      if (t < 0.3) { const r = 0.56 + 0.035 * Math.cos(a * 18) + (rnd() - 0.5) * 0.05; return [Math.cos(a) * r, cy + Math.sin(a) * r, (rnd() - 0.5) * 0.12, 0.0105]; }
      if (t < 0.42) { const r = 0.44; return [Math.cos(a) * r, cy + Math.sin(a) * r, 0.06, 0.009]; }
      if (t < 0.62) {
        const k = ((a / TAU * 10) | 0), f = rnd(), p = j => { const r = j % 2 ? 0.13 : 0.32, b = Math.PI / 2 + j * TAU / 10; return [Math.cos(b) * r, Math.sin(b) * r]; };
        const m = p(k), n = p(k + 1), s = i % 3 ? 1 : Math.sqrt(rnd());
        return [(m[0] + (n[0] - m[0]) * f) * s, cy + (m[1] + (n[1] - m[1]) * f) * s, 0.09, -0.0115];
      }
      const side = i % 2 ? 1 : -1, w = rnd() * 2 - 1, v = rnd() * (1 - 0.16 * (1 - Math.abs(w))), edge = i % 3 ? Math.sign(w) : w;
      return [side * (0.2 + v * 0.17) + edge * 0.13, -0.24 - v * 0.7 + side * edge * 0.03, -0.05 + 0.04 * Math.sin(v * 6), 0.0088];
    });
  }
  /* A map pin standing on spreading rings. */
  function pin() {
    return build((i, t) => {
      if (t < 0.16) { const p = onSphere(0.19); return [p[0], 0.42 + p[1], p[2], -0.0125]; }
      const a = rnd() * TAU;
      if (t < 0.42) { const r = (1 + (i % 5)) * 0.17; return [Math.cos(a) * r, -0.8, Math.sin(a) * r, 0.0105]; }
      const v = rnd(), y = 0.92 - v * 1.7;
      const r = y > 0.24 ? Math.sqrt(Math.max(0, 0.25 - (y - 0.42) * (y - 0.42))) : 0.466 * Math.pow((y + 0.78) / 1.02, 0.85);
      return [Math.cos(a) * r, y, Math.sin(a) * r, 0.0088];
    });
  }

  function word(text) {
    const cv = document.createElement("canvas"); cv.width = 900; cv.height = 460;
    const g = cv.getContext("2d", { willReadFrequently: true });
    let px = 300;
    const font = () => `900 ${px}px "Noto Sans Thai", "Leelawadee UI", sans-serif`;
    g.font = font();
    px = Math.min(300, px * 850 / g.measureText(text).width);
    g.font = font(); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 450, 250);
    const d = g.getImageData(0, 0, 900, 460).data, cells = [];
    for (let y = 0; y < 460; y += 2) for (let x = 0; x < 900; x += 2) if (d[(y * 900 + x) * 4 + 3] > 128) cells.push(x, y);
    const n = cells.length / 2;
    if (!n) return globe();
    return build((i, t) => {
      const c = ((t * n) | 0) * 2;
      return [(cells[c] + rnd() * 2) / 450 - 1, (230 - cells[c + 1] - rnd() * 2) / 450, (rnd() - 0.5) * 0.16, 0.0085 + rnd() * 0.004];
    });
  }
  const scatter = () => build(() => { const p = onSphere(1.2 + rnd() * 1.6); return [...p, 0.008]; });

  const makers = { medal, pose, pin, network, globe, wave, knot, cube, mountain, fingerprint, scatter, head: standInHead };
  const cache = {};
  window.SHAPES = {
    COUNT,
    get: name => cache[name] || (cache[name] = (makers[name] || globe)()),
    set: (name, data) => { cache[name] = data; },
    word, photoFace, random: rnd
  };
})();
