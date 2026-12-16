/* ============================================================
   UNDO — Ürün sayfası: 3D deri numunesi
   Ürünün deri türü ve seçili rengiyle, kenarı dikişli, UNDO mühürlü
   bir deri parçası. Sürükleyerek çevrilir; imleç "sıyırma ışığını"
   gezdirerek gren dokusunu gösterir. Temsilidir (ürünün kendisi değil).
   Yalnızca kullanıcı "3D Deri" sekmesini açınca yüklenir.
   ============================================================ */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { grainNormalTexture, panelMapTexture, BASE_L } from "./leather-kit.js";

export function mountLeatherViewer(host, { hex, suede = false }) {
  const canvas = document.createElement("canvas");
  canvas.className = "l3d-canvas";
  host.prepend(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  camera.position.set(0, 0.32, 2.45); camera.lookAt(0, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  scene.add(new THREE.HemisphereLight(0x4a3a2c, 0x0a0806, 0.8));
  const key = new THREE.DirectionalLight(0xffe2c2, 1.9); key.position.set(-1.6, 2.2, 2.4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffae6a, 1.6); rim.position.set(2, 0.8, -1.8); scene.add(rim);
  const rake = new THREE.PointLight(0xffe6c8, 0.9, 2.6, 1.6); rake.position.set(0.4, 0.5, 0.8); scene.add(rake);

  /* Dalgalı, hafif kıvrık deri parçası */
  const W = 1.25, H = 0.88;
  const g = new THREE.PlaneGeometry(W, H, 120, 90);
  const pos = g.attributes.position, uv = g.attributes.uv;
  const uv1 = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const z = -0.16 * x * x + 0.035 * Math.sin(x * 4.2 + 0.6) * Math.cos(y * 3.1) + 0.05 * Math.sin(y * 2.3 + x * 1.1) * (x + 0.6);
    pos.setZ(i, z);
    uv1[i * 2] = uv.getX(i) * W * 3; uv1[i * 2 + 1] = uv.getY(i) * H * 3;
  }
  g.setAttribute("uv1", new THREE.BufferAttribute(uv1, 2));
  g.computeVertexNormals();

  const grain = grainNormalTexture(renderer);
  const map = panelMapTexture(renderer, W, H, 21, "UNDO\n1989");
  const mat = new THREE.MeshPhysicalMaterial({ map, normalMap: grain, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(g, mat);
  mesh.rotation.x = -0.18;
  scene.add(mesh);

  const target = new THREE.Color(), current = new THREE.Color();
  function applyFinish(isSuede) {
    // süet: mat, kadifemsi; düz deri: hafif cilalı
    Object.assign(mat, isSuede
      ? { roughness: 0.95, clearcoat: 0, sheen: 1, sheenRoughness: 0.85 }
      : { roughness: 0.5, clearcoat: 0.34, clearcoatRoughness: 0.42, sheen: 0.4, sheenRoughness: 0.55 });
    mat.sheenColor = new THREE.Color(isSuede ? "#d8c4a8" : "#c99a6a");
    mat.normalScale.setScalar(isSuede ? 0.18 : 0.6);
    mat.needsUpdate = true;
  }
  function setColor(h, isSuede) {
    target.set(h).multiplyScalar(1 / BASE_L);
    applyFinish(!!isSuede);
  }
  setColor(hex, suede); current.copy(target); mat.color.copy(current);

  /* Etkileşim: yatay sürükleme çevirir (dikey sayfa kaydırması serbest) */
  let rotY = -0.35, rotX = -0.18, vel = 0, dragging = false, lx = 0, ly = 0, idle = 0;
  const lightTarget = new THREE.Vector2(0.4, 0.5);
  canvas.addEventListener("pointerdown", e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); host.classList.add("grabbing"); });
  canvas.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect();
    lightTarget.set(((e.clientX - r.left) / r.width - 0.5) * 2, -((e.clientY - r.top) / r.height - 0.5) * 2);
    if (!dragging) return;
    vel = (e.clientX - lx) * 0.008; rotY += vel; rotX = Math.max(-0.9, Math.min(0.5, rotX + (e.clientY - ly) * 0.005));
    lx = e.clientX; ly = e.clientY; idle = 0;
  });
  const end = () => { dragging = false; host.classList.remove("grabbing"); };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);

  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const d = Math.max(0.5 / tan, 0.64 / (tan * camera.aspect)) * 1.04; // parça kenarları kadrajda kalsın
    camera.position.set(0, d * 0.13, d); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();

  let visible = true, alive = true, last = performance.now(), t = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(host);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible && !document.hidden && !host.hidden) {
      t += dt; idle += dt;
      if (!dragging) { vel *= Math.exp(-dt * 3); rotY += vel; if (!reduce && idle > 1.5) rotY += dt * 0.18; }
      mesh.rotation.set(rotX, rotY, 0);
      rake.position.x += (lightTarget.x * 0.9 - rake.position.x) * (1 - Math.exp(-dt * 6));
      rake.position.y += (lightTarget.y * 0.7 + 0.2 - rake.position.y) * (1 - Math.exp(-dt * 6));
      current.lerp(target, 1 - Math.exp(-dt * 6)); mat.color.copy(current);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    setColor,
    dispose() { alive = false; ro.disconnect(); io.disconnect(); renderer.dispose(); g.dispose(); mat.dispose(); map.dispose(); grain.dispose(); canvas.remove(); },
  };
}
