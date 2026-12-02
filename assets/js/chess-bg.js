/* ZUNE 배경: 떠다니는 3D 체스말 + 커서 연결선
   - 전체 페이지 배경 (본문 뒤, 클릭 막지 않음)
   - 다크=흰 말 / 라이트=검은 말, data-theme 변화에 자동 반응
   - 모바일 경량화 / '모션 줄이기' 시 정지 / WebGL 없으면 생략 */
(function () {
  if (!window.THREE) return;
  var glc = document.getElementById("chess-webgl");
  var lc = document.getElementById("chess-lines");
  if (!glc || !lc) return;

  // WebGL 지원 체크 — 없으면 조용히 생략
  try {
    var test = glc.getContext("webgl") || glc.getContext("experimental-webgl");
    if (!test) return;
  } catch (e) { return; }

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lowEnd = (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
               (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);

  var lx = lc.getContext("2d");
  var W = innerWidth, H = innerHeight, DPR = Math.min(devicePixelRatio || 1, 2);

  var renderer = new THREE.WebGLRenderer({ canvas: glc, alpha: true, antialias: DPR < 2 });
  renderer.setPixelRatio(DPR);
  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x14161b, 15, 40);
  var camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
  camera.position.set(0, 0, 18);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a42, 1.2));
  var key = new THREE.DirectionalLight(0xffffff, 0.5); key.position.set(3, 6, 9); scene.add(key);
  var fill = new THREE.DirectionalLight(0xffffff, 0.22); fill.position.set(-6, -3, 5); scene.add(fill);

  function V(a) { return a.map(function (p) { return new THREE.Vector2(p[0], p[1]); }); }
  var PROFILES = {
    pawn: V([[0,0],[.55,0],[.55,.12],[.34,.2],[.26,.34],[.2,.78],[.24,.92],[.33,1],[.3,1.1],[.2,1.18],[.3,1.3],[.36,1.48],[.3,1.64],[.18,1.78],[0,1.88]]),
    rook: V([[0,0],[.6,0],[.6,.14],[.4,.22],[.34,.3],[.32,1.08],[.3,1.2],[.48,1.3],[.52,1.58],[.52,1.72],[.3,1.72],[.3,1.55],[0,1.55]]),
    bishop: V([[0,0],[.55,0],[.55,.12],[.34,.2],[.26,.34],[.2,.9],[.3,1],[.34,1.1],[.22,1.22],[.16,1.55],[.22,1.72],[.14,1.9],[.17,2.02],[.1,2.14],[0,2.24]]),
    queen: V([[0,0],[.62,0],[.62,.14],[.4,.22],[.3,.4],[.24,1],[.34,1.1],[.3,1.25],[.22,1.35],[.4,1.5],[.44,1.72],[.3,1.82],[.34,1.98],[.24,2.08],[.26,2.22],[.14,2.32],[0,2.4]])
  };
  var GEO = {}, EDGE = {}, TYPES = [];
  for (var k in PROFILES) {
    var g = new THREE.LatheGeometry(PROFILES[k], 14); g.center(); g.computeVertexNormals();  // 로우폴리(각진 면)
    GEO[k] = g; EDGE[k] = new THREE.EdgesGeometry(g, 16); TYPES.push(k);   // 모서리 선
  }

  var THEMES = {
    dark:  { col: 0xf3f1ea, metal: .05, rough: .85, op: .58, edge: 0xffffff, edgeOp: .42, bg: 0x14161b, line: "224,169,58" },
    light: { col: 0x141414, metal: .05, rough: .90, op: .62, edge: 0x000000, edgeOp: .5, bg: 0xf6f5f1, line: "169,116,26" }
  };
  function curTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  var curFill = { col: 0xffffff, metal: .05, rough: .85, op: .58 };
  var curEdge = { col: 0xffffff, op: .42 };
  var lineCol = "224,169,58";
  function applyTheme() {
    var t = THEMES[curTheme()];
    curFill.col = t.col; curFill.metal = t.metal; curFill.rough = t.rough; curFill.op = t.op;
    curEdge.col = t.edge; curEdge.op = t.edgeOp;
    scene.fog.color.setHex(t.bg); lineCol = t.line;
    for (var i = 0; i < pieces.length; i++) {                 // 테마 바뀌면 각 말 material 갱신
      pieces[i].pmat.color.setHex(curFill.col);
      pieces[i].pmat.metalness = curFill.metal; pieces[i].pmat.roughness = curFill.rough;
      pieces[i].pline.color.setHex(curEdge.col);
    }
  }

  var halfH, halfW;
  function bounds() {
    halfH = Math.tan(camera.fov * Math.PI / 360) * camera.position.z;
    halfW = halfH * camera.aspect;
  }

  var pieces = [];
  function build() {
    pieces.forEach(function (p) { scene.remove(p.mesh); if (p.pmat) p.pmat.dispose(); if (p.pline) p.pline.dispose(); });
    pieces.length = 0;
    var area = W * H;
    var divisor = (W < 640 ? 44000 : 23000) * (lowEnd ? 1.8 : 1);
    var cap = W < 640 ? 30 : (lowEnd ? 42 : 100);
    var n = Math.max(W < 640 ? 12 : 20, Math.min(cap, Math.round(area / divisor)));
    for (var i = 0; i < n; i++) {
      var t = TYPES[(Math.random() * TYPES.length) | 0];
      // 말마다 개별 material → 가장자리에서 각자 투명도 조절(페이드)
      var pmat = new THREE.MeshStandardMaterial({ transparent: true, flatShading: true, depthWrite: false });
      pmat.color.setHex(curFill.col); pmat.metalness = curFill.metal; pmat.roughness = curFill.rough; pmat.opacity = 0;
      var pline = new THREE.LineBasicMaterial({ transparent: true });
      pline.color.setHex(curEdge.col); pline.opacity = 0;
      var m = new THREE.Mesh(GEO[t], pmat);
      m.add(new THREE.LineSegments(EDGE[t], pline));   // 모서리 선 오버레이
      m.scale.setScalar(0.44 + Math.random() * 0.12);     // 크기 편차 축소(규칙적)
      m.position.set((Math.random() * 2 - 1) * halfW, (Math.random() * 2 - 1) * halfH, (Math.random() * 2 - 1) * 2.4);
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 0.6 - 0.3);
      scene.add(m);
      var sp = reduce ? 0 : 1;
      pieces.push({
        mesh: m, pmat: pmat, pline: pline, fade: 0,
        vx: (Math.random() - .5) * 0.012 * sp, vy: (Math.random() - .5) * 0.012 * sp,
        sx: (Math.random() - .5) * 0.004 * sp, sy: (Math.random() - .5) * 0.01 * sp,
        ix: 0, iy: 0, isx: 0, isy: 0   // 클릭 임펄스(위치/회전), 감쇠됨
      });
    }
  }

  function resize() {
    W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(DPR); renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix(); bounds();
    lc.width = W * DPR; lc.height = H * DPR; lx.setTransform(DPR, 0, 0, DPR, 0, 0);
    build();
  }

  var mouse = { x: -9999, y: -9999, on: false };
  addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; });
  addEventListener("mouseleave", function () { mouse.on = false; });

  // 클릭: 주변 말들을 바깥으로 퍼뜨리는 임펄스 + 파동 링
  var ripples = [];
  function burst(cx, cy) {
    if (reduce) return;
    ripples.push({ x: cx, y: cy, t: performance.now() });
    var R = 190;
    for (var i = 0; i < pieces.length; i++) {
      var s = project(pieces[i].mesh); if (!s.vis) continue;
      var dx = s.x - cx, dy = s.y - cy, d = Math.hypot(dx, dy) || 1;
      if (d < R) {
        var kk = (1 - d / R) * 0.30;
        pieces[i].ix += (dx / d) * kk;
        pieces[i].iy += (-dy / d) * kk;   // 화면 y는 반전
        pieces[i].isx += (Math.random() - .5) * 0.08;
        pieces[i].isy += (Math.random() - .5) * 0.1;
      }
    }
  }
  addEventListener("click", function (e) { burst(e.clientX, e.clientY); });
  addEventListener("touchstart", function (e) { if (e.touches[0]) burst(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  addEventListener("resize", debounce(resize, 180));
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  var v = new THREE.Vector3();
  function project(m) {
    v.setFromMatrixPosition(m.matrixWorld); v.project(camera);
    return { x: (v.x * .5 + .5) * W, y: (-v.y * .5 + .5) * H, vis: v.z < 1 };
  }

  var running = true;
  function render() {
    var mg = 1.2, FADE = 3.0;   // mg: 완전히 투명해진 뒤 넘어갈 여유. FADE: 가장자리 페이드 폭(유닛)
    for (var i = 0; i < pieces.length; i++) {
      var p = pieces[i], m = p.mesh;
      m.position.x += p.vx + p.ix; m.position.y += p.vy + p.iy;
      m.rotation.y += p.sy + p.isy; m.rotation.x += p.sx + p.isx;
      p.ix *= 0.88; p.iy *= 0.88; p.isx *= 0.86; p.isy *= 0.86;   // 임펄스 감쇠
      // 화면 밖으로 완전히 밀려났을 때(이미 투명)만 반대편으로 넘김 → 순간이동이 안 보임
      if (m.position.x > halfW + mg) m.position.x = -halfW - mg;
      if (m.position.x < -halfW - mg) m.position.x = halfW + mg;
      if (m.position.y > halfH + mg) m.position.y = -halfH - mg;
      if (m.position.y < -halfH - mg) m.position.y = halfH + mg;
      // 가장자리에 가까울수록 투명 → 자연스럽게 사라지고 다시 나타남
      var fx = (halfW - Math.abs(m.position.x)) / FADE; if (fx > 1) fx = 1; if (fx < 0) fx = 0;
      var fy = (halfH - Math.abs(m.position.y)) / FADE; if (fy > 1) fy = 1; if (fy < 0) fy = 0;
      var f = fx < fy ? fx : fy;
      f = f * f * (3 - 2 * f);   // smoothstep: 끝맺음을 더 부드럽게
      p.fade = f;
      p.pmat.opacity = curFill.op * f;
      p.pline.opacity = curEdge.op * f;
    }
    renderer.render(scene, camera);

    lx.clearRect(0, 0, W, H);
    var pts = [];
    for (var a = 0; a < pieces.length; a++) { var pt = project(pieces[a].mesh); pt.fade = pieces[a].fade; pts.push(pt); }
    for (var b = 0; b < pts.length; b++) for (var c = b + 1; c < pts.length; c++) {
      if (!pts[b].vis || !pts[c].vis) continue;
      var d = Math.hypot(pts[b].x - pts[c].x, pts[b].y - pts[c].y);
      var ff = pts[b].fade < pts[c].fade ? pts[b].fade : pts[c].fade;   // 둘 중 더 투명한 쪽에 맞춤
      if (d < 130 && ff > 0.01) { lx.strokeStyle = "rgba(" + lineCol + "," + (1 - d / 130) * 0.14 * ff + ")"; lx.lineWidth = 0.8;
        lx.beginPath(); lx.moveTo(pts[b].x, pts[b].y); lx.lineTo(pts[c].x, pts[c].y); lx.stroke(); }
    }
    if (mouse.on) {
      for (var e = 0; e < pts.length; e++) {
        if (!pts[e].vis) continue;
        var dd = Math.hypot(pts[e].x - mouse.x, pts[e].y - mouse.y);
        if (dd < 250) { var al = (1 - dd / 250) * 0.95 * pts[e].fade; lx.strokeStyle = "rgba(" + lineCol + "," + al + ")"; lx.lineWidth = 1.3;
          lx.beginPath(); lx.moveTo(mouse.x, mouse.y); lx.lineTo(pts[e].x, pts[e].y); lx.stroke(); }
      }
      lx.fillStyle = "rgba(" + lineCol + ",.9)";
      lx.beginPath(); lx.arc(mouse.x, mouse.y, 3, 0, 7); lx.fill();
    }

    // 클릭 파동 링
    var now = performance.now(), dur = 550;
    for (var r = ripples.length - 1; r >= 0; r--) {
      var age = now - ripples[r].t;
      if (age > dur) { ripples.splice(r, 1); continue; }
      var pr = age / dur, rad = 12 + pr * 140, al = (1 - pr) * 0.5;
      lx.strokeStyle = "rgba(" + lineCol + "," + al + ")"; lx.lineWidth = 1.6;
      lx.beginPath(); lx.arc(ripples[r].x, ripples[r].y, rad, 0, 7); lx.stroke();
    }
  }

  function loop() { if (!running) return; render(); requestAnimationFrame(loop); }

  // 탭 숨김 시 일시정지 (성능)
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { running = false; }
    else if (!running) { running = true; loop(); }
  });

  // 테마 변화 반영
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  bounds(); applyTheme(); resize();
  if (reduce) { render(); }   // 모션 줄이기: 한 프레임만 그리고 정지(커서선은 생략)
  else { loop(); }
})();
