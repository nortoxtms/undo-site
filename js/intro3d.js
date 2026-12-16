/* ============================================================
   UNDO — 3D Giriş: "Deriden Cekete"
   Kesilmiş deri kalıp parçaları karanlıkta süzülür, kesim masasına
   dizilir, sonra bükülüp dikilerek bir ceket olur. Tamamen gerçek
   zamanlı (Three.js) — dışarıdan model/video yüklenmez.
   Morph target: her parçanın "düz" (kalıp) ve "giyilmiş" (ceket) hali.
   ============================================================ */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { smooth, mulberry, BASE_L, grainNormalTexture as kitGrain, panelMapTexture as kitPanel } from "./leather-kit.js";

const root = document.getElementById("intro");
const canvas = document.getElementById("intro-canvas");
window.__undoIntroStarted = true;

const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SEEN = (() => { try { return localStorage.getItem("undo_intro_seen") === "1"; } catch { return false; } })();

function goStatic() { root.classList.add("is-static", "is-done"); }

/* ---------- Renderer ---------- */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) { goStatic(); throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.32;

/* ---------- Light: sıcak atölye ışığı ---------- */
const key = new THREE.DirectionalLight(0xffdcb4, 2.6); key.position.set(-2.2, 3.2, 3.4); scene.add(key);
const rim = new THREE.DirectionalLight(0xffa860, 2.4); rim.position.set(2.8, 1.6, -2.6); scene.add(rim);
const fill = new THREE.HemisphereLight(0x46362a, 0x080605, 0.7); scene.add(fill);
const sweep = new THREE.PointLight(0xffd2a0, 0, 4, 1.6); scene.add(sweep);

/* Doku üreticileri: js/leather-kit.js */
const grainNormalTexture = () => kitGrain(renderer);
const panelMapTexture = (w, h, seed) => kitPanel(renderer, w, h, seed);

const grainTex = grainNormalTexture();

/* ---------- Deri renkleri (sitedeki LEATHER_TONES ile aynı aile) ---------- */
const TONES = {
  konyak: new THREE.Color("#8a4c25"),
  kahve:  new THREE.Color("#4a3020"),
  siyah:  new THREE.Color("#1b1815"),
};
const leatherColor = TONES.konyak.clone();
const scaledColor = () => leatherColor.clone().multiplyScalar(1 / BASE_L);

function leatherMaterial(map) {
  return new THREE.MeshPhysicalMaterial({
    color: scaledColor(), map,
    normalMap: grainTex, normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.52, clearcoat: 0.32, clearcoatRoughness: 0.42,
    sheen: 0.45, sheenRoughness: 0.55, sheenColor: new THREE.Color("#c99a6a"),
    side: THREE.DoubleSide, transparent: true, opacity: 0,
  });
}

/* ============================================================
   CEKET GEOMETRİSİ — kalıp parçaları
   Gövde: eliptik silindir (önde fermuar boşluğu), omuz katlaması.
   Her parça: (T,U,N) yerel çerçeve; düz hal = parça merkezinin teğet
   düzlemi, böylece "düz → giyilmiş" saf bir bükülme olur.
   ============================================================ */
const RX = 0.36, RZ = 0.225, NECK = 0.158;
const Y_BOT = -0.47, Y_H = 0.98, FOLD = 0.8;
const deg = d => d * Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;

function torsoPoint(theta, v, off = 0) {
  const y = Y_BOT + v * Y_H;
  const f = 1 - 0.065 * Math.exp(-(((y + 0.08) / 0.24) ** 2)) + 0.012 * smooth(-0.47, -0.3, -y);
  const t = smooth(FOLD, 1, v);
  const y0 = Y_BOT + FOLD * Y_H;
  const yy = v > FOLD ? y0 + (y - y0) * (1 - 0.5 * t) : y;
  const rx = lerp(RX * f, NECK, t) + off, rz = lerp(RZ * f, NECK, t) + off;
  return new THREE.Vector3(rx * Math.sin(theta), yy, rz * Math.cos(theta));
}
function torsoFrame(theta) {
  const T = new THREE.Vector3(RX * Math.cos(theta), 0, -RZ * Math.sin(theta)).normalize();
  const U = new THREE.Vector3(0, 1, 0);
  const N = new THREE.Vector3().crossVectors(T, U).normalize();
  return { T, U, N, speed: Math.hypot(RX * Math.cos(theta), RZ * Math.sin(theta)) };
}

/* Genel parça kurucu: wrap(u,v) → Vector3, frame → {T,U,N}, flat boyutu W×H */
function buildPanel({ segU, segV, wrap, frame, W, H, seed, flatMap }) {
  const g = new THREE.PlaneGeometry(1, 1, segU, segV);
  const uv = g.attributes.uv, n = uv.count;
  const flat = new Float32Array(n * 3), wrapped = new Float32Array(n * 3), uv1 = new Float32Array(n * 2);
  const C = wrap(0.5, 0.5);
  const { T, U, N } = frame;
  for (let i = 0; i < n; i++) {
    const u = uv.getX(i), v = uv.getY(i);
    const w = wrap(u, v).sub(C);
    wrapped.set([w.x, w.y, w.z], i * 3);
    const [fu, fv] = flatMap ? flatMap(u, v) : [(u - 0.5) * W, (v - 0.5) * H];
    const f = new THREE.Vector3().addScaledVector(T, fu).addScaledVector(U, fv);
    flat.set([f.x, f.y, f.z], i * 3);
    uv1.set([u * W * 3, v * H * 3], i * 2);
  }
  g.setAttribute("position", new THREE.BufferAttribute(flat, 3));
  g.setAttribute("uv1", new THREE.BufferAttribute(uv1, 2));
  g.computeVertexNormals();
  const tmp = new THREE.BufferGeometry();
  tmp.setAttribute("position", new THREE.BufferAttribute(wrapped, 3)); tmp.setIndex(g.index);
  tmp.computeVertexNormals();
  g.morphAttributes.position = [new THREE.BufferAttribute(wrapped, 3)];
  g.morphAttributes.normal = [tmp.attributes.normal];
  g.morphTargetsRelative = false;

  const mesh = new THREE.Mesh(g, leatherMaterial(panelMapTexture(W, H, seed)));
  mesh.morphTargetInfluences = [0];
  const pivot = new THREE.Group(); pivot.add(mesh);
  // kalıp masasında kameraya dönük, dik duruş
  const basis = new THREE.Matrix4().makeBasis(T, U, N);
  const layoutQ = new THREE.Quaternion().setFromRotationMatrix(basis).invert();
  return { pivot, mesh, C, layoutQ, W, H };
}

function torsoPanel(t0, t1, seed, vMin = 0, vMax = 1, off = 0, taper = null) {
  const tc = (t0 + t1) / 2, fr = torsoFrame(tc);
  const W = Math.abs(t1 - t0) * fr.speed, H = (vMax - vMin) * Y_H;
  const thetaAt = (u, v) => taper ? taper(u, v) : lerp(t0, t1, u);
  return buildPanel({
    segU: 40, segV: 52, frame: fr, W, H, seed,
    wrap: (u, v) => torsoPoint(thetaAt(u, v), lerp(vMin, vMax, v), off),
    flatMap: taper ? (u, v) => [(thetaAt(u, v) - tc) * fr.speed, (v - 0.5) * H] : null,
  });
}

function sleevePanel(side, seed) {
  const S = new THREE.Vector3(side * RX * 0.9, Y_BOT + FOLD * Y_H - 0.05, -0.01);
  const d = new THREE.Vector3(side * 0.3, -1, 0.07).normalize();
  const L = 0.76, R0 = 0.1, R1 = 0.076;
  const U = d.clone().negate();
  const N = new THREE.Vector3(0, 0, 1).addScaledVector(d, -d.z).normalize();
  const T = new THREE.Vector3().crossVectors(U, N).normalize();
  const rMid = (R0 + R1) / 2;
  const W = Math.PI * 2 * rMid, H = L;
  return buildPanel({
    segU: 44, segV: 40, frame: { T, U, N }, W, H, seed,
    wrap: (u, v) => {
      const a = 1 - v, phi = (u - 0.5) * Math.PI * 2, r = lerp(R0, R1, a) * (1 + 0.06 * Math.sin(a * Math.PI));
      return S.clone().addScaledVector(d, a * L).addScaledVector(N, r * Math.cos(phi)).addScaledVector(T, r * Math.sin(phi));
    },
  });
}

function collarPanel(seed) {
  const t0 = deg(22), t1 = deg(338), TOP_Y = torsoPoint(0, 1).y;
  const wrap = (u, v) => {
    const th = lerp(t0, t1, u), r = NECK + 0.01 + 0.045 * v;
    return new THREE.Vector3(r * Math.sin(th), TOP_Y - 0.035 + v * 0.09, r * Math.cos(th) * 0.97);
  };
  const T = new THREE.Vector3(-1, 0, 0), U = new THREE.Vector3(0, 1, 0), N = new THREE.Vector3(0, 0, -1);
  return buildPanel({ segU: 64, segV: 6, frame: { T, U, N }, W: (t1 - t0) * (NECK + 0.03), H: 0.085, seed, wrap });
}

/* ---------- Parçaları oluştur ---------- */
const jacket = new THREE.Group(); scene.add(jacket);
const P = {};
P.back   = torsoPanel(deg(100), deg(260), 11);
P.frontR = torsoPanel(deg(3), deg(100), 12);
P.frontL = torsoPanel(deg(-100), deg(-3), 13);
P.sleeveL = sleevePanel(-1, 14);
P.sleeveR = sleevePanel(1, 15);
P.collar = collarPanel(16);
// asimetrik olmayan klasik moto yaka (lapel) — göğüs üstünde açık kanatlar
P.lapelR = torsoPanel(deg(3), deg(44), 17, 0.56, 0.9, 0.012, (u, v) => deg(3) + u * deg(41) * lerp(0.28, 1, v));
P.lapelL = torsoPanel(deg(-44), deg(-3), 18, 0.56, 0.9, 0.012, (u, v) => deg(-3) - (1 - u) * deg(41) * lerp(0.28, 1, v));
P.belt   = torsoPanel(deg(4), deg(356), 19, 0, 0.075, 0.01);

/* Kalıp masası yerleşimi (dünya koordinatı, kameraya dönük) */
const LAYOUT = {
  frontL: [-0.98, 0.5], back: [0, 0.5], frontR: [0.98, 0.5],
  sleeveL: [-1.02, -0.52], sleeveR: [1.02, -0.52],
  collar: [0, -0.2], lapelL: [-0.2, -0.62], lapelR: [0.2, -0.62], belt: [0, -0.98],
};
const ORDER = ["back", "frontL", "frontR", "sleeveL", "sleeveR", "collar", "lapelL", "lapelR", "belt"];
const rnd = mulberry(35);
ORDER.forEach((k, i) => {
  const p = P[k];
  jacket.add(p.pivot);
  p.layoutPos = new THREE.Vector3(LAYOUT[k][0], LAYOUT[k][1], 0);
  // başlangıç: karanlıkta süzülen, hafif kıvrık deri
  const a = rnd() * Math.PI * 2, r = 1.6 + rnd() * 1.6;
  p.floatPos = new THREE.Vector3(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.7, -1.8 - rnd() * 3);
  p.floatQ = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - 0.5) * 2.4, (rnd() - 0.5) * 3, (rnd() - 0.5) * 2.4));
  p.floatCurl = 0.18 + rnd() * 0.22;
  p.drift = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.25);
  p.i = i;
});

/* ---------- Metal aksesuarlar: fermuar, cep fermuarı, çıtçıtlar ---------- */
const metal = new THREE.MeshStandardMaterial({ color: 0x8f7652, metalness: 1, roughness: 0.34, transparent: true, opacity: 0 });
const hardware = new THREE.Group(); jacket.add(hardware);
function tubeOnTorso(points, r) {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 80, r, 8, false), metal);
}
{
  const zip = []; for (let i = 0; i <= 24; i++) zip.push(torsoPoint(0, 0.01 + i / 24 * 0.86, 0.006));
  hardware.add(tubeOnTorso(zip, 0.0065));
  const pull = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.04, 0.006), metal);
  pull.position.copy(torsoPoint(0, 0.84, 0.014)); hardware.add(pull);
  const pocket = []; for (let i = 0; i <= 10; i++) pocket.push(torsoPoint(lerp(deg(-52), deg(-20), i / 10), lerp(0.6, 0.7, i / 10), 0.006));
  hardware.add(tubeOnTorso(pocket, 0.0045));
  const pocket2 = []; for (let i = 0; i <= 10; i++) pocket2.push(torsoPoint(lerp(deg(30), deg(62), i / 10), lerp(0.22, 0.3, i / 10), 0.006));
  hardware.add(tubeOnTorso(pocket2, 0.0045));
  const snapGeo = new THREE.SphereGeometry(0.011, 16, 10);
  [[deg(40), 0.86], [deg(-40), 0.86], [deg(14), 0.04], [deg(-14), 0.04]].forEach(([th, v]) => {
    const s = new THREE.Mesh(snapGeo, metal); s.position.copy(torsoPoint(th, v, 0.016)); s.scale.z = 0.5;
    s.lookAt(s.position.clone().multiplyScalar(2)); hardware.add(s);
  });
}

/* ---------- Atölye tozu ---------- */
const dust = (() => {
  const N = 380, pos = new Float32Array(N * 3), r = mulberry(7);
  for (let i = 0; i < N; i++) pos.set([(r() - 0.5) * 6, (r() - 0.5) * 3.6, (r() - 0.5) * 4 - 0.5], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const x = c.getContext("2d"), grd = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, "rgba(255,225,190,1)"); grd.addColorStop(1, "rgba(255,225,190,0)"); x.fillStyle = grd; x.fillRect(0, 0, 32, 32);
  const m = new THREE.PointsMaterial({ size: 0.018, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(g, m); scene.add(pts); return pts;
})();

/* ============================================================
   ZAMAN ÇİZELGESİ (saniye)
   ============================================================ */
const T_LAYOUT0 = 0.9, T_LAYOUT_D = 1.5, T_ASSEMBLE0 = 3.3, T_ASSEMBLE_D = 1.6, T_HW = 5.0, T_DONE = 5.5, T_END = 6.4;
const STAGGER = 0.085;
const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeO = t => 1 - Math.pow(1 - t, 3);
const clamp01 = t => Math.min(1, Math.max(0, t));

const steps = [...root.querySelectorAll(".intro-step")];
function setStep(i) { steps.forEach((s, k) => s.classList.toggle("on", k === i)); }

let time = REDUCE ? T_END : 0;
let timeScale = SEEN ? 1.9 : 1;
let doneFlag = false;

/* Kamera durumları — ekran oranına göre "sığdır" */
const camState = { layout: new THREE.Vector3(), layoutT: new THREE.Vector3(), hero: new THREE.Vector3(), heroT: new THREE.Vector3() };
function fitDistance(w, h, aspect) {
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  return Math.max(h / 2 / tan, w / 2 / (tan * aspect));
}
function computeCams() {
  const a = camera.aspect, mobile = a < 0.9;
  const dL = fitDistance(3.2, 2.5, a) * 1.02;
  camState.layoutT.set(0, -0.08, 0); camState.layout.set(0, -0.08, dL);
  const dH = mobile ? fitDistance(1.55, 1.6, a) : fitDistance(1.4, 1.28, a * 0.6);
  const orbit = -0.42;
  // masaüstü: ceket sağda (metne yer aç); dar ekranlarda daha da sağa. Mobil: ceket üstte, metin altta.
  const xOff = -0.62 - Math.max(0, 1.75 - a) * 0.55;
  camState.heroT.set(mobile ? 0 : xOff, mobile ? -0.72 : 0.02, 0);
  camState.hero.set(camState.heroT.x + Math.sin(orbit) * dH, camState.heroT.y + 0.22, Math.cos(orbit) * dH);
}

/* ---------- Etkileşim: sürükleyerek döndür + imleç paralaksı ---------- */
let rotY = 0, rotVel = 0, dragging = false, lastX = 0, px = 0, py = 0;
canvas.addEventListener("pointerdown", e => { if (!doneFlag) return; dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); root.classList.add("grabbing"); });
canvas.addEventListener("pointermove", e => {
  const r = canvas.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - 0.5; py = (e.clientY - r.top) / r.height - 0.5;
  if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; rotVel = dx * 0.0065; rotY += rotVel;
});
const endDrag = () => { dragging = false; root.classList.remove("grabbing"); };
canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);

/* ---------- Atla ---------- */
root.querySelector(".intro-skip")?.addEventListener("click", () => { timeScale = 7; });

/* ---------- Renk seçici ---------- */
let targetColor = leatherColor.clone();
root.querySelectorAll("[data-tone]").forEach(b => b.addEventListener("click", () => {
  root.querySelectorAll("[data-tone]").forEach(x => x.classList.toggle("active", x === b));
  targetColor = TONES[b.dataset.tone].clone();
  const lbl = root.querySelector(".intro-tone-name"); if (lbl) lbl.textContent = b.title;
}));

/* ---------- Boyut ---------- */
function resize() {
  const w = root.clientWidth, h = root.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); computeCams();
}
new ResizeObserver(resize).observe(root); resize();

/* ---------- Ana döngü ---------- */
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), ID_Q = new THREE.Quaternion();
let visible = true, last = performance.now(), elapsed = 0;

function update(dt) {
  if (time < T_END) time = Math.min(T_END, time + dt * timeScale);
  elapsed += dt;
  const t = time;

  // ana sahne opaklığı
  const fadeIn = REDUCE ? 1 : easeO(clamp01(t / 0.9));
  for (const k of ORDER) {
    const p = P[k];
    const s1 = easeIO(clamp01((t - T_LAYOUT0 - p.i * STAGGER) / T_LAYOUT_D));
    const s2 = easeIO(clamp01((t - T_ASSEMBLE0 - p.i * STAGGER) / T_ASSEMBLE_D));
    // süzülme
    const fl = tmpV.copy(p.floatPos).addScaledVector(p.drift, Math.sin(elapsed * 0.6 + p.i) );
    const pos = new THREE.Vector3().lerpVectors(fl, p.layoutPos, s1);
    pos.lerp(p.C, s2);
    const fq = tmpQ.copy(p.floatQ);
    const q = new THREE.Quaternion().slerpQuaternions(fq, p.layoutQ, s1).slerp(ID_Q, s2);
    // masaya inerken hafif "yatma" kavisi
    pos.z += Math.sin(s1 * Math.PI) * 0.25 + Math.sin(s2 * Math.PI) * 0.35;
    p.pivot.position.copy(pos); p.pivot.quaternion.copy(q);
    const curl = p.floatCurl * (1 - s1);
    p.mesh.morphTargetInfluences[0] = Math.max(curl, easeIO(clamp01((t - T_ASSEMBLE0 - 0.15 - p.i * STAGGER) / (T_ASSEMBLE_D * 0.9))));
    p.mesh.material.opacity = fadeIn;
    p.mesh.material.transparent = fadeIn < 1;
    p.mesh.material.depthWrite = fadeIn > 0.6;
  }
  // aksesuar
  const hw = easeO(clamp01((t - T_HW) / 0.6));
  metal.opacity = hw; metal.transparent = hw < 1; hardware.visible = hw > 0.001;
  hardware.position.y = (1 - hw) * 0.05;
  dust.material.opacity = 0.55 * fadeIn;
  dust.rotation.y = elapsed * 0.012; dust.position.y = Math.sin(elapsed * 0.2) * 0.05;

  // ışık süpürmesi
  const sw = clamp01((t - T_HW + 0.2) / 1.2);
  sweep.intensity = Math.sin(sw * Math.PI) * 3.5;
  sweep.position.set(lerp(-1.2, 1.4, sw), 0.5, 1.0);

  // renk
  leatherColor.lerp(targetColor, 1 - Math.exp(-dt * 5));
  const sc = scaledColor(); for (const k of ORDER) P[k].mesh.material.color.copy(sc);

  // kamera
  const c1 = easeIO(clamp01((t - T_ASSEMBLE0 + 0.1) / (T_ASSEMBLE_D + 0.9)));
  const dolly = 1 + 0.25 * (1 - easeO(clamp01(t / (T_LAYOUT0 + T_LAYOUT_D))));
  const camPos = new THREE.Vector3().copy(camState.layout).sub(camState.layoutT).multiplyScalar(dolly).add(camState.layoutT);
  camPos.lerp(camState.hero, c1);
  const camT = new THREE.Vector3().lerpVectors(camState.layoutT, camState.heroT, c1);
  // paralaks
  const par = c1 * (REDUCE ? 0 : 1);
  camPos.x += px * 0.12 * par; camPos.y += -py * 0.08 * par;
  // sayfa kaydırma: ceket hafifçe yükselip uzaklaşır
  const sy = Math.min(1, window.scrollY / Math.max(1, root.clientHeight));
  camT.y -= sy * 0.35 * c1; camPos.y -= sy * 0.35 * c1;
  camera.position.copy(camPos); camera.lookAt(camT);

  // tamamlandıktan sonra: yavaş sergi dönüşü + sürükleme ataleti
  if (t >= T_DONE) {
    if (!dragging) { rotVel *= Math.exp(-dt * 3); rotY += rotVel; }
    const idle = REDUCE ? 0 : Math.sin(elapsed * 0.35) * 0.32 * clamp01((t - T_DONE) / 0.9);
    jacket.rotation.y = rotY + idle;
  }

  // altyazı adımları + bitiş
  if (t < T_LAYOUT0 + 0.2) setStep(0);
  else if (t < T_ASSEMBLE0) setStep(1);
  else if (t < T_DONE - 0.2) setStep(2);
  else setStep(-1);
  if (t >= T_DONE && !doneFlag) {
    doneFlag = true; root.classList.add("is-done");
    try { localStorage.setItem("undo_intro_seen", "1"); } catch {}
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (visible && !document.hidden) { update(dt); renderer.render(scene, camera); }
  requestAnimationFrame(frame);
}
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(root);

// geliştirici: belirli bir ana atla (ör. __undoIntro.seek(4))
window.__undoIntro = { seek(s) { time = s; update(0); renderer.render(scene, camera); } };

// ilk kare hazır → yükleme perdesini kaldır
update(0); renderer.render(scene, camera);
root.classList.add("is-ready");
requestAnimationFrame(t => { last = t; frame(t); });
