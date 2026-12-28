/* 3D plata: markaziy chip, 12 ta joy chipi, tok yuguradigan yo'llar va burchakdan tushgan nur. */
window.plataYasa = (kanvas, K) => {
  const T = window.THREE;
  if ("legacyMode" in T.ColorManagement) T.ColorManagement.legacyMode = false;
  T.ColorManagement.enabled = true;
  const kichik = Math.min(screen.width, screen.height) < 700;
  const r = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: "high-performance" });
  r.outputEncoding = T.sRGBEncoding;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  const QORA = "#060403";
  const sahna = new T.Scene();
  sahna.background = new T.Color(QORA);
  sahna.fog = new T.Fog(QORA, 14, 28);
  const kamera = new T.PerspectiveCamera(28, 1, 0.1, 120);
  const olov = new T.Color(K.rang);
  const olovRaw = new T.Vector3(...[1, 3, 5].map((i) => parseInt(K.rang.slice(i, i + 2), 16) / 255));

  /* --- yorug'lik --- */
  {
    const st = new T.Scene();
    st.background = new T.Color(0.012, 0.01, 0.009);
    const panel = (w, h, x, y, z, c, k) => {
      const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide }));
      p.position.set(x, y, z); p.lookAt(0, 0, 0); st.add(p);
    };
    panel(4, 2.4, 6, 4.4, -5, K.rang, 16);
    panel(7, 1.1, -2, 6, -6, "#ffe9dc", 2.6);
    panel(0.7, 6, -7, 3, 2, "#cdd6e6", 1.3);
    const pm = new T.PMREMGenerator(r);
    sahna.environment = pm.fromScene(st, 0.03).texture;
    pm.dispose();
  }
  const nuqtaNur = new T.PointLight(olov, 7, 26, 2);
  nuqtaNur.position.set(9.5, 4.2, -9);
  const yuqori = new T.DirectionalLight("#fff1e6", 0.5);
  yuqori.position.set(-3, 8, 2);
  sahna.add(nuqtaNur, yuqori);

  /* --- yordamchilar --- */
  const kan = (w, h, f) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  };
  const quti = (w, h, rad, f = 0.03) => {
    const a = w / 2 - f, s = new T.Shape();
    s.moveTo(-a + rad, -a); s.lineTo(a - rad, -a); s.absarc(a - rad, -a + rad, rad, -Math.PI / 2, 0);
    s.lineTo(a, a - rad); s.absarc(a - rad, a - rad, rad, 0, Math.PI / 2);
    s.lineTo(-a + rad, a); s.absarc(-a + rad, a - rad, rad, Math.PI / 2, Math.PI);
    s.lineTo(-a, -a + rad); s.absarc(-a + rad, -a + rad, rad, Math.PI, Math.PI * 1.5);
    return new T.ExtrudeGeometry(s, { depth: h - 2 * f, bevelSize: f, bevelThickness: f, bevelSegments: 4, curveSegments: 10 }).rotateX(-Math.PI / 2).translate(0, f, 0);
  };
  // yassi lenta: u bo'ylab masofa, v eniga -1..1
  const lenta = (n, en, y, yopiq) => {
    const pos = [], uv = [], ix = [], N = n.length;
    const bir = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
    let u = 0;
    n.forEach((p, i) => {
      if (i) u += Math.hypot(p[0] - n[i - 1][0], p[1] - n[i - 1][1]);
      const old = i ? bir(n[i - 1], p) : yopiq ? bir(n[N - 2], p) : bir(p, n[1]);
      const key = i < N - 1 ? bir(p, n[i + 1]) : yopiq ? bir(p, n[1]) : old;
      let mx = -(old[1] + key[1]), mz = old[0] + key[0];
      const l = Math.hypot(mx, mz) || 1; mx /= l; mz /= l;
      const k = en / 2 / Math.max(0.4, mx * -old[1] + mz * old[0]);
      pos.push(p[0] + mx * k, y, p[1] + mz * k, p[0] - mx * k, y, p[1] - mz * k);
      uv.push(u, 1, u, -1);
      if (i < N - 1) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(ix); g.uz = u;
    return g;
  };
  const vaqt = { value: 0 };
  const tokM = (o = {}) => new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
    uniforms: { t: vaqt, rang: { value: olovRaw }, yon: { value: 0 }, urug: { value: Math.random() }, tola: { value: -1 }, uz: { value: 1 }, mis: { value: 1 }, chet: { value: 0 }, ...o },
    vertexShader: "varying vec2 q;varying float s;void main(){q=uv;s=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float t,yon,urug,tola,uz,mis,chet;uniform vec3 rang;varying vec2 q;varying float s;
      void main(){float v=abs(q.y),aa=fwidth(q.y);
        float core=1.-smoothstep(.085-aa,.085+aa,v);
        float f=fract((q.x-t*1.5)/3.4+urug);float p=pow(f,11.)*smoothstep(1.,.985,f);
        float y=yon;if(tola>=0.){y=q.x/uz<tola?1.:0.;p=0.;}
        vec3 c=vec3(.17,.125,.1)*core*mis;
        c+=rang*(core*(.5*y+1.5*p*y)+exp(-v*v*7.)*(1.-v)*(.13*y+.75*p*y));
        c+=vec3(1.,.8,.62)*core*p*y*.8;
        c*=chet<.5?1.:1.-smoothstep(1.4,chet,s);
        gl_FragColor=vec4(c,1.);}`,
    extensions: { derivatives: true },
  });
  const shula = kan(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(0.35, "rgba(255,255,255,.32)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = "#000"; c.fillRect(0, 0, 128, 128); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  const shulaYasa = (en, y) => {
    const m = new T.Mesh(new T.PlaneGeometry(en, en).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: shula, color: olov, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
    m.position.y = y; return m;
  };

  /* --- plata yuzasi: xira yo'llar va teshikchalar --- */
  const yuza = kan(2048, 2048, (c, w) => {
    c.fillStyle = "#0b0807"; c.fillRect(0, 0, w, w);
    let q = 7; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    c.lineWidth = 3; c.strokeStyle = "#17110e"; c.fillStyle = "#1d1512";
    for (let i = 0; i < 46; i++) {
      let x = Math.floor(rnd() * 64) * 32, y = Math.floor(rnd() * 64) * 32;
      const n = 1 + Math.floor(rnd() * 4), a = 160 + rnd() * 460, b = (rnd() < 0.5 ? -1 : 1) * (64 + rnd() * 200), tik = rnd() < 0.4;
      for (let k = 0; k < n; k++) {
        const nq = tik ? [[x + k * 18, y], [x + k * 18, y + a], [x + k * 18 + b, y + a + Math.abs(b)]] : [[x, y + k * 18], [x + a, y + k * 18], [x + a + Math.abs(b), y + k * 18 + b]];
        c.beginPath(); nq.forEach(([m, l], j) => (j ? c.lineTo(m, l) : c.moveTo(m, l))); c.stroke();
        [nq[0], nq[2]].forEach(([m, l]) => { c.beginPath(); c.arc(m, l, 7, 0, 7); c.fill(); });
      }
    }
  });
  yuza.wrapS = yuza.wrapT = T.RepeatWrapping; yuza.repeat.set(5, 5);
  sahna.add(new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: yuza, roughness: 0.82, metalness: 0.1, envMapIntensity: 0.14 })));

  /* --- markaziy chip --- */
  const grafit = new T.MeshPhysicalMaterial({ color: "#1c1714", roughness: 0.36, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const metall = new T.MeshPhysicalMaterial({ color: "#2a2320", roughness: 0.3, metalness: 0.95 });
  const oltin = new T.MeshStandardMaterial({ color: "#c08a55", roughness: 0.3, metalness: 1 });
  const markaz = new T.Group();
  sahna.add(markaz);
  const markShula = shulaYasa(5.4, 0.01);
  markaz.add(markShula);
  markaz.add(new T.Mesh(quti(1.9, 0.16, 0.2), grafit));
  const qopqoq = new T.Mesh(quti(1.5, 0.16, 0.2, 0.04), metall);
  qopqoq.position.y = 0.15; markaz.add(qopqoq);
  {
    const oy = new T.InstancedMesh(new T.BoxGeometry(0.17, 0.035, 0.07), oltin, 44), m = new T.Matrix4();
    let n = 0;
    for (let s = 0; s < 4; s++) for (let i = 0; i < 11; i++) {
      const a = (s * Math.PI) / 2, k = (i - 5) * 0.14;
      m.makeRotationY(a).setPosition(Math.cos(a) * 0.98 + Math.sin(a) * k, 0.03, -Math.sin(a) * 0.98 + Math.cos(a) * k);
      oy.setMatrixAt(n++, m);
    }
    markaz.add(oy);
  }
  const halqa = (() => { // quvvat halqasi, oyma-oy to'ladi
    const n = [], a = 0.6, b = 0.14;
    [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([x, z, g]) => { for (let i = 0; i <= 6; i++) { const t = ((g + i * 15) * Math.PI) / 180; n.push([x * (a - b) + Math.cos(t) * b, z * (a - b) + Math.sin(t) * b]); } });
    n.push(n[0]);
    const g = lenta(n, 0.2, 0.313, true), m = new T.Mesh(g, tokM({ tola: { value: 0 }, uz: { value: g.uz }, mis: { value: 0.35 } }));
    markaz.add(m); return m;
  })();
  const yozK = document.createElement("canvas"); yozK.width = yozK.height = 1024;
  const yozR = new T.CanvasTexture(yozK); yozR.encoding = T.sRGBEncoding; yozR.anisotropy = r.capabilities.getMaxAnisotropy();
  const yozuv = new T.Mesh(new T.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: yozR, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
  yozuv.position.y = 0.318; markaz.add(yozuv);
  function ismYoz(ism) {
    const c = yozK.getContext("2d"), m = ism || K.belgi;
    c.clearRect(0, 0, 1024, 1024);
    let o = ism ? 330 : 430;
    const f = () => (c.font = `600 ${o}px "Host Grotesk", sans-serif`);
    c.letterSpacing = "-8px"; c.textAlign = "center"; c.textBaseline = "middle";
    for (f(); c.measureText(m).width > 850 && o > 60; ) { o -= 6; f(); }
    if (ism) { c.shadowColor = K.rang; c.shadowBlur = 60; c.fillStyle = K.rang; c.fillText(m, 512, 530); c.shadowBlur = 0; c.fillStyle = "#fff3ea"; }
    else { const g = c.createLinearGradient(300, 300, 700, 760); g.addColorStop(0, "#f4ece6"); g.addColorStop(1, "#85776e"); c.fillStyle = g; }
    c.fillText(m, 512, 530);
    yozR.needsUpdate = true;
  }

  /* --- joylar va yo'llar --- */
  const kichikG = quti(0.86, 0.2, 0.17), oyoqG = new T.BoxGeometry(0.05, 0.03, 0.1);
  const raqam = (i, band) => kan(256, 256, (c) => {
    c.textAlign = "center"; c.textBaseline = "middle"; c.font = '600 118px "Host Grotesk", sans-serif';
    if (band) { c.fillStyle = K.rang; c.shadowColor = K.rang; c.shadowBlur = 34; c.beginPath(); c.arc(128, 128, 19, 0, 7); c.fill(); c.fill(); }
    else { c.fillStyle = "#f6efe9"; c.fillText(i + 1, 128, 134); }
  });
  let guruh = null;
  const S = { kamera, joylar: [], quvvat: 0, nur: 1, soya: [0, 0, 0, 0], ismYoz };
  let band = [], tanlangan = -1, usti = -1;
  const pinlar = [-0.6, -0.36, -0.12, 0.12, 0.36, 0.6];

  function yig(tik) {
    if (guruh) { sahna.remove(guruh); guruh.traverse((o) => o.geometry && o.geometry !== kichikG && o.geometry !== oyoqG && o.geometry.dispose()); }
    guruh = new T.Group(); sahna.add(guruh);
    const bur = ([x, z]) => (tik ? [-z, x] : [x, z]); // tik ekranda plata 90 gradusga buriladi
    const xom = [];
    for (const s of [-1, 1]) {
      const q = [[5.4, -0.85], [5.4, 0.85], [5.4, 2.55], [3.6, -1.7], [3.6, 0], [3.6, 1.7]];
      [...q].sort((a, b) => a[1] - b[1]).forEach(([x, z], k) => {
        const p = pinlar[k], xe = 1.3;
        xom.push({ m: [s * x, z], y: [[s * (x - 0.42), z], [s * (xe + Math.abs(z - p)), z], [s * xe, p], [s * 1.02, p]] });
      });
    }
    const joy = xom.map((j) => ({ m: bur(j.m), y: j.y.map(bur) }));
    joy.sort((a, b) => (tik ? a.m[1] - b.m[1] || a.m[0] - b.m[0] : a.m[0] - b.m[0] || a.m[1] - b.m[1]));
    S.joylar = joy.map((j, i) => {
      const g = new T.Group(); g.position.set(j.m[0], 0, j.m[1]); guruh.add(g);
      const tana = new T.Mesh(kichikG, grafit.clone()); tana.material.emissive = olov.clone(); tana.material.emissiveIntensity = 0; g.add(tana);
      for (let k = 0; k < 8; k++) [-1, 1].forEach((s) => { if (k < 4) { const o = new T.Mesh(oyoqG, oltin); o.position.set((k - 1.5) * 0.15, 0.02, s * 0.45); g.add(o); } });
      const sh = shulaYasa(2.4, 0.008); g.add(sh);
      const yuz = new T.Mesh(new T.PlaneGeometry(0.72, 0.72).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, fog: false }));
      yuz.position.y = 0.206; g.add(yuz);
      const lg = lenta(j.y, 0.42, 0.014), yl = new T.Mesh(lg, tokM({ urug: { value: (i * 0.37) % 1 } })); guruh.add(yl);
      return { g, tana, sh, yuz, yl, yon: 0, tepa: new T.Vector3(j.m[0], 0.2, j.m[1]), bandmi: null };
    });
    // chipning qolgan ikki tomonidan ketgan bezak yo'llar
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) {
      const x = (k - 2.5) * 0.2, q = x * 1.7;
      const n = [[x, s * 1.02], [x, s * 1.7], [q, s * (1.7 + Math.abs(q - x))], [q, s * 11]].map(bur);
      const e = new T.Mesh(lenta(n, 0.42, 0.012), tokM({ urug: { value: k * 0.31 + (s + 1) * 0.2 }, chet: { value: s < 0 && !tik ? 3.1 : 7 }, yon: { value: k % 3 === (s > 0 ? 1 : 0) ? 0.75 : 0 } }));
      guruh.add(e);
    }
    yangila();
  }
  function yangila() {
    S.joylar.forEach((j, i) => {
      const b = band.includes(i + 1);
      if (j.bandmi !== b) { j.bandmi = b; j.yuz.material.map?.dispose(); j.yuz.material.map = raqam(i, b); j.yuz.material.needsUpdate = true; }
    });
  }
  S.holat = (b, t) => { band = b; tanlangan = t ?? -1; yangila(); };
  S.usti = (i) => { usti = i; };
  S.raqamlar = () => { S.joylar.forEach((j) => (j.bandmi = null)); yangila(); };

  /* --- burchakdan tushgan nur --- */
  const nurM = new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { t: vaqt, rang: { value: olovRaw }, kuch: { value: 1 }, nis: { value: 1 } },
    vertexShader: "varying vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform float t,kuch,nis;uniform vec3 rang;varying vec2 q;
      float h(float n){return fract(sin(n*127.1)*43758.5453);}
      float no(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
      void main(){vec2 p=vec2((q.x-1.06)*nis,q.y-1.12);if(nis<.85)p*=vec2(1.5,1.05);float d=length(p);
        float a=atan(-p.y,-p.x);
        float fan=exp(-pow((a-.62)/.3,2.));
        float st=.55+.45*no(a*26.+t*.12)*(.6+.4*no(a*71.-t*.2));
        float f=fan*st*exp(-d*3.3)*1.75+exp(-d*6.)*.8;
        vec3 c=rang*f+vec3(1.,.72,.5)*pow(f,3.)*.55;
        c+=(h(q.x*91.7+q.y*417.3+fract(t))-.5)/200.;
        gl_FragColor=vec4(max(c,0.)*kuch,1.);}`,
  });
  const nurQ = new T.Mesh(new T.PlaneGeometry(2, 2), nurM);
  nurQ.frustumCulled = false; nurQ.renderOrder = 99; sahna.add(nurQ);

  /* --- matn turgan tomonni soyaga oladi: tomon -1 chap, 1 o'ng, 2 past, 3 tepa --- */
  const soyaM = new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { kuch: { value: new T.Vector4() } },
    vertexShader: "varying vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform vec4 kuch;varying vec2 q;void main(){
      float a=kuch.x*(1.-smoothstep(.26,.62,q.x));a=max(a,kuch.y*smoothstep(.38,.6,q.x));a=max(a,kuch.z*(1.-smoothstep(.4,.62,q.y)));a=max(a,kuch.w*1.07*smoothstep(.4,.54,q.y));
      gl_FragColor=vec4(.024,.016,.012,a*.93);}`,
  });
  const soyaQ = new T.Mesh(nurQ.geometry, soyaM);
  soyaQ.frustumCulled = false; soyaQ.renderOrder = 98; sahna.add(soyaQ);

  S.olcham = (w, h, tik) => {
    if (S.tik !== tik) { S.tik = tik; yig(tik); }
    r.setPixelRatio(Math.min(devicePixelRatio || 1, kichik ? 1.75 : 2));
    r.setSize(w, h, false);
    kamera.aspect = w / h; nurM.uniforms.nis.value = w / h;
  };
  S.chiz = (t, tez, masofa) => {
    vaqt.value = t % 3400;
    const otirdi = tanlangan >= 0;
    S.joylar.forEach((j, i) => {
      const m = i === tanlangan ? 1.6 : otirdi ? (j.bandmi ? 0.3 : 0) : i === usti ? 1.25 : j.bandmi ? 0.8 : 0;
      j.yon += (m - j.yon) * tez;
      j.yl.material.uniforms.yon.value = j.yon;
      j.sh.material.opacity = j.yon * 0.36;
      j.tana.material.emissiveIntensity = i === tanlangan || i === usti ? j.yon * 0.07 : 0;
      j.g.position.y = (i === usti && !otirdi ? 0.09 : 0) * tez + j.g.position.y * (1 - tez);
      j.yuz.material.opacity = otirdi && i !== tanlangan ? 0.45 : 1;
    });
    const u = halqa.material.uniforms.tola; u.value += (S.quvvat - u.value) * tez;
    markShula.material.opacity = 0.16 + u.value * 0.42;
    nuqtaNur.intensity = 9 * nurM.uniforms.kuch.value ** 2;
    nurM.uniforms.kuch.value += (S.nur - nurM.uniforms.kuch.value) * tez;
    sahna.fog.near = masofa * 1.05; sahna.fog.far = masofa * 1.75 + 3;
    soyaM.uniforms.kuch.value.fromArray(S.soya);
    r.render(sahna, kamera);
  };
  ismYoz("");
  return S;
};
