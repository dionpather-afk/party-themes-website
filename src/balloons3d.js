// Hero: glossy 3D balloons you can pop. Bundled with three.js by esbuild.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function startBalloons(host, { onPop } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.45; renderer.toneMappingExposure = 0.95;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 16);
  scene.add(new THREE.HemisphereLight(0xfff0f8, 0x2a0e52, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 6, 8); scene.add(key);

  // Teardrop balloon from a lathe profile
  const prof = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, a = t * Math.PI;
    const r = Math.sin(a) * (1 - 0.32 * Math.pow(t, 2.2)) * 1.0;
    const y = -Math.cos(a) * 1.22 - 0.25 * Math.pow(t, 3);
    prof.push(new THREE.Vector2(Math.max(r, 0.001), -y));
  }
  const balloonGeo = new THREE.LatheGeometry(prof, 48);
  balloonGeo.translate(0, -0.1, 0);
  const knotGeo = new THREE.ConeGeometry(0.13, 0.22, 16); knotGeo.translate(0, -1.14, 0);

  const palette = [
    { c: 0xff3d8b }, { c: 0xffd23f }, { c: 0x12c2b5 }, { c: 0x7b3fe4 },
    { c: 0xffffff, pearl: true }, { c: 0xd9a441, metal: true }, { c: 0xff7ab2 }, { c: 0xff3d8b },
    { c: 0x12c2b5 }, { c: 0xffd23f }, { c: 0xc9b6ff, pearl: true }
  ];
  const group = new THREE.Group(); scene.add(group);
  const balloons = [];
  palette.forEach((p, i) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: p.c, roughness: p.metal ? 0.18 : 0.28, metalness: p.metal ? 0.95 : 0.0,
      clearcoat: 1, clearcoatRoughness: 0.12, sheen: p.pearl ? 1 : 0, sheenColor: new THREE.Color(0xffc2da),
      iridescence: p.pearl ? 0.6 : 0
    });
    const m = new THREE.Mesh(balloonGeo, mat);
    const knot = new THREE.Mesh(knotGeo, mat); m.add(knot);
    const strPts = Array.from({ length: 14 }, (_, k) => new THREE.Vector3(0, -1.25 - k * 0.32, 0));
    const strGeo = new THREE.BufferGeometry().setFromPoints(strPts);
    const str = new THREE.Line(strGeo, new THREE.LineBasicMaterial({ color: 0xf6e7ff, transparent: true, opacity: 0.55 }));
    m.add(str);
    const b = { mesh: m, str, strGeo, base: new THREE.Vector3(), phase: Math.random() * 6.28, speed: 0.5 + Math.random() * 0.5, scale: 0.85 + Math.random() * 0.45, popped: 0, respawn: 0 };
    balloons.push(b); group.add(m);
  });
  function layout() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    const aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * aspect;
    // golden-angle scatter, kept inside the frame
    balloons.forEach((b, i) => {
      const t = (i + 0.5) / balloons.length, ang = i * 2.39996;
      const rr = Math.sqrt(t);
      b.base.set(Math.cos(ang) * rr * halfW * 0.86, Math.sin(ang) * rr * halfH * 0.7 + halfH * 0.08, -Math.random() * 3);
      b.mesh.position.copy(b.base); b.mesh.scale.setScalar(b.scale);
    });
  }
  layout(); new ResizeObserver(layout).observe(host);

  // Confetti (instanced) for pops
  const CONF = 260, confGeo = new THREE.PlaneGeometry(0.16, 0.08);
  const confMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, vertexColors: false });
  const conf = new THREE.InstancedMesh(confGeo, confMat, CONF);
  conf.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const confCols = [0xff3d8b, 0xffd23f, 0x12c2b5, 0xffffff, 0x9b6bff].map(c => new THREE.Color(c));
  const parts = Array.from({ length: CONF }, (_, i) => ({ p: new THREE.Vector3(0, -99, 0), v: new THREE.Vector3(), r: new THREE.Euler(), life: 0 }));
  parts.forEach((_, i) => conf.setColorAt(i, confCols[i % confCols.length]));
  scene.add(conf);
  let confCursor = 0;
  const dummy = new THREE.Object3D();
  function burst(at, n = 60) {
    for (let k = 0; k < n; k++) {
      const q = parts[confCursor = (confCursor + 1) % CONF];
      q.p.copy(at); q.v.set((Math.random() - .5) * 9, Math.random() * 7 + 1, (Math.random() - .5) * 5);
      q.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); q.life = 2.4;
    }
  }

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), look = new THREE.Vector2();
  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    look.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
  });
  host.addEventListener('pointerdown', e => {
    const r = host.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(balloons.filter(b => !b.popped).map(b => b.mesh), false)[0];
    if (!hit) return;
    const b = balloons.find(x => x.mesh === hit.object);
    b.popped = 1; b.respawn = 2.2; burst(b.mesh.position.clone());
    onPop && onPop(balloons.filter(x => x.popped).length);
    if (reduce) frame(0.016);
  });

  let visible = true, last = performance.now(), clock = 0, raf;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });

  function frame(dt) {
    clock += dt;
    camera.position.x += (look.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (look.y * 0.8 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    balloons.forEach(b => {
      const m = b.mesh;
      if (b.popped) {
        if (b.popped === 1) { m.scale.multiplyScalar(1.35); if (m.scale.x > b.scale * 1.6) { m.visible = false; b.popped = 2; } }
        b.respawn -= dt;
        if (b.respawn <= 0) { b.popped = 0; m.visible = true; m.scale.setScalar(b.scale); m.position.set(b.base.x, b.base.y - 9, b.base.z); }
        return;
      }
      const s = reduce ? 0 : 1;
      const tx = b.base.x + Math.sin(clock * b.speed + b.phase) * 0.35 * s;
      const ty = b.base.y + Math.sin(clock * b.speed * 0.8 + b.phase * 2) * 0.45 * s;
      m.position.x += (tx - m.position.x) * 0.06; m.position.y += (ty - m.position.y) * 0.05;
      m.rotation.z = Math.sin(clock * b.speed + b.phase) * 0.12 * s;
      m.rotation.y = clock * 0.25 * s + b.phase;
      // sway the string
      const pos = b.strGeo.attributes.position;
      for (let k = 0; k < pos.count; k++) pos.setX(k, Math.sin(clock * 2 + k * 0.45 + b.phase) * 0.05 * k * s);
      pos.needsUpdate = true;
    });
    let any = false;
    parts.forEach((q, i) => {
      if (q.life > 0) {
        any = true; q.life -= dt; q.v.y -= 9 * dt; q.v.multiplyScalar(0.985); q.p.addScaledVector(q.v, dt);
        q.r.x += dt * 6; q.r.y += dt * 4;
      } else q.p.y = -99;
      dummy.position.copy(q.p); dummy.rotation.copy(q.r); dummy.updateMatrix(); conf.setMatrixAt(i, dummy.matrix);
    });
    conf.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    return any;
  }
  function loop() {
    cancelAnimationFrame(raf);
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const busy = frame(dt) || balloons.some(b => b.popped);
      if (!visible || document.hidden) return;
      if (reduce && !busy) return;
      raf = requestAnimationFrame(tick);
    };
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
  frame(0.016); loop();
  return true;
}
