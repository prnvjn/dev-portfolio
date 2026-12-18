import {
  AmbientLight, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, Group,
  InstancedMesh, LineBasicMaterial, LineSegments, MeshLambertMaterial,
  Object3D, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, Scene, TetrahedronGeometry,
  WebGLRenderer, CanvasTexture,
} from "three";

const LIME = "#d8f36a";
const INK = "#17171a";
const DURATION = 2.5; // seconds
const BURST_AT = 0.45; // graph holds briefly, then bursts
const STATIC_FRAME = 1.0; // reduced motion: a composed mid-burst frame

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function dotTexture(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (!g) throw new Error("2D canvas context unavailable");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

interface Piece {
  origin: [number, number, number];
  velocity: [number, number, number];
  spin: [number, number, number];
  rot0: [number, number, number];
  size: number;
}

export function mountThanksBurst(host: HTMLElement, onReady?: () => void): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const nodes = small ? 28 : 56;
  const confetti = small ? 40 : 96;

  const renderer = new WebGLRenderer({ alpha: true, antialias: !small, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 10;
  const group = new Group();
  scene.add(group);
  scene.add(new AmbientLight(0xffffff, 1.4));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(2, 4, 5);
  scene.add(key);

  // Agent-graph motif: nodes in a flattened volume, edges to nearest neighbours (same as the hero).
  const rand = rng(11);
  const pos: number[] = [];
  for (let i = 0; i < nodes; i++) {
    const r = 1.3 + rand() * 2.2;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    pos.push(r * Math.sin(phi) * Math.cos(theta) * 2.3, r * Math.cos(phi) * 1.0, r * Math.sin(phi) * Math.sin(theta) * 0.7);
  }
  const edges = new Set<string>();
  for (let i = 0; i < nodes; i++) {
    const d: [number, number][] = [];
    for (let j = 0; j < nodes; j++) {
      if (i === j) continue;
      const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1], dz = pos[i * 3 + 2] - pos[j * 3 + 2];
      d.push([dx * dx + dy * dy + dz * dz, j]);
    }
    d.sort((a, b) => a[0] - b[0]);
    for (let n = 0; n < 2; n++) {
      const j = d[n][1];
      edges.add(i < j ? `${i}-${j}` : `${j}-${i}`);
    }
  }
  const linePos: number[] = [];
  edges.forEach((e) => {
    const [a, b] = e.split("-").map(Number);
    linePos.push(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]);
  });

  const tex = dotTexture();
  const inkNodes = new BufferGeometry();
  const limeNodes = new BufferGeometry();
  const inkPos: number[] = [], limePos: number[] = [];
  for (let i = 0; i < nodes; i++) (i % 3 === 0 ? limePos : inkPos).push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  inkNodes.setAttribute("position", new BufferAttribute(new Float32Array(inkPos), 3));
  limeNodes.setAttribute("position", new BufferAttribute(new Float32Array(limePos), 3));
  const inkMat = new PointsMaterial({ color: new Color(INK), size: small ? 0.26 : 0.24, map: tex, transparent: true, opacity: 0.9, depthWrite: false });
  const limeMat = new PointsMaterial({ color: new Color(LIME), size: small ? 0.32 : 0.3, map: tex, transparent: true, opacity: 1, depthWrite: false });
  // Lime nodes get a thin ink halo so they read on the light tile.
  const haloMat = new PointsMaterial({ color: new Color(INK), size: small ? 0.38 : 0.36, map: tex, transparent: true, opacity: 0.4, depthWrite: false });
  const graph = new Group();
  const halo = new Points(limeNodes, haloMat);
  halo.position.z = -0.01;
  graph.add(halo, new Points(inkNodes, inkMat), new Points(limeNodes, limeMat));
  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute("position", new BufferAttribute(new Float32Array(linePos), 3));
  const lineMat = new LineBasicMaterial({ color: new Color(INK), transparent: true, opacity: 0.38, depthWrite: false });
  graph.add(new LineSegments(lineGeo, lineMat));
  group.add(graph);

  // Confetti: small planes and tetrahedra that start at graph nodes and fly outward.
  const pieces: Piece[] = [];
  for (let i = 0; i < confetti; i++) {
    const n = Math.floor(rand() * nodes);
    const ox = pos[n * 3], oy = pos[n * 3 + 1], oz = pos[n * 3 + 2];
    const len = Math.hypot(ox, oy) || 1;
    const speed = (small ? 2.4 : 3.4) + rand() * 3.6;
    const spread = (rand() - 0.5) * 1.2;
    pieces.push({
      origin: [ox, oy, oz],
      velocity: [(ox / len) * speed + spread, (oy / len) * speed + 1.4 + rand() * 2.0, (rand() - 0.5) * 3],
      spin: [(rand() - 0.5) * 6, (rand() - 0.5) * 6, (rand() - 0.5) * 4],
      rot0: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
      size: (small ? 0.2 : 0.24) + rand() * 0.14,
    });
  }
  const palette = [LIME, INK, LIME, "#b9d64a", LIME, INK];
  const planeGeo = new PlaneGeometry(1.6, 1);
  const tetraGeo = new TetrahedronGeometry(0.9);
  const planeMat = new MeshLambertMaterial({ side: DoubleSide, transparent: true });
  const tetraMat = new MeshLambertMaterial({ transparent: true, flatShading: true });
  const planeCount = Math.ceil(confetti / 2);
  const tetraCount = confetti - planeCount;
  const planes = new InstancedMesh(planeGeo, planeMat, planeCount);
  const tetras = new InstancedMesh(tetraGeo, tetraMat, tetraCount);
  const pieceIndex = (mesh: "plane" | "tetra", i: number) => (mesh === "plane" ? i * 2 : i * 2 + 1);
  for (let i = 0; i < planeCount; i++) planes.setColorAt(i, new Color(palette[pieceIndex("plane", i) % palette.length]));
  for (let i = 0; i < tetraCount; i++) tetras.setColorAt(i, new Color(palette[pieceIndex("tetra", i) % palette.length]));
  planes.frustumCulled = false; tetras.frustumCulled = false;
  group.add(planes, tetras);
  const dummy = new Object3D();

  group.rotation.x = 0.2;

  const setPieces = (t: number) => {
    const bt = Math.max(0, t - BURST_AT);
    const appear = easeOut(clamp01(bt / 0.18));
    const fade = 1 - clamp01((t - 1.6) / (DURATION - 1.6));
    let pi = 0, ti = 0;
    pieces.forEach((p, i) => {
      const drag = 1 - Math.exp(-1.1 * bt); // slows down after the burst
      const travel = bt > 0 ? drag / 1.1 : 0;
      dummy.position.set(
        p.origin[0] + p.velocity[0] * travel,
        p.origin[1] + p.velocity[1] * travel - 0.5 * 3.2 * bt * bt * 0.6,
        p.origin[2] + p.velocity[2] * travel,
      );
      dummy.rotation.set(p.rot0[0] + p.spin[0] * bt, p.rot0[1] + p.spin[1] * bt, p.rot0[2] + p.spin[2] * bt);
      dummy.scale.setScalar(p.size * appear * (0.6 + 0.4 * fade));
      dummy.updateMatrix();
      if (i % 2 === 0) planes.setMatrixAt(pi++, dummy.matrix);
      else tetras.setMatrixAt(ti++, dummy.matrix);
    });
    planes.instanceMatrix.needsUpdate = true;
    tetras.instanceMatrix.needsUpdate = true;
    planeMat.opacity = fade;
    tetraMat.opacity = fade;
    planes.visible = tetras.visible = bt > 0 && fade > 0;
  };

  const setGraph = (t: number) => {
    const bt = Math.max(0, t - BURST_AT);
    const scale = 1 + easeOut(clamp01(bt / 1.2)) * 1.4;
    graph.scale.setScalar(fit * scale * (t < BURST_AT ? 0.94 + 0.06 * easeOut(t / BURST_AT) : 1));
    const fade = 1 - clamp01(bt / 0.9);
    inkMat.opacity = 0.9 * fade;
    limeMat.opacity = fade;
    haloMat.opacity = 0.4 * fade;
    lineMat.opacity = 0.38 * (1 - clamp01(bt / 0.6));
    graph.visible = fade > 0;
    graph.rotation.y = 0.5 + t * 0.25;
  };

  const draw = (t: number) => {
    setGraph(t);
    setPieces(t);
    renderer.render(scene, camera);
  };

  let width = 0, height = 0;
  let fit = 1;
  let time = reduced.matches ? STATIC_FRAME : 0;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the burst in frame on narrow, tall tiles.
      // Portrait tiles: pull back and shrink the motif so the graph fits the width.
      const portrait = w / h < 0.9;
      camera.position.z = portrait ? 12 : 10;
      fit = portrait ? 0.62 : 1;
      camera.updateProjectionMatrix();
    }
    draw(time);
  };

  let raf = 0;
  let last = 0;
  let finished = false;
  let disposed = false;

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    ro.disconnect();
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", onReducedChange);
    [inkNodes, limeNodes, lineGeo, planeGeo, tetraGeo].forEach((g) => g.dispose());
    [inkMat, limeMat, haloMat, lineMat, planeMat, tetraMat].forEach((m) => m.dispose());
    planes.dispose(); tetras.dispose();
    tex.dispose();
    renderer.dispose();
    canvas.remove();
  };

  const frame = (now: number) => {
    raf = 0;
    time += Math.min((now - last) / 1000 || 0, 0.05);
    last = now;
    if (time >= DURATION) {
      finished = true;
      dispose(); // plays once, then frees the WebGL context
      return;
    }
    draw(time);
    raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    if (finished || disposed || reduced.matches) return;
    const run = !document.hidden;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  function onReducedChange() {
    if (reduced.matches && !disposed) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      time = STATIC_FRAME;
      draw(time);
    }
  }

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", onReducedChange);

  resize();
  sync();
  requestAnimationFrame(() => onReady && onReady());

  return dispose;
}

