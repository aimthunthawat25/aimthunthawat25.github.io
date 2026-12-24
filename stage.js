/* WebGL stage: a coloured ground plus one cloud of dots that re-forms into shapes. */
(() => {
  const canvas = document.getElementById("stage");
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

  if (!gl) { // No WebGL2: plain colour grounds, all content still works.
    canvas.remove();
    window.STAGE = { still, go: o => { document.body.style.background = o.theme.ground; }, replace() {} };
    return;
  }

  const GROUND_VS = `#version 300 es
  void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`;
  // The new colour arrives as a wave of growing halftone dots from the click point.
  const GROUND_FS = `#version 300 es
  precision highp float;
  uniform vec3 uA, uB; uniform vec2 uOrigin; uniform float uR, uBand, uCell;
  uniform vec3 uGlowA, uGlowB, uFront; uniform vec2 uLight, uSize; uniform float uT; out vec4 o;
  void main(){
    vec2 g = gl_FragCoord.xy / uCell; float row = floor(g.y); g.x += mod(row,2.)*.5;
    vec2 id = floor(g), f = fract(g) - .5;
    vec2 centre = (id + .5 - vec2(mod(row,2.)*.5, 0.)) * uCell;
    float grow = clamp((uR - distance(centre, uOrigin)) / uBand, 0., 1.);
    float r = grow * .78;
    float a = 1. - smoothstep(r - 1.2/uCell, r + .01, length(f));
    float on = grow <= 0. ? 0. : a;
    vec2 p = (gl_FragCoord.xy*2. - uSize) / uSize.y - uLight;
    float light = exp(-dot(p,p)*1.15);
    vec3 c = mix(uA + uGlowA*light*(1.-uT), uB + uGlowB*light*uT, on);
    c += uFront * on * grow*(1.-grow) * .9; // the wave front glows
    float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5;
    o = vec4(c + noise/160., 1.);
  }`;

  const DOT_VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec4 aFrom; layout(location=1) in vec4 aTo; layout(location=2) in vec4 aRnd;
  uniform mat3 uRotA, uRotB; uniform vec3 uPlaceA, uPlaceB; uniform vec2 uMouse;
  uniform float uT, uAspect, uPx, uBurst, uTime, uPush;
  uniform vec3 uInkA, uInkB, uAccA, uAccB; out vec4 vCol;
  void main(){
    float t = clamp(uT*1.45 - aRnd.w*.45, 0., 1.); t = t*t*t*(t*(t*6.-15.)+10.);
    vec3 a = uRotA*aFrom.xyz*uPlaceA.z, b = uRotB*aTo.xyz*uPlaceB.z;
    vec3 p = mix(a, b, t);
    p.xy += mix(uPlaceA.xy, uPlaceB.xy, t);
    float mid = sin(t*3.14159);
    vec3 dir = aRnd.xyz*2.-1.;
    vec3 swirl = vec3(sin(p.y*3.+dir.x*2.5+uTime), cos(p.x*3.+dir.y*2.5-uTime), sin((p.x+p.y)*2.+dir.z*3.));
    p += mid*uBurst*(dir*.75 + swirl*.42);
    float sz = mix(aFrom.w*uPlaceA.z, aTo.w*uPlaceB.z, t);
    float f = 3.2/max(.6, 3.2 - p.z);
    vec2 q = p.xy*f;
    vec2 away = q - uMouse; float d = length(away);
    float push = uPush*exp(-d*d*26.);
    q += away/max(d,.001)*push*(.10 + .07*aRnd.x);
    gl_Position = vec4(q.x/uAspect, q.y, 0., 1.);
    float s = abs(sz)*f*(1. + mid*.5);
    gl_PointSize = s*uPx;
    if (s < .0006) gl_Position = vec4(2.,2.,2.,1.);
    float shade = clamp(t*1.2,0.,1.);
    vCol = vec4(sz < 0. ? mix(uAccA,uAccB,shade) : mix(uInkA,uInkB,shade), mix(.28, 1., smoothstep(-.8, .05, p.z)));
  }`;
  const DOT_FS = `#version 300 es
  precision mediump float; in vec4 vCol; out vec4 o;
  void main(){ float d = length(gl_PointCoord-.5); float w = fwidth(d);
    float a = 1.-smoothstep(.5-w*1.4,.5,d); if(a<.02) discard; o = vec4(vCol.rgb, a*vCol.a); }`;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n);
    }
    return { p, u };
  }
  const ground = program(GROUND_VS, GROUND_FS), dots = program(DOT_VS, DOT_FS);

  const N = SHAPES.COUNT;
  const vao = gl.createVertexArray(), empty = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffers = [0, 1, 2].map(i => {
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0);
    return b;
  });
  const upload = (i, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); };
  upload(2, Float32Array.from({ length: N * 4 }, SHAPES.random));
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  let W = 1, H = 1, dpr = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(innerWidth * dpr); H = canvas.height = Math.round(innerHeight * dpr);
    gl.viewport(0, 0, W, H);
  }
  addEventListener("resize", resize); resize();

  // A look = { shape, place(aspect) -> [x, y, scale], spin, tilt, face, theme, burst }
  let from = null, to = null, start = 0, dur = 1, t = 1, origin = [0, 0];
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, push: 0, on: 0 };
  addEventListener("pointermove", e => {
    mouse.tx = (e.clientX / innerWidth * 2 - 1) * innerWidth / innerHeight; mouse.ty = 1 - e.clientY / innerHeight * 2;
    mouse.on = e.pointerType === "mouse" ? 1 : 0;
  });
  document.documentElement.addEventListener("pointerleave", () => { mouse.on = 0; });

  function rot(look, now) {
    const lean = still ? 0 : 1, a = innerWidth / innerHeight;
    const ry = look.spin && !still ? now * look.spin : (look.turn || 0) + mouse.x / a * 0.38 * lean;
    const rx = (look.tilt || 0) - mouse.y * 0.16 * lean;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    return [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];
  }

  function frame(ms) {
    requestAnimationFrame(frame);
    if (!to || document.hidden) return;
    const now = ms / 1000, aspect = W / H;
    t = Math.min(1, (performance.now() - start) / dur);
    mouse.x += (mouse.tx - mouse.x) * 0.09; mouse.y += (mouse.ty - mouse.y) * 0.09;
    mouse.push += ((still ? 0 : mouse.on) - mouse.push) * 0.08;

    gl.useProgram(ground.p); gl.bindVertexArray(empty);
    const far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(c => Math.hypot(c[0] - origin[0], c[1] - origin[1])));
    const band = H * 0.55, wave = Math.min(1, t * 1.9);
    gl.uniform3fv(ground.u.uA, rgb(from.theme.ground)); gl.uniform3fv(ground.u.uB, rgb(to.theme.ground));
    gl.uniform3fv(ground.u.uGlowA, rgb(from.theme.glow)); gl.uniform3fv(ground.u.uGlowB, rgb(to.theme.glow));
    gl.uniform3fv(ground.u.uFront, rgb(to.theme.accent));
    const pa = from.place(aspect), pb = to.place(aspect), ease = t * t * (3 - 2 * t);
    gl.uniform2f(ground.u.uLight, pa[0] + (pb[0] - pa[0]) * ease, pa[1] + (pb[1] - pa[1]) * ease);
    gl.uniform2f(ground.u.uSize, W, H); gl.uniform1f(ground.u.uT, ease);
    gl.uniform2fv(ground.u.uOrigin, origin);
    gl.uniform1f(ground.u.uR, t >= 1 ? 1e6 : Math.pow(wave, 1.3) * (far + band) + 0.01);
    gl.uniform1f(ground.u.uBand, band); gl.uniform1f(ground.u.uCell, 26 * dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const u = dots.u;
    gl.useProgram(dots.p); gl.bindVertexArray(vao);
    gl.uniformMatrix3fv(u.uRotA, false, rot(from, now)); gl.uniformMatrix3fv(u.uRotB, false, rot(to, now));
    gl.uniform3fv(u.uPlaceA, from.place(aspect)); gl.uniform3fv(u.uPlaceB, to.place(aspect));
    gl.uniform2f(u.uMouse, mouse.x, mouse.y);
    gl.uniform1f(u.uT, t); gl.uniform1f(u.uAspect, aspect); gl.uniform1f(u.uPx, H / 2);
    gl.uniform1f(u.uBurst, still ? 0 : to.burst); gl.uniform1f(u.uTime, now); gl.uniform1f(u.uPush, mouse.push);
    gl.uniform3fv(u.uInkA, rgb(from.theme.dots)); gl.uniform3fv(u.uInkB, rgb(to.theme.dots));
    gl.uniform3fv(u.uAccA, rgb(from.theme.accent)); gl.uniform3fv(u.uAccB, rgb(to.theme.accent));
    gl.drawArrays(gl.POINTS, 0, N);
  }
  requestAnimationFrame(frame);

  window.STAGE = {
    still,
    /* Morph to a new look. origin is a client-space point for the colour wave. */
    go(look, ms = 1900, at) {
      from = to || { ...look, shape: "scatter" };
      to = look;
      upload(0, SHAPES.get(from.shape)); upload(1, SHAPES.get(to.shape));
      origin = at ? [at[0] * dpr, H - at[1] * dpr] : [W / 2, H / 2];
      dur = still ? 1 : ms; start = performance.now();
    },
    /* Same look, new dots (a photo was dropped in). */
    replace(name) { if (to && to.shape === name) upload(1, SHAPES.get(name)); }
  };
})();
