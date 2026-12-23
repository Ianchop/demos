/* Ventana 3D: dibuja un ambiente armado con planos sobre una foto y lo muestra
   como si la pantalla fuera un vidrio. "ojo" es la posicion de quien mira.
   Los muebles tienen piezas (puertas, cajones, tapas) que se abren: el frente es la
   foto; lo de adentro se dibuja con la luz que entra por la boca del mueble. */
(function () {
  const VS = `#version 300 es
  in vec3 p; uniform mat4 m, u; out highp vec3 q, w;
  void main(){ q = p; vec4 P = u * vec4(p, 1.0); w = P.xyz; gl_Position = m * P; }`;
  const FS = `#version 300 es
  precision highp float; in highp vec3 q, w; uniform sampler2D t; uniform vec4 k, pl; uniform float f, luz, som, alfa; out vec4 c;
  void main(){ vec2 uv = (q.xy / q.z * f + k.xy) / k.zw; float d = max(dot(w, pl.xyz) - pl.w, 0.0);
    c = vec4(texture(t, uv).rgb * luz * (1.0 - som * exp(-d * 9.0)), alfa); }`;
  // muebles por dentro: n = normal, c = color, k.x = 0 luz del cuarto, 1 luz que entra por la boca, 2 metal
  const VM = `#version 300 es
  in vec3 p, n, c; in float k; uniform mat4 m, u; out vec3 w, nn, col; flat out float kk;
  void main(){ vec4 P = u * vec4(p, 1.0); w = P.xyz; nn = mat3(u) * n; col = c; kk = k; gl_Position = m * P; }`;
  const FM = `#version 300 es
  precision highp float; in vec3 w, nn, col; flat in float kk; uniform vec3 e[12], sol, arriba, ew; uniform vec4 pl; uniform float fondo; out vec4 o;
  float lado(vec3 a, vec3 b, vec3 n){ vec3 x = cross(a, b); float l = length(x); return l < 1e-5 ? 0.0 : acos(clamp(dot(a, b), -0.99999, 0.99999)) * dot(x, n) / l; }
  float boca(int i, vec3 n){ vec3 a = normalize(e[i] - w), b = normalize(e[i+1] - w), c = normalize(e[i+2] - w), d = normalize(e[i+3] - w);
    return abs(lado(a, b, n) + lado(b, c, n) + lado(c, d, n) + lado(d, a, n)) / 6.28318; }
  void main(){ vec3 n = normalize(nn); float L;
    if (kk > 1.5) { float s = dot(n, arriba) * 0.5 + 0.5; L = 0.12 + 0.9 * s * s + 0.5 * pow(max(s, 0.0), 14.0); L *= fondo; }
    else if (kk > 0.5) { float F = 0.0; if (ew.x > 0.001) F += ew.x * boca(0, n); if (ew.y > 0.001) F += ew.y * boca(4, n); if (ew.z > 0.001) F += ew.z * boca(8, n);
      L = (pow(F, 0.86) * 1.05 + 0.10 * min(ew.x + ew.y + ew.z, 2.0)) * (1.0 + 0.2 * dot(n, arriba)) + 0.012; }
    else { float d = dot(w, pl.xyz) - pl.w; L = (0.74 + 0.26 * dot(n, sol)) * mix(0.42, 1.0, smoothstep(-0.02, 0.16, d)); }
    vec3 r = pow(pow(col, vec3(2.2)) * L, vec3(1.0 / 2.2)); float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    o = vec4(r + g / 170.0, 1.0); }`;
  // sombra suave que deja en el mueble una puerta o un cajon abierto
  const VO = `#version 300 es
  in vec3 p; in vec2 s; uniform mat4 m; out vec2 v; void main(){ v = s; gl_Position = m * vec4(p, 1.0); }`;
  const FO = `#version 300 es
  precision highp float; in vec2 v; uniform vec4 z; out vec4 o;
  void main(){ float a = 1.0 - v.x / sqrt(v.x * v.x + z.x * z.x), r = 0.02 + v.x * 0.55;
    float b = 0.5 * (v.y / sqrt(v.y * v.y + r * r) + (z.y - v.y) / sqrt((z.y - v.y) * (z.y - v.y) + r * r)); o = vec4(0.03, 0.025, 0.025, max(a * b, 0.0) * z.z); }`;

  const conImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i); i.onerror = no; i.src = src; });
  const cargarImagen = async src => { try { const r = await fetch(src); return await createImageBitmap(await r.blob()); } catch (_) { return conImg(src); } };   // se decodifica aparte, sin frenar la pagina
  const pausa = () => new Promise(r => setTimeout(r, 12));
  // vectores
  const S = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], R = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], E = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const P = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const L = a => Math.hypot(a[0], a[1], a[2]), U = a => E(a, 1 / (L(a) || 1)), lim = (v, a, b) => Math.min(Math.max(v, a), b), mez = (a, b, t) => S(E(a, 1 - t), E(b, t));
  const QUIETO = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const correr = v => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, v[0], v[1], v[2], 1]);
  const girar = (a, k, t) => {   // gira t radianes alrededor del eje k que pasa por a
    const c = Math.cos(t), s = Math.sin(t), d = 1 - c, [x, y, z] = k;
    const M = [c + x * x * d, y * x * d + z * s, z * x * d - y * s, x * y * d - z * s, c + y * y * d, z * y * d + x * s, x * z * d + y * s, y * z * d - x * s, c + z * z * d];
    const r = [M[0] * a[0] + M[3] * a[1] + M[6] * a[2], M[1] * a[0] + M[4] * a[1] + M[7] * a[2], M[2] * a[0] + M[5] * a[1] + M[8] * a[2]];
    return new Float32Array([M[0], M[1], M[2], 0, M[3], M[4], M[5], 0, M[6], M[7], M[8], 0, a[0] - r[0], a[1] - r[1], a[2] - r[2], 1]);
  };
  const por = (u, p) => [u[0] * p[0] + u[4] * p[1] + u[8] * p[2] + u[12], u[1] * p[0] + u[5] * p[1] + u[9] * p[2] + u[13], u[2] * p[0] + u[6] * p[1] + u[10] * p[2] + u[14]];
  const tri = (o, d, a, b, c) => {   // rayo contra triangulo: distancia o infinito
    const e = R(b, a), g = R(c, a), h = X(d, g), k = P(e, h); if (Math.abs(k) < 1e-9) return Infinity;
    const s = R(o, a), u = P(s, h) / k; if (u < -1e-4 || u > 1.0001) return Infinity; const q = X(s, e), v = P(d, q) / k; if (v < -1e-4 || u + v > 1.0001) return Infinity;
    const t = P(g, q) / k; return t > 1e-4 ? t : Infinity;
  };
  const cuadro = (o, d, q) => Math.min(tri(o, d, q[0], q[1], q[2]), tri(o, d, q[0], q[2], q[3]));

  class Ventana {
    constructor(lienzo, op) {
      this.c = lienzo; this.op = op; this.ojo = [0, 0, 0]; this.avance = 0; this.luz = 1; this.lista = false; this.piezas = [];
      const gl = this.gl = lienzo.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' });
      if (!gl) throw new Error('sin webgl2');
      lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lista = false; });
      lienzo.addEventListener('webglcontextrestored', () => { if (this.datos) this.cargar().catch(() => {}); });
    }
    async cargar() {
      const chica = this.op.chica ? '-m' : '';
      const datos = this.datos || await fetch(this.op.base + '.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      const fotos = await Promise.all([...datos.capas.map((_, i) => i), ...(datos.cal ? ['t'] : [])].map(i => cargarImagen(`${this.op.base}-${i}${chica}.webp`)));
      this.datos = datos; this.muebles(); await this.preparar(fotos); return this;
    }

    /* ---------- piezas que se abren ---------- */
    muebles() {
      const d = this.datos, tres = v => [0, 3, 6, 9].map(i => v.slice(i, i + 3)); if (!d.pz || this.piezas.length) return;
      const g = d.g || .0115;   // espesor de la placa, en unidades del ambiente
      this.piezas = d.pz.map((z, i) => {
        const q = tres(z.q), c = d.cav[z.cav], n = c.n, eu = U(R(q[1], q[0])), ev = U(R(q[3], q[0])), an = L(R(q[1], q[0])), al = L(R(q[3], q[0]));
        const o = { i, q, n, eu, ev, an, al, tipo: z.t, b: z.b, cav: z.cav, capa: z.e, z, t: 0, v: 0, meta: 0, asoma: 0, g };
        if (z.t === 'c') { o.max = z.s || Math.min(c.p * .78, .3); o.rig = 34; }
        else if (z.t === 'd') { o.max = z.s || an * .97; o.rig = 22; }
        else {
          const [a, b, l] = z.b === 'i' ? [q[0], q[3], eu] : z.b === 'd' ? [q[1], q[2], E(eu, -1)] : z.b === 's' ? [q[0], q[1], ev] : [q[3], q[2], E(ev, -1)];
          o.eje = U(R(b, a)); o.pto = a; o.sg = Math.sign(P(X(o.eje, l), n)) || 1; o.max = (z.s || (z.b === 's' ? 84 : 88)) * Math.PI / 180; o.rig = Math.max(an, al) > .7 ? 17 : 24;
        }
        return o;
      });
    }
    pose(o, t = o.t) {
      const k = t * o.max; if (t < 1e-5) return QUIETO;
      return o.tipo === 'c' ? correr(E(o.n, k)) : o.tipo === 'd' ? correr(S(E(o.eu, k * (o.b === 'i' ? -1 : 1)), E(o.n, 0))) : girar(o.pto, o.eje, k * o.sg);
    }
    // cuanta luz deja pasar cada pieza
    luzDe(o) { return o.tipo === 'c' ? .42 * Math.min(o.t * 1.4, 1) : Math.sin(Math.min(o.t * o.max, Math.PI / 2) / 2) * 1.414; }
    mover(dt) {   // resorte con freno, como una bisagra con cierre suave
      let vivo = false; dt = Math.min(dt, .05);
      for (const o of this.piezas) {
        const m = lim(o.meta + (o.meta < .5 ? o.asoma : -o.asoma), 0, 1); if (Math.abs(m - o.t) < 4e-4 && Math.abs(o.v) < 2e-3) { if (o.t !== m) { o.t = m; vivo = true; } o.v = 0; continue; }
        for (let k = 0; k < 4; k++) { const h = dt / 4; o.v += (o.rig * (m - o.t) - 2 * Math.sqrt(o.rig) * .96 * o.v) * h; o.t += o.v * h; if (o.t < 0) { o.t = 0; o.v = 0; } if (o.t > 1) { o.t = 1; o.v = 0; } }
        vivo = true;
      }
      return vivo;
    }
    rayo(x, y) {   // x, y de 0 a 1 dentro del lienzo
      const v = this.vista, [ex, ey, ez] = this.ojo, av = this.avance, D = this.op.vidrio, g = this.datos.f / D;
      const px = (v[0] + (x - .5) * v[2]) / g, py = (v[1] + (y - .5) * v[3]) / g;   // punto del vidrio
      return { o: [ex, ey, ez + av], d: U([px - ex, py - ey, D - ez]) };
    }
    bajo(x, y) {   // pieza que esta bajo el puntero, o -1
      if (!this.vista || !this.piezas.length) return null; const { o, d } = this.rayo(x, y); let m = Infinity, r = null;
      for (const c of this.datos.capas) for (let i = 0; i < c.length; i += 9) m = Math.min(m, tri(o, d, c.slice(i, i + 3), c.slice(i + 3, i + 6), c.slice(i + 6, i + 9)));
      m += .012; const abiertas = [];
      for (const z of this.piezas) { const u = this.pose(z), k = cuadro(o, d, z.q.map(p => por(u, p))); if (k < m) { m = k; r = { pieza: z, p: S(o, E(d, k)), en: 'frente' }; } if (z.t > .3) abiertas.push(z); }
      // tocar el hueco de una puerta abierta la cierra
      if (!r) for (const z of abiertas) { const k = cuadro(o, d, z.q); if (k < m) { m = k; r = { pieza: z, p: S(o, E(d, k)), en: 'hueco' }; } }
      return r;
    }
    // el mismo punto de una pieza, en la pieza cerrada y en la pantalla con la pieza abierta t
    local(o, p) { const u = this.pose(o), d = [p[0] - u[12], p[1] - u[13], p[2] - u[14]]; return [u[0] * d[0] + u[1] * d[1] + u[2] * d[2], u[4] * d[0] + u[5] * d[1] + u[6] * d[2], u[8] * d[0] + u[9] * d[1] + u[10] * d[2]]; }
    enPantalla(o, l, t) { return this.aPantalla(por(this.pose(o, t), l)); }
    recorrido(o, l) {   // cuanto viaja en pantalla al abrirse del todo; en una puerta se mide el borde libre, a la altura del punto agarrado
      let p = l; if (o.eje) { const d = R(l, o.pto), a = P(d, o.eje); p = S(S(o.pto, E(o.eje, a)), E(U(R(d, E(o.eje, a))), o.b === 's' || o.b === 'f' ? o.al : o.an)); }
      const a = this.enPantalla(o, p, 0), b = this.enPantalla(o, p, 1); return [b[0] - a[0], b[1] - a[1]];
    }
    aPantalla(p) { const m = this.m, w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [((m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w + 1) / 2, (1 - (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w) / 2]; }

    /* ---------- placa de video ---------- */
    programa(vs, fs, un, at) {
      const gl = this.gl, pr = gl.createProgram(), u = {};
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(pr, h); }
      at.forEach((n, i) => gl.bindAttribLocation(pr, i, n)); gl.linkProgram(pr); for (const n of un) u[n] = gl.getUniformLocation(pr, n); return { pr, u };
    }
    malla(datos, tam) {   // tam = cantidad de numeros de cada atributo
      const gl = this.gl, vao = gl.createVertexArray(), paso = tam.reduce((a, b) => a + b); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(datos), gl.STATIC_DRAW);
      let c = 0; tam.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, paso * 4, c * 4); c += n; }); return { vao, n: datos.length / paso };
    }
    async preparar(fotos) {   // de a poco: una textura por vez, para que el movimiento no se trabe
      const gl = this.gl, d = this.datos, an = gl.getExtension('EXT_texture_filter_anisotropic');
      this.pF = this.programa(VS, FS, ['m', 'u', 'k', 'f', 'luz', 'pl', 'som', 'alfa'], ['p']);
      const textura = foto => {
        const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, foto); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
        foto.close?.(); return tex;
      }, parte = (j = [0, 0, d.w, d.h]) => [(d.cx ?? d.w / 2) - j[0], (d.cy ?? d.h / 2) - j[1], j[2], j[3]];   // que parte de la foto trae cada textura
      const capas = []; for (const [i, v] of d.capas.entries()) { await pausa(); capas.push({ ...this.malla(v, [3]), tex: textura(fotos[i]), k: parte(d.cajas?.[i]) }); }
      this.capas = capas; await pausa(); this.calco = d.cal ? { tex: textura(fotos[d.capas.length]), k: parte(d.cal) } : null;
      if (this.piezas.length) { await pausa(); this.prepararPiezas(); await pausa(); }
      gl.enable(gl.DEPTH_TEST); this.lista = true; this.medir(); this.dibujar();
    }
    prepararPiezas() {
      const d = this.datos, lu = d.luz || {}, sol = U(lu.sol || [-.3, -.35, -1]), arriba = d.piso ? U(d.piso.slice(3)) : [0, -1, 0];
      this.pM = this.programa(VM, FM, ['m', 'u', 'e', 'sol', 'arriba', 'ew', 'pl', 'fondo'], ['p', 'n', 'c', 'k']); this.pO = this.programa(VO, FO, ['m', 'z'], ['p', 's']); this.sol = sol; this.arriba = arriba;
      const srgb = c => c.map(v => v / 255);
      const cara = (o, a, b, c, e, n, col, k) => { for (const p of [a, b, c, a, c, e]) o.push(...p, ...n, ...col, k); };
      const caja = (o, p, ex, ey, ez, col, kk) => {   // caja con esquina p y aristas ex, ey, ez; kk = tipo de luz de cada cara
        const f = (a, x, y, n, k) => k >= 0 && cara(o, a, S(a, x), S(S(a, x), y), S(a, y), U(n), col, k);
        f(p, ex, ey, E(ez, -1), kk[0]); f(S(p, ez), ex, ey, ez, kk[1]); f(p, ez, ey, E(ex, -1), kk[2]); f(S(p, ex), ez, ey, ex, kk[3]); f(p, ex, ez, E(ey, -1), kk[4]); f(S(p, ey), ex, ez, ey, kk[5]);
      };
      this.cavs = d.cav.map((c, i) => {
        const q = [0, 3, 6, 9].map(j => c.q.slice(j, j + 3)), n = c.n, g = this.piezas[0].g, B = (u, v, w) => R(mez(mez(q[0], q[1], u), mez(q[3], q[2], u), v), E(n, w));
        const an = L(R(q[1], q[0])), al = L(R(q[3], q[0])), eu = U(R(q[1], q[0])), ev = U(R(q[3], q[0])), gu = g / an, gv = g / al, can = srgb(c.can), cue = srgb(c.cue), fon = srgb(c.fon || c.cue), W = c.p, o = [], z = g * 1.05;
        // canto de las placas de al lado y borde del cuerpo
        const m = [B(0, 0, 0), B(1, 0, 0), B(1, 1, 0), B(0, 1, 0)], h = [B(0, 0, z), B(1, 0, z), B(1, 1, z), B(0, 1, z)], a = .55, x0 = gu * a, x1 = 1 - gu * a, y0 = gv * a, y1 = 1 - gv * a, r = [B(x0, y0, z), B(x1, y0, z), B(x1, y1, z), B(x0, y1, z)];
        const nn = [ev, E(eu, -1), E(ev, -1), eu], os = can.map(v => v * .62); for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; cara(o, m[k], m[j], h[j], h[k], nn[k], os, 0); cara(o, h[k], h[j], r[j], r[k], n, can, 0); }
        const dentro = [], partes = [], cols = [x0, ...(c.div || []), x1];
        for (let k = 0; k + 1 < cols.length; k++) {
          const u0 = cols[k] + (k ? gu / 2 : 0), u1 = cols[k + 1] - (k + 2 < cols.length ? gu / 2 : 0), es = c.est ? (Array.isArray(c.est[0]) ? c.est[k] : c.est) : [], fil = [y0, ...es, y1];
          if (k) cara(o, B(cols[k] - gu / 2, y0, z), B(cols[k] + gu / 2, y0, z), B(cols[k] + gu / 2, y1, z), B(cols[k] - gu / 2, y1, z), n, can, 0);
          for (let l = 0; l + 1 < fil.length; l++) {
            const v0 = fil[l] + (l ? gv / 2 : 0), v1 = fil[l + 1] - (l + 2 < fil.length ? gv / 2 : 0);
            if (l) cara(o, B(u0, fil[l] - gv / 2, z), B(u1, fil[l] - gv / 2, z), B(u1, fil[l] + gv / 2, z), B(u0, fil[l] + gv / 2, z), n, can, 0);
            const ini = dentro.length / 10, K = B;
            cara(dentro, K(u0, v0, z), K(u0, v0, W), K(u0, v1, W), K(u0, v1, z), eu, cue, 1); cara(dentro, K(u1, v0, z), K(u1, v0, W), K(u1, v1, W), K(u1, v1, z), E(eu, -1), cue, 1);
            cara(dentro, K(u0, v0, z), K(u1, v0, z), K(u1, v0, W), K(u0, v0, W), ev, cue, 1); cara(dentro, K(u0, v1, z), K(u1, v1, z), K(u1, v1, W), K(u0, v1, W), E(ev, -1), cue, 1);
            cara(dentro, K(u0, v0, W), K(u1, v0, W), K(u1, v1, W), K(u0, v1, W), n, fon, 1);
            const [bl, bf] = Array.isArray(c.bar) ? c.bar : [0, c.bar];
            if (bf && !k && l === bl) {   // barral: en que estante va y a que altura
              const rr = .0085, y = v0 + bf * (v1 - v0), pr = W * .5; for (let s = 0; s < 8; s++) { const A = s * Math.PI / 4, B2 = A + Math.PI / 4, f = t => S(E(n, Math.cos(t)), E(ev, Math.sin(t))), p = (u, t) => S(K(u, y, pr), E(f(t), rr)); cara(dentro, p(u0, A), p(u1, A), p(u1, B2), p(u0, B2), f(A + Math.PI / 8), [.78, .78, .79], 2); }
            }
            partes.push({ ini, n: dentro.length / 10 - ini, r: [u0, v0, u1, v1] });
          }
        }
        const marco = o.length / 10; for (const p of partes) p.ini += marco; for (const v of dentro) o.push(v);
        return { ...this.malla(o, [3, 3, 3, 1]), marco, partes, B, z, i };
      });
      for (const o of this.piezas) {
        const { q, n, eu, ev, an, al, g, z, tipo } = o, c = d.cav[o.cav], col = srgb(z.can || z.col.map(v => Math.min(v * 1.02, 255))), b = q.map(p => R(p, E(n, g))), ds = z.dor ? srgb(z.dor) : z.dor === null || tipo === 'c' ? srgb(c.cue) : col, G = [];
        o.frente = this.malla([q[0], q[1], q[2], q[0], q[2], q[3]].flat(), [3]);
        if (z.vid) {   // con vidrio: el marco por un lado y el vidrio por otro, que se aclara al abrir
          const [x0, y0, x1, y1] = z.vid, K = (x, y, w = 0) => R(mez(mez(q[0], q[1], x), mez(q[3], q[2], x), y), E(n, w)), tiras = [[0, 0, 1, y0], [0, y1, 1, 1], [0, y0, x0, y1], [x1, y0, 1, y1]];
          o.marco = this.malla(tiras.flatMap(([a, b, c, d]) => [K(a, b), K(c, b), K(c, d), K(a, b), K(c, d), K(a, d)]).flat(), [3]); o.vidrio = this.malla([K(x0, y0), K(x1, y0), K(x1, y1), K(x0, y0), K(x1, y1), K(x0, y1)].flat(), [3]);
          for (const [a, b, c, d] of tiras) cara(G, K(a, b, g), K(c, b, g), K(c, d, g), K(a, d, g), E(n, -1), ds, 0);
          cara(G, K(x0, y0), K(x1, y0), K(x1, y0, g), K(x0, y0, g), ev, col, 0); cara(G, K(x0, y1), K(x1, y1), K(x1, y1, g), K(x0, y1, g), E(ev, -1), col, 0); cara(G, K(x0, y0), K(x0, y1), K(x0, y1, g), K(x0, y0, g), eu, col, 0); cara(G, K(x1, y0), K(x1, y1), K(x1, y1, g), K(x1, y0, g), E(eu, -1), col, 0);
        } else cara(G, b[0], b[1], b[2], b[3], E(n, -1), ds, tipo === 'c' ? 1 : 0);
        cara(G, q[0], q[1], b[1], b[0], E(ev, -1), col, 0); cara(G, q[3], q[2], b[2], b[3], ev, col, 0); cara(G, q[0], q[3], b[3], b[0], E(eu, -1), col, 0); cara(G, q[1], q[2], b[2], b[1], eu, col, 0);
        if (tipo === 'c') {   // cajon: costados, fondo y contrafrente
          const e = g * .82, x = g * 1.5, y = al * .22, h = al * .62, pr = Math.min(c.p - .03, o.max * 1.12), blanco = srgb(z.caj || c.cue), p0 = S(S(b[0], E(eu, x)), E(ev, y)), w = an - 2 * x, nI = E(n, -pr);
          caja(G, p0, E(eu, e), E(ev, h), nI, blanco, [-1, 0, 0, 1, 0, 0]); caja(G, S(p0, E(eu, w - e)), E(eu, e), E(ev, h), nI, blanco, [-1, 0, 1, 0, 0, 0]);
          caja(G, S(S(p0, E(eu, e)), nI), E(eu, w - 2 * e), E(ev, h), E(n, e), blanco, [0, 1, -1, -1, 0, 0]);
          cara(G, S(S(p0, E(eu, e)), E(ev, h - e)), S(S(p0, E(eu, w - e)), E(ev, h - e)), S(S(S(p0, E(eu, w - e)), E(ev, h - e)), nI), S(S(S(p0, E(eu, e)), E(ev, h - e)), nI), E(ev, -1), blanco, 1);
          cara(G, S(S(p0, E(eu, e)), E(ev, h)), S(S(p0, E(eu, w - e)), E(ev, h)), S(S(S(p0, E(eu, w - e)), E(ev, h)), nI), S(S(S(p0, E(eu, e)), E(ev, h)), nI), ev, blanco.map(v => v * .8), 0);
          o.arr = [S(p0, E(eu, e)), S(p0, E(eu, w - e))];
        } else if (tipo !== 'd' && z.b !== 's' && z.b !== 'f') {   // bisagras
          const a = o.pto, l = z.b === 'i' ? eu : E(eu, -1), nb = al > .8 ? 4 : 2; for (let k = 0; k < nb; k++) { const v = nb === 2 ? .14 + .72 * k : .07 + .286 * k, p = S(S(R(a, E(n, g)), E(l, .012)), E(ev, al * v)); caja(G, p, E(l, .034), E(ev, .02), E(n, -.009), [.72, .72, .71], [0, 0, 0, 0, 0, 0]); }
        }
        if (z.cal) { const k = [0, 3, 6, 9].map(j => z.cal.slice(j, j + 3)); o.calco = this.malla([k[0], k[1], k[2], k[0], k[2], k[3]].flat(), [3]); }
        if (z.tir) this.tirador(G, o, z.tir, caja);
        o.caja = this.malla(G, [3, 3, 3, 1]);
        // sombra sobre el mueble: del lado de la bisagra, o debajo del cajon
        const es = z.esp, sm = [], put = (a, b, c2, d2, s) => { for (const [p, w] of [[a, s[0]], [b, s[1]], [c2, s[2]], [a, s[0]], [c2, s[2]], [d2, s[3]]]) sm.push(...p, ...w); }, Q = (x, y) => S(S(q[0], E(eu, x)), E(ev, y));
        if (tipo === 'c' || z.b === 's') { const y = Math.min(es[3] - al, .5), x0 = Math.max(es[0], -.12), x1 = Math.min(es[1], an + .12); if (y > .005 && tipo === 'c') put(Q(x0, al), Q(x1, al), Q(x1, al + y), Q(x0, al + y), [[0, x0], [0, x1], [y, x1], [y, x0]]); o.som = [an]; }
        else if (tipo === 'p') { const iz = z.b === 'i', x = Math.min(iz ? -es[0] : es[1] - an, .55), y0 = Math.max(es[2], -.2), y1 = Math.min(es[3], al + .2), bx = iz ? 0 : an, sg = iz ? -1 : 1; if (x > .005) put(Q(bx, y0), Q(bx + sg * x, y0), Q(bx + sg * x, y1), Q(bx, y1), [[0, y0], [x, y0], [x, y1], [0, y1]]); o.som = [al]; }
        o.sombra = sm.length ? this.malla(sm, [3, 2]) : null;
      }
    }
    tirador(G, o, t, caja) {   // barra separada del frente: t = [x0, y0, x1, y1, grueso, salida, color]
      const { q, eu, ev, n, an, al } = o, c = t.slice(6).map(v => v / 255), a = S(S(q[0], E(eu, t[0] * an)), E(ev, t[1] * al)), ver = Math.abs(t[3] - t[1]) * al > Math.abs(t[2] - t[0]) * an, lg = ver ? (t[3] - t[1]) * al : (t[2] - t[0]) * an, w = t[4], s = t[5], el = ver ? ev : eu, et = ver ? eu : ev;
      const gr = w > .015, h = gr ? s : w * .7, p = S(R(a, E(et, w / 2)), E(n, s - h)); caja(G, p, E(et, w), E(el, lg), E(n, h), c, [0, gr ? -1 : 0, 0, 0, 0, 0]);
      if (gr) { const f = S(p, E(n, h)); o.barra = this.malla([f, S(f, E(et, w)), S(S(f, E(et, w)), E(el, lg)), f, S(S(f, E(et, w)), E(el, lg)), S(f, E(el, lg))].flat(), [3]); return; }   // tirador macizo: adelante lleva la foto
      for (const k of [.06, .94]) caja(G, S(R(a, E(et, w * .35)), E(el, lg * k - w * .35)), E(et, w * .7), E(el, w * .7), E(n, s - w * .6), c, [-1, 0, 0, 0, 0, 0]);
    }
    medir() {
      const r = this.c.getBoundingClientRect(); if (!r.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.c.width = Math.round(r.width * dpr); this.c.height = Math.round(r.height * dpr);
      if (!this.datos) return;
      const { w, h } = this.datos, cx = this.datos.cx ?? w / 2, cy = this.datos.cy ?? h / 2, asp = r.width / r.height, cual = v => typeof v === 'function' ? v(asp) : v, z = cual(this.op.zoom) || 1.12, foco = cual(this.op.foco) || [.5, .5], b = this.op.borde ?? (1 - 1 / 1.12) / 2;
      let vh = h / z, vw = vh * asp; const tw = w * (1 - 2 * b), th = h * (1 - 2 * b); if (vw > tw) { vw = tw; vh = vw / asp; } if (vh > th) { vh = th; vw = vh * asp; }
      const mx = vw / 2 + w * b, my = vh / 2 + h * b;
      this.vista = [lim(foco[0] * w, mx, w - mx) - cx, lim(foco[1] * h, my, h - my) - cy, vw, vh];
    }
    dibujar() {
      if (!this.lista || !this.vista) return;
      const gl = this.gl, d = this.datos, D = this.op.vidrio, [ex, ey, ez] = this.ojo, [cx, cy, vw, vh] = this.vista, g = d.f / D, av = this.avance;
      const n = .06, l = 12, sx = 2 / vw, sy = -2 / vh, a = (l + n) / (l - n), b = -2 * l * n / (l - n);
      // proyeccion descentrada: el vidrio queda fijo y se mueve quien mira
      const X = [g * (D - ez) * sx, 0, (g * ex - cx) * sx, 0], Y = [0, g * (D - ez) * sy, (g * ey - cy) * sy, 0];
      X[3] = (-g * ex * (D - ez) - (g * ex - cx) * ez) * sx; Y[3] = (-g * ey * (D - ez) - (g * ey - cy) * ez) * sy;
      const m = this.m = new Float32Array([X[0], 0, 0, 0, 0, Y[1], 0, 0, X[2], Y[2], a, 1, X[3] - X[2] * av, Y[3] - Y[2] * av, b - a * (ez + av), -ez - av]), u = this.pF.u;
      gl.viewport(0, 0, this.c.width, this.c.height); gl.clearColor(.2, .19, .19, 1); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      gl.useProgram(this.pF.pr); gl.uniformMatrix4fv(u.m, false, m); gl.uniformMatrix4fv(u.u, false, QUIETO); gl.uniform1f(u.f, d.f); gl.uniform1f(u.luz, this.luz); gl.uniform1f(u.som, 0); gl.uniform1f(u.alfa, 1); gl.uniform4f(u.pl, 0, 0, 0, 0);
      for (const c of this.capas) { gl.uniform4f(u.k, ...c.k); gl.bindVertexArray(c.vao); gl.bindTexture(gl.TEXTURE_2D, c.tex); gl.drawArrays(gl.TRIANGLES, 0, c.n); }
      // los tiradores de la foto son un calco: al abrir, su lugar lo toma el tirador en 3D
      if (this.calco) { this.pegar(true); for (const o of this.piezas) if (o.calco && o.t <= 1e-4) { gl.bindVertexArray(o.calco.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); } this.pegar(false); }
      const ab = this.piezas.filter(o => o.t > 1e-4); if (ab.length) this.dibujarPiezas(ab, m);
    }
    pegar(si) {
      const gl = this.gl, u = this.pF.u; if (!si) { gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthFunc(gl.LESS); return; }
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -60); gl.depthFunc(gl.LEQUAL); gl.uniform4f(u.k, ...this.calco.k); gl.bindTexture(gl.TEXTURE_2D, this.calco.tex);
    }
    dibujarPiezas(ab, m) {
      const gl = this.gl, d = this.datos, uM = this.pM.u, uO = this.pO.u, uF = this.pF.u;
      // 1. sombras sobre los frentes
      gl.useProgram(this.pO.pr); gl.uniformMatrix4fv(uO.m, false, m); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.depthFunc(gl.LEQUAL); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -120);
      for (const o of ab) { if (!o.sombra) continue; const k = o.t * o.max, s = o.tipo === 'c' ? k : o.an * Math.sin(k); gl.uniform4f(uO.z, Math.max(s, .001), o.som[0], o.tipo === 'c' ? .62 : .5 * Math.min(1, k * 1.5), 0); gl.bindVertexArray(o.sombra.vao); gl.drawArrays(gl.TRIANGLES, 0, o.sombra.n); }
      gl.disable(gl.BLEND);
      // 2. la boca de cada mueble abierto se marca, y se borra la profundidad para poder ver adentro
      const cv = [...new Set(ab.map(o => o.cav))]; gl.useProgram(this.pF.pr); gl.enable(gl.STENCIL_TEST); gl.colorMask(false, false, false, false); gl.polygonOffset(-2, -260); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
      for (const o of ab) { gl.stencilFunc(gl.ALWAYS, o.cav + 1, 255); gl.bindVertexArray(o.frente.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); }
      gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); gl.depthMask(true); gl.depthFunc(gl.ALWAYS); gl.depthRange(1, 1);
      for (const o of ab) { gl.stencilFunc(gl.EQUAL, o.cav + 1, 255); gl.bindVertexArray(o.frente.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); }
      gl.depthRange(0, 1); gl.depthFunc(gl.LESS); gl.colorMask(true, true, true, true); gl.disable(gl.POLYGON_OFFSET_FILL);
      // 3. el interior
      gl.useProgram(this.pM.pr); gl.uniformMatrix4fv(uM.m, false, m); gl.uniform3fv(uM.sol, this.sol); gl.uniform3fv(uM.arriba, this.arriba); const em = new Float32Array(36);
      for (const i of cv) {
        const c = this.cavs[i], ps = ab.filter(o => o.cav === i); gl.stencilFunc(gl.EQUAL, i + 1, 255); gl.bindVertexArray(c.vao); gl.uniformMatrix4fv(uM.u, false, QUIETO);
        gl.uniform4f(uM.pl, 0, 0, 0, -1); gl.uniform1f(uM.fondo, .9); gl.uniform3f(uM.ew, 0, 0, 0); gl.uniform3fv(uM.e, em); gl.drawArrays(gl.TRIANGLES, 0, c.marco);
        c.partes.forEach(p => {
          const w = []; for (const o of ps) { const r = o.z.r, x0 = Math.max(r[0], p.r[0]), y0 = Math.max(r[1], p.r[1]), x1 = Math.min(r[2], p.r[2]), y1 = Math.min(r[3], p.r[3]); if (x1 - x0 > .004 && y1 - y0 > .004) w.push([this.luzDe(o), x0, y0, x1, y1]); }
          w.sort((a, b) => a[1] - b[1] || a[2] - b[2]);
          while (w.length > 3) {   // hasta tres bocas por estante: si hay mas, se juntan dos vecinas
            const ar = v => (v[3] - v[1]) * (v[4] - v[2]), a = w.shift(), b = w.shift(), l = (a[0] * ar(a) + b[0] * ar(b)) / (ar(a) + ar(b)); w.unshift([l, Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3]), Math.max(a[4], b[4])]);
          }
          em.fill(0); w.forEach(([, x0, y0, x1, y1], k) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([x, y], h) => em.set(c.B(x, y, c.z), (k * 4 + h) * 3)));
          gl.uniform3fv(uM.e, em); gl.uniform3f(uM.ew, w[0]?.[0] || 0, w[1]?.[0] || 0, w[2]?.[0] || 0); gl.uniform1f(uM.fondo, .25 + .6 * Math.max(...w.map(v => v[0]), 0)); gl.drawArrays(gl.TRIANGLES, p.ini, p.n);
        });
      }
      gl.disable(gl.STENCIL_TEST);
      // 4. las puertas y los cajones
      for (const o of ab) {
        const u = this.pose(o), pn = P(o.q[0], o.n); gl.useProgram(this.pM.pr); gl.uniformMatrix4fv(uM.u, false, u); gl.uniform4f(uM.pl, ...o.n, pn); gl.uniform1f(uM.fondo, 1);
        if (o.arr) { const k = o.t * o.max, [a, b] = o.arr, f = S(a, E(o.n, o.g)), h = S(b, E(o.n, o.g)); em.set([...f, ...h, ...S(b, E(o.n, k)), ...S(a, E(o.n, k))]); gl.uniform3fv(uM.e, em); gl.uniform3f(uM.ew, 1.25, 0, 0); }
        gl.bindVertexArray(o.caja.vao); gl.drawArrays(gl.TRIANGLES, 0, o.caja.n);
        gl.useProgram(this.pF.pr); gl.uniformMatrix4fv(uF.u, false, u); gl.uniform4f(uF.pl, ...o.n, pn); const sn = o.tipo === 'c' || o.tipo === 'd' ? 0 : Math.sin(Math.min(o.t * o.max, Math.PI / 2)); gl.uniform1f(uF.som, .42 * sn);
        const nn = [u[0] * o.n[0] + u[4] * o.n[1] + u[8] * o.n[2], u[1] * o.n[0] + u[5] * o.n[1] + u[9] * o.n[2], u[2] * o.n[0] + u[6] * o.n[1] + u[10] * o.n[2]], lz = v => .74 + .26 * P(v, this.sol); gl.uniform1f(uF.luz, this.luz * Math.pow(lz(nn) / lz(o.n), .7));
        gl.uniform4f(uF.k, ...this.capas[o.capa].k); const fr = o.marco || o.frente; gl.bindVertexArray(fr.vao); gl.bindTexture(gl.TEXTURE_2D, this.capas[o.capa].tex); gl.drawArrays(gl.TRIANGLES, 0, fr.n);
        if (o.barra) { gl.uniform4f(uF.k, ...this.calco.k); gl.bindTexture(gl.TEXTURE_2D, this.calco.tex); gl.bindVertexArray(o.barra.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); }
        const cl = 1 - o.t * o.max / (o.tipo === 'c' ? .05 : .16); if (o.calco && cl > 0) { this.pegar(true); gl.enable(gl.BLEND); gl.uniform1f(uF.alfa, cl); gl.bindVertexArray(o.calco.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.uniform1f(uF.alfa, 1); gl.disable(gl.BLEND); this.pegar(false); }
      }
      // 5. los vidrios, al final: cerrados son la foto, abiertos dejan ver lo de atras
      const vs = ab.filter(o => o.vidrio); if (vs.length) {
        gl.useProgram(this.pF.pr); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(uF.som, 0); gl.uniform1f(uF.luz, this.luz);
        for (const o of vs) { const k = lim(o.t * 2.6, 0, 1); gl.uniformMatrix4fv(uF.u, false, this.pose(o)); gl.uniform1f(uF.alfa, 1 - .66 * k * k * (3 - 2 * k)); gl.uniform4f(uF.k, ...this.capas[o.capa].k); gl.bindVertexArray(o.vidrio.vao); gl.bindTexture(gl.TEXTURE_2D, this.capas[o.capa].tex); gl.drawArrays(gl.TRIANGLES, 0, 6); }
        gl.uniform1f(uF.alfa, 1); gl.disable(gl.BLEND); gl.depthMask(true);
      }
      gl.depthFunc(gl.LESS); gl.depthMask(true);
    }
  }
  window.Ventana = Ventana;
})();
