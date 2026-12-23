// Randări 3D ilustrative pentru articole (three.js, rulate în Chromium de generate.mjs).
// Unitatea e metrul. Fiecare scenă primește { THREE, add, box, cyl, ... } și întoarce camera.
// Sunt imagini de principiu, nu proiecte: dimensiunile vizibile urmează articolul, unde există.
export function build(name, T, scene) {
  const C = {
    asphalt: 0x3a3e44, old: 0x474b51, walk: 0x9aa0a6, grass: 0x6f8a52, white: 0xf4f5f6, yellow: 0xf2c12e,
    rubber: 0x1d1f22, conc: 0xb9bcbf, concD: 0x9a9da1, earth: 0x8a6b4b, earthD: 0x6f553b, stone: 0x8d9095,
    red: 0xc8372d, wall: 0xe3ddd2, roof: 0x9c5a45, steel: 0x7d868f, orange: 0xe8772e,
  };
  const mat = (c, r = 0.85, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const put = (g, c, x, y, z, o = {}) => {
    const me = new T.Mesh(g, c.isMaterial ? c : mat(c, o.r, o.m));
    me.position.set(x, y, z); if (o.ry) me.rotation.y = o.ry; if (o.rx) me.rotation.x = o.rx; if (o.rz) me.rotation.z = o.rz;
    me.castShadow = o.cast !== false; me.receiveShadow = true; scene.add(me); return me;
  };
  // y = baza obiectului
  const box = (w, h, d, c, x, y, z, o) => put(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, o);
  const cyl = (r, h, c, x, y, z, o = {}) => put(new T.CylinderGeometry(o.rt ?? r, r, h, o.seg ?? 48), c, x, y + h / 2, z, o);
  const extr = (pts, depth, c, x, y, z, o = {}) => {
    const s = new T.Shape(pts.map(([a, b]) => new T.Vector2(a, b)));
    return put(new T.ExtrudeGeometry(s, { depth, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2 }), c, x, y, z, o);
  };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const tree = (x, z, s = 1) => { cyl(0.13 * s, 1.8 * s, 0x5d4a37, x, 0, z, { seg: 10 }); for (const [a, b, c, r] of [[0, 2.7, 0, 1.2], [0.6, 2.2, 0.3, 0.85], [-0.6, 2.3, -0.3, 0.9]]) put(new T.IcosahedronGeometry(r * s, 2), 0x5f7f46, x + a * s, b * s, z + c * s); };
  const house = (x, z, w, d, h, ry = 0) => {
    const g = new T.Group(); const a = new T.Mesh(new T.BoxGeometry(w, h, d), mat(C.wall)); a.position.y = h / 2; g.add(a);
    const s = new T.Shape([new T.Vector2(-w / 2 - 0.4, 0), new T.Vector2(w / 2 + 0.4, 0), new T.Vector2(0, w * 0.32)]);
    const r = new T.Mesh(new T.ExtrudeGeometry(s, { depth: d + 0.8, bevelEnabled: false }), mat(C.roof)); r.position.set(0, h, -d / 2 - 0.4); g.add(r);
    for (const zx of [-w / 4, w / 4]) { const f = new T.Mesh(new T.BoxGeometry(1.1, 1.3, 0.08), mat(0x4b5a68, 0.3)); f.position.set(zx, h * 0.55, d / 2); g.add(f); const k = f.clone(); k.position.z = -d / 2; g.add(k); }
    g.traverse((m) => { m.castShadow = m.receiveShadow = true; }); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  };
  const car = (x, z, ry, c, y = 0) => {
    const g = new T.Group(); const p = (w, h, d, cc, px, py, pz, r = 0.35) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(cc, r, 0.2)); m.position.set(px, py, pz); m.castShadow = true; g.add(m); };
    p(1.8, 0.6, 4.3, c, 0, 0.68, 0); p(1.6, 0.55, 2.2, 0x23282e, 0, 1.22, -0.15, 0.15); p(1.5, 0.06, 1.9, c, 0, 1.52, -0.15);
    p(1.5, 0.14, 0.05, 0xfff3c4, 0, 0.75, 2.16); p(1.5, 0.14, 0.05, 0xb5231b, 0, 0.75, -2.16);
    for (const [a, b] of [[-0.85, 1.35], [0.85, 1.35], [-0.85, -1.35], [0.85, -1.35]]) { const w = new T.Mesh(new T.CylinderGeometry(0.33, 0.33, 0.24, 24), mat(0x15171a)); w.rotation.z = Math.PI / 2; w.position.set(a, 0.33, b); g.add(w); }
    g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
  };
  const person = (x, z, c) => { cyl(0.16, 0.85, 0x2e3a4a, x, 0, z, { seg: 14 }); cyl(0.24, 0.62, c, x, 0.82, z, { seg: 14, rt: 0.2 }); put(new T.SphereGeometry(0.14, 18, 14), 0xd9a98a, x, 1.6, z); };
  const post = (x, z, y = 0, h = 0.8) => { cyl(0.12, 0.05, C.rubber, x, y, z, { seg: 20 }); cyl(0.045, h, C.orange, x, y + 0.04, z, { seg: 18, r: 0.5 }); cyl(0.048, 0.1, C.white, x, y + h * 0.55, z, { seg: 18 }); cyl(0.048, 0.1, C.white, x, y + h * 0.78, z, { seg: 18 }); };
  const signPole = (x, z, kind, ry = 0) => {
    cyl(0.035, 2.5, C.steel, x, 0, z, { seg: 12 });
    const g = new T.Group();
    if (kind === 'gir') { const d = new T.Mesh(new T.CylinderGeometry(0.33, 0.33, 0.03, 36), mat(0x1f56a8, 0.5)); d.rotation.x = Math.PI / 2; g.add(d); const a = new T.Mesh(new T.TorusGeometry(0.17, 0.028, 10, 36, 5), mat(C.white)); a.position.z = 0.02; g.add(a); }
    if (kind === 'ced') { const t = (r, c, z0) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, 0.02, 3), mat(c, 0.5)); m.rotation.x = Math.PI / 2; m.position.z = z0; m.rotation.z = 0; g.add(m); }; t(0.42, C.red, 0); t(0.29, C.white, 0.012); g.children.forEach((m) => { m.rotation.set(Math.PI / 2, 0, 0); }); }
    if (kind === 'oc') { const d = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.03, 36), mat(0x1f56a8, 0.5)); d.rotation.x = Math.PI / 2; g.add(d); const a = new T.Mesh(new T.BoxGeometry(0.06, 0.3, 0.02), mat(C.white)); a.position.z = 0.02; a.rotation.z = 0.8; g.add(a); }
    g.position.set(x, 2.3, z + 0.05); g.rotation.y = ry; scene.add(g);
  };
  const ringSeg = (r0, r1, a0, a1, h, c, y, x = 0, z = 0) => {
    const s = new T.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true);
    put(new T.ExtrudeGeometry(s, { depth: h - 0.02, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 14 }), c, x, y, z, { rx: -Math.PI / 2 });
  };
  const zebra = (x, z, len, alongX) => { for (let i = -len / 2 + 0.35; i < len / 2; i += 1) alongX ? box(0.5, 0.012, 3, C.white, x + i, 0.012, z, { cast: false }) : box(3, 0.012, 0.5, C.white, x, 0.012, z + i, { cast: false }); };

  if (name === 'girație-modulară') {
    box(120, 0.2, 120, C.grass, 0, -0.35, 0);
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { box(50, 0.15, 50, C.walk, a * 28.7, -0.02, b * 28.7); box(46, 0.05, 46, C.grass, a * 30.8, 0.11, b * 30.8); }
    box(120, 0.1, 7.4, C.asphalt, 0, -0.1, 0); box(7.4, 0.1, 120, C.asphalt, 0, -0.099, 0);
    // colțuri rotunjite și inelul carosabil existent
    cyl(11.5, 0.012, C.asphalt, 0, 0.128, 0, { cast: false, seg: 96 });
    const y = 0.14;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ringSeg(2.15, 3, a + 0.012, a + Math.PI / 6 - 0.012, 0.1, i % 2 ? C.white : C.red, y); }
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ringSeg(0.55, 2.12, a + 0.01, a + Math.PI / 4 - 0.01, 0.13, C.rubber, y); }
    cyl(0.5, 0.15, C.yellow, 0, y, 0);
    for (const k of [0, 1, 2, 3]) {
      const a = (k * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a);
      const at = (u, v) => [c * u - s * v, s * u + c * v];
      for (let i = 0; i < 5; i++) { const [x, z] = at(12.6 + i * 1.25, 0); box(1.2, 0.12, 1.1 - i * 0.13, i % 2 ? C.rubber : C.yellow, x, i < 0 ? y : 0.01, z, { ry: -a }); }
      for (const u of [12.6, 14.5, 16.6]) { const [x, z] = at(u, 0); post(x, z, 0.12, 0.7); }
      for (let i = 0; i < 9; i++) { const [x, z] = at(21 + i * 3.2, 0); box(1.6, 0.012, 0.12, C.white, x, 0.006, z, { ry: -a, cast: false }); }
      const [sx, sz] = at(12.4, 4.7); signPole(sx, sz, k % 2 ? 'gir' : 'gir', Math.PI / 5);
    }
    zebra(0, 20.2, 7.2, true); zebra(20.2, 0, 7.2, false);
    car(1.8, 27, Math.PI, 0xb9c2cc); car(-7.3, 2.6, 0.45, 0xb23a2f, 0.14); car(28, -1.8, -Math.PI / 2, 0x2f5d86); car(-26, 1.8, Math.PI / 2, 0xe9e9e6);
    house(17, -16, 9, 8, 4.6, 0.1); house(-17, -17, 10, 9, 5.2); house(-20, 17, 9, 8, 4.4, Math.PI / 2); house(30, -17, 9, 8, 4.6);
    for (const [x, z] of [[11.5, -9.5], [-12, -10], [-11, 11], [24, 8.5], [-24, 9], [9.5, -24], [22, -8.5]]) tree(x, z, 1.1);
    person(6.2, 20.4, 0x3f7f8f); person(5.2, 24, 0xc98a2d);
    return { pos: [11.5, 12.5, 20.5], look: [-0.3, -0.4, 1.4], fov: 40 };
  }

  if (name === 'separator-modular') {
    box(140, 0.2, 60, C.grass, 0, -0.35, 0); box(140, 0.1, 9, C.asphalt, 0, -0.1, 0);
    for (const s of [1, -1]) { box(140, 0.16, 2.6, C.walk, 0, -0.03, s * 5.8); box(140, 0.18, 0.15, C.concD, 0, -0.03, s * 4.57); }
    for (let i = 0; i < 26; i++) for (const s of [1, -1]) if (Math.abs(-60 + i * 5) > 3) box(2, 0.012, 0.1, C.white, -60 + i * 5, 0.006, s * 4.2, { cast: false });
    zebra(0, 0, 9, false);
    for (const dir of [1, -1]) {
      // refugiu: două capete modulare de o parte și de alta a trecerii
      for (let i = 0; i < 3; i++) box(1.0, 0.14, 1.9, i % 2 ? C.rubber : C.yellow, dir * (2.15 + i * 1.03), 0, 0);
      put(new T.CylinderGeometry(0.95, 0.95, 0.14, 40, 1, false, 0, Math.PI), C.rubber, dir * 4.72, 0.07, 0, { ry: dir > 0 ? 0 : Math.PI });
      signPole(dir * 3.2, 0, 'oc', 0.2); post(dir * 4.9, 0, 0.14, 0.75);
      for (let i = 0; i < 26; i++) { const x = dir * (6.8 + i * 1.05); box(1.0, 0.1, 0.28, i % 2 ? C.rubber : C.yellow, x, 0, 0); if (i % 3 === 0) post(x, 0, 0.1, 0.75); }
    }
    car(-13, 2.4, Math.PI / 2, 0xb23a2f); car(15, -2.4, -Math.PI / 2, 0xe9e9e6); car(29, -2.4, -Math.PI / 2, 0x2f5d86);
    person(0.3, 0.1, 0xc98a2d); person(-0.5, 0.35, 0x3f7f8f); person(0.2, 5.6, 0x8a4f7d); person(-7, 6, 0x4d6b3c);
    house(-16, -14, 10, 9, 4.8); house(2, -14.5, 11, 9, 5.4); house(19, -14, 9, 8, 4.4);
    for (const [x, z] of [[-8.5, -9], [10.5, -9], [27, -9], [-26, -9], [-15, 9.4], [16, 9.6]]) tree(x, z, 1.1);
    return { pos: [-8.5, 6.2, 12.5], look: [1.6, 0.2, -0.6], fov: 42 };
  }

  if (name === 'stâlpișori-flexibili') {
    box(120, 0.2, 80, C.grass, 0, -0.35, 0); box(120, 0.1, 10, C.asphalt, 0, -0.1, 0); box(8, 0.1, 44, C.asphalt, 0, -0.099, 26);
    box(120, 0.16, 3, C.walk, 0, -0.03, -6.5);
    for (const s of [1, -1]) { box(56, 0.16, 3, C.walk, s * 32, -0.03, 6.5); box(3, 0.16, 40, C.walk, s * 5.5, -0.03, 26); }
    for (let i = 0; i < 24; i++) if (Math.abs(-58 + i * 5) > 7) box(2, 0.012, 0.12, C.white, -58 + i * 5, 0.006, 0, { cast: false });
    // zonele neutralizate: suprafață marcată + stâlpișori pe contur
    const zone = (sx) => {
      const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(sx * 13, 0); s.lineTo(sx * 10, 2.4); s.lineTo(sx * 3.2, 2.4); s.quadraticCurveTo(sx * 0.2, 2.2, 0, -0.4);
      const g = new T.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: false });
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xe9c65a, roughness: 0.9, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(sx * 1.9, 0.004, 5); m.receiveShadow = true; scene.add(m);
      for (const [u, v] of [[0.5, 1], [1.2, 1.85], [2.4, 2.2], [3.9, 2.25], [5.5, 2.25], [7.1, 2.25], [8.7, 2.25], [10, 2.2], [11.1, 1.35], [12.1, 0.6]]) post(sx * (1.9 + u), 5 - v);
    };
    zone(1); zone(-1);
    for (let i = 0; i < 10; i++) post(-13 - i * 1.8, -3.3); for (let i = 0; i < 10; i++) post(13 + i * 1.8, -3.3);
    box(100, 0.012, 0.12, C.white, 0, 0.006, -3.3, { cast: false });
    zebra(0, 9, 7.6, true);
    car(-17, 2, Math.PI / 2, 0xb23a2f); car(12, -1.7, -Math.PI / 2, 0xe9e9e6); car(1.5, 17, Math.PI, 0x2f5d86);
    person(-2.6, 9, 0xc98a2d); person(5.4, 9.4, 0x3f7f8f); person(-5.6, 9.8, 0x8a4f7d);
    house(17, 17, 10, 9, 5); house(-12, -15, 10, 9, 5); house(5, -15.5, 11, 9, 4.6); house(22, -15, 9, 8, 5.2);
    for (const [x, z] of [[10, 11], [-3.5, -10], [14, -10], [-22, -10], [27, 11]]) tree(x, z, 1.05);
    return { pos: [-10, 10.5, 20], look: [0.6, -0.4, 3], fov: 42 };
  }

  if (name === 'kit-module') {
    box(90, 0.2, 70, 0xa4aab0, 0, -0.2, 0);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, d = 0.28; ringSeg(2.15, 3, a + 0.02, a + Math.PI / 6 - 0.02, 0.1, i % 2 ? C.white : C.red, 0, -4.6 + Math.cos(a + 0.26) * d, -1.6 - Math.sin(a + 0.26) * d); }
    for (let i = 0; i < 7; i++) { const a = (i / 8) * Math.PI * 2; ringSeg(0.55, 2.05, a + 0.02, a + Math.PI / 4 - 0.02, 0.13, C.rubber, 0, -4.6, -1.6); }
    ringSeg(0.55, 2.05, (7 / 8) * Math.PI * 2 + 0.02, Math.PI * 2 - 0.02, 0.13, C.rubber, 0.75, -3.7, -0.9);
    for (let i = 0; i < 6; i++) box(1.0, 0.1, 0.28, i % 2 ? C.rubber : C.yellow, 1.4 + i * 1.04, 0, 1.9);
    box(1.0, 0.1, 0.28, C.rubber, 7.75, 0, 1.9);
    for (const x of [1.4, 4.52, 7.75]) for (const d of [-0.3, 0.3]) cyl(0.035, 0.25, C.steel, x + d, 0.1, 1.9, { seg: 10, m: 0.7, r: 0.3 });
    for (let i = 0; i < 5; i++) post(1.6 + i * 1.2, 4.1);
    for (let i = 0; i < 3; i++) box(1.0, 0.14, 1.9, i % 2 ? C.rubber : C.yellow, 1.9 + i * 1.1, 0, -1.4);
    put(new T.CylinderGeometry(0.95, 0.95, 0.14, 40, 1, false, 0, Math.PI), C.rubber, 4.95, 0.07, -1.4);
    signPole(7.6, -1.8, 'gir', 0.1); signPole(8.7, -1.8, 'oc', 0.1);
    box(1.2, 0.13, 0.8, 0x9c7a50, -5.2, 0, 3.9); for (let j = 0; j < 4; j++) box(1.0, 0.1, 0.28, j % 2 ? C.rubber : C.yellow, -5.2, 0.13 + j * 0.1, 3.9);
    for (const [x, z] of [[-3.7, 4.3], [-3.0, 4.0]]) { cyl(0.2, 0.04, C.rubber, x, 0, z); put(new T.ConeGeometry(0.14, 0.6, 24), C.orange, x, 0.34, z); }
    return { pos: [0.6, 7.6, 10.6], look: [0.7, 0, 0.75], fov: 42 };
  }

  // ---------- ziduri de sprijin: fâșie de teren secționată ----------
  const L = 16;
  const ground = (H, toe, back) => {
    box(14, 1.6, L, C.earthD, -7 - 0, -1.6, 0); box(14, 0.06, L, C.grass, -7, 0, 0); // teren în fața zidului
    extr([[toe, -1.6], [back + 12, -1.6], [back + 12, H], [back, H], [back, 0.2], [toe, 0]], L, C.earth, 0, 0, -L / 2);
    box(12, 0.08, L, C.grass, back + 6, H, 0);
  };
  const road = (x, H) => { box(6, 0.1, L, C.asphalt, x, H + 0.05, 0); for (let i = 0; i < 5; i++) box(0.12, 0.012, 1.6, C.white, x, H + 0.152, -6.6 + i * 3.3, { cast: false }); for (const s of [1, -1]) box(0.1, 0.012, L, C.white, x + s * 2.7, H + 0.152, 0, { cast: false }); };
  const rail = (x, H) => { for (let i = 0; i < 9; i++) cyl(0.05, 0.75, C.steel, x, H, -7.6 + i * 1.9, { seg: 10 }); box(0.06, 0.3, L, C.steel, x - 0.07, H + 0.5, 0, { m: 0.5, r: 0.4 }); };
  const drain = (x, y) => { put(new T.CylinderGeometry(0.11, 0.11, L + 0.5, 20), 0x2f6fb0, x, y, 0, { rx: Math.PI / 2 }); };

  if (name === 'zid-beton') {
    const H = 3.6; ground(H, 0.1, 0.55);
    extr([[-0.55, -0.9], [1.35, -0.9], [1.35, -0.5], [0.35, -0.5], [0.3, H + 0.15], [0.05, H + 0.15], [-0.05, -0.5], [-0.55, -0.5]], L + 0.04, C.conc, 0, 0, -L / 2 + 0.03);
    for (let i = -1; i <= 1; i++) box(0.03, H, 0.05, 0x6d7074, -0.02, 0.1, i * 4, { cast: false });
    for (let i = 0; i < 8; i++) put(new T.CylinderGeometry(0.055, 0.055, 0.12, 16), 0x2b2f33, -0.03, 0.45, -7 + i * 2, { rz: Math.PI / 2 });
    extr([[0.34, -0.45], [0.85, -0.45], [0.75, H - 0.35], [0.31, H - 0.35]], 0.06, C.stone, 0, 0, L / 2 + 0.03); drain(0.6, -0.3);
    road(5, H); rail(1.2, H); car(3.7, 2.2, 0, 0xb23a2f, H + 0.1); person(-2.2, 4.2, 0x3f7f8f); tree(-7, -5, 1); tree(9.7, -5, 1);
    return { pos: [-9.6, 5.4, 14.6], look: [1.4, 1.5, 0.5], fov: 40 };
  }
  if (name === 'zid-gabioane') {
    const n = 4; const H = n; ground(H, 0.2, 1.9);
    const stoneG = new T.IcosahedronGeometry(0.15, 0); const cols = [0x8f9296, 0x7e8185, 0xa3a5a6, 0x96908a].map((c) => mat(c, 0.95));
    for (let r = 0; r < n; r++) {
      const w = 2.5 - r * 0.5, x0 = 0 + r * 0.25;
      box(w - 0.12, 0.96, L - 0.1, 0x6f7276, x0 + w / 2, r + 0.02, 0);
      for (let k = 0; k < L; k++) {
        const z0 = -L / 2 + k;
        for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const m = new T.Mesh(stoneG, cols[Math.floor(rnd() * 4)]); m.position.set(x0 + 0.06, r + 0.1 + i * 0.2, z0 + 0.1 + j * 0.2 + rnd() * 0.05); m.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); m.scale.setScalar(0.8 + rnd() * 0.35); m.castShadow = true; scene.add(m); }
        for (const yy of [0.02, 0.98]) box(0.02, 0.02, 1, 0xd5d9dd, x0 - 0.1, r + yy, z0 + 0.5, { cast: false });
        if (k % 2 === 0) box(0.02, 1, 0.025, 0xd5d9dd, x0 - 0.1, r, z0, { cast: false });
      }
      for (let i = 0; i < 5; i++) for (let j = 0; j < Math.round(w / 0.2); j++) { const m = new T.Mesh(stoneG, cols[Math.floor(rnd() * 4)]); m.position.set(x0 + 0.1 + j * 0.2, r + 0.1 + i * 0.2, L / 2 - 0.03); m.rotation.set(rnd() * 6, rnd() * 6, 0); m.scale.setScalar(0.8 + rnd() * 0.3); scene.add(m); }
    }
    box(0.05, H, L, 0xe8ebee, 2.45, 0, 0);
    road(6.3, H); rail(2.7, H); car(5, 1, 0, 0xe9e9e6, H + 0.1); person(-2.4, 4.6, 0xc98a2d); tree(-7.5, -5, 1); tree(11.2, -5, 1);
    return { pos: [-9.6, 5.6, 14.8], look: [1.7, 1.6, 0.4], fov: 40 };
  }
  if (name === 'zid-blocheti') {
    const h = 0.6, n = 6; const H = h * n; ground(H, 0.1, 1.1);
    for (let r = 0; r < n; r++) for (let k = -1; k < L / 1.2 + 1; k++) {
      const z = -L / 2 + 0.6 + k * 1.2 + (r % 2 ? 0.6 : 0); const a = Math.max(z - 0.6, -L / 2), b = Math.min(z + 0.6, L / 2); if (b - a < 0.15) continue;
      const len = b - a, zc = (a + b) / 2, x = 0.3 + r * 0.05; const g = 0xb4b7ba + Math.floor(rnd() * 8) * 0x010101;
      box(0.6, h - 0.015, len - 0.02, g, x, r * h, zc);
      if (r === n - 1) for (const s of [-0.3, 0.3]) if (len > 1) box(0.22, 0.08, 0.22, g, x, H - 0.01, zc + s);
    }
    box(1.0, 0.3, L, C.concD, 0.35, -0.3, 0); extr([[0.62, -0.1], [1.05, -0.1], [1.05, H - 0.3], [0.86, H - 0.3]], 0.06, C.stone, 0, 0, L / 2 + 0.01); drain(0.85, 0.12);
    // un bloc în montaj
    box(0.6, h, 1.18, 0xc3c6c8, 0.6, H + 1.1, -4.2); for (const s of [-0.3, 0.3]) box(0.22, 0.08, 0.22, 0xc3c6c8, 0.6, H + 1.1 + h, -4.2 + s);
    for (const s of [-0.45, 0.45]) { const c = put(new T.CylinderGeometry(0.015, 0.015, 2.4, 8), 0x2b2f33, 0.6, H + 2.85, -4.2 + s / 2, { rx: s > 0 ? -0.19 : 0.19 }); }
    road(5.6, H); car(4.3, 2.6, 0, 0x2f5d86, H + 0.1); person(-2.2, 4.4, 0xe8772e); tree(-7, -5, 1); tree(10.5, -5, 1);
    return { pos: [-9.6, 5.6, 14.6], look: [1.3, 1.7, 0.2], fov: 40 };
  }
  if (name === 'coloane-coronament') {
    const H = 4.2, D = 4.6;
    box(14, D + 0.6, L, C.earthD, -7 + 0.05, -D - 0.6, 0); box(14, 0.06, L, C.grass, -7, 0, 0);
    extr([[0.05, -D - 0.6], [13, -D - 0.6], [13, H], [0.35, H], [0.35, 0], [0.05, 0]], L, C.earth, 0, 0, -L / 2); box(12.6, 0.08, L, C.grass, 6.7, H, 0);
    for (let i = 0; i < 16; i++) { const z = -L / 2 + 0.5 + i; if (i === 15) { cyl(0.4, H + D, C.conc, 0.3, -D, L / 2 - 0.02); } else cyl(0.4, H + D, C.conc, 0.3, -D, z); }
    box(1.1, 0.8, L + 0.1, 0xcdd0d2, 0.3, H - 0.2, 0);
    road(5, H); rail(0.3, H + 0.6); car(3.7, 1.6, 0, 0xb23a2f, H + 0.1); person(-2.4, 4.4, 0x3f7f8f); tree(-7.5, -5, 1); tree(9.9, -5, 1);
    return { pos: [-11.5, 4.6, 17], look: [0.6, 0.3, 0.6], fov: 42 };
  }
  if (name === 'comparație') {
    const H = 3.6; ground(H, 0, 0.9); extr([[-0.02, -0.3], [0.95, -0.3], [0.95, H], [0.5, H], [0.5, 0], [-0.02, 0]], L, C.earth, 0, 0, -L / 2);
    const z0 = [-8, -4, 0, 4], w = 3.9;
    // beton
    box(0.35, H + 0.12, w, C.conc, 0.35, 0, z0[0] + 2); for (const d of [-1.2, 0, 1.2]) put(new T.CylinderGeometry(0.055, 0.055, 0.12, 16), 0x2b2f33, 0.17, 0.45, z0[0] + 2 + d, { rz: Math.PI / 2 });
    // gabioane
    const g = new T.IcosahedronGeometry(0.15, 0), cs = [0x8f9296, 0x7e8185, 0xa3a5a6, 0x96908a].map((c) => mat(c, 0.95));
    for (let r = 0; r < 4; r++) { const x = -0.55 + r * 0.25; box(1.2, 0.88, w, 0x6f7276, x + 0.62, r * 0.9, z0[1] + 2);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 20; j++) { const m = new T.Mesh(g, cs[Math.floor(rnd() * 4)]); m.position.set(x + 0.05, r * 0.9 + 0.1 + i * 0.18, z0[1] + 0.12 + j * 0.197); m.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); m.scale.setScalar(0.8 + rnd() * 0.35); m.castShadow = true; scene.add(m); }
      for (let k = 0; k <= 4; k++) box(0.02, 0.88, 0.025, 0xd5d9dd, x - 0.1, r * 0.9, z0[1] + 0.05 + k * 0.97, { cast: false }); }
    // blocheți
    for (let r = 0; r < 6; r++) for (let k = -1; k < 4; k++) { const a = Math.max(k * 1.2 + (r % 2 ? 0.6 : 0), 0), b = Math.min((k + 1) * 1.2 + (r % 2 ? 0.6 : 0), w); if (b - a > 0.15) box(0.6, 0.585, b - a - 0.02, 0xb4b7ba + Math.floor(rnd() * 8) * 0x010101, 0.3 + r * 0.03, r * 0.6, z0[2] + 0.05 + (a + b) / 2); }
    // coloane
    for (let i = 0; i < 4; i++) cyl(0.4, H + 1.4, C.conc, 0.5, -1.4, z0[3] + 0.5 + i * 0.98); box(1.0, 0.7, w + 0.1, 0xcdd0d2, 0.5, H - 0.3, z0[3] + 2);
    road(5, H); rail(1.35, H); car(3.7, 1.5, 0, 0xb23a2f, H + 0.1); person(-2.6, 3.4, 0x3f7f8f); person(-3.1, 2.9, 0xc98a2d); tree(9.7, -5, 1);
    return { pos: [-13.5, 4.6, 5.2], look: [0.6, 1.5, 0.1], fov: 42 };
  }
  throw new Error('scenă necunoscută: ' + name);
}

export const scenes = {
  'randare-giratie-modulara': 'girație-modulară',
  'randare-separator-refugiu': 'separator-modular',
  'randare-stalpisori': 'stâlpișori-flexibili',
  'randare-kit-module': 'kit-module',
  'randare-zid-beton': 'zid-beton',
  'randare-zid-gabioane': 'zid-gabioane',
  'randare-zid-blocheti': 'zid-blocheti',
  'randare-coloane-coronament': 'coloane-coronament',
  'randare-comparatie-ziduri': 'comparație',
};
