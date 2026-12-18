import {
  BufferAttribute, BufferGeometry, Color, Group, LineBasicMaterial, LineSegments,
  PerspectiveCamera, Points, PointsMaterial, Scene, WebGLRenderer, CanvasTexture,
} from "three";

export type AgentGraphVariant = "hero" | "contact";

interface VariantConfig {
  color: string;
  nodes: number;
  nodesSmall: number;
  nodeOpacity: number;
  lineOpacity: number;
  parallax: boolean;
  offsetX: number;
}

const VARIANTS: Record<AgentGraphVariant, VariantConfig> = {
  hero: { color: "#d8f36a", nodes: 64, nodesSmall: 34, nodeOpacity: 0.7, lineOpacity: 0.2, parallax: true, offsetX: 0.9 },
  contact: { color: "#17171a", nodes: 40, nodesSmall: 22, nodeOpacity: 0.22, lineOpacity: 0.1, parallax: false, offsetX: 0 },
};

// Small deterministic PRNG so the layout is stable between visits.
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Round sprite so points render as dots, not squares.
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

export function mountAgentGraph(
  host: HTMLElement,
  variantName: AgentGraphVariant,
  onReady?: () => void,
): () => void {
  const v = VARIANTS[variantName] ?? VARIANTS.hero;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const count = small ? v.nodesSmall : v.nodes;

  const renderer = new WebGLRenderer({ alpha: true, antialias: !small, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 9;
  const group = new Group();
  scene.add(group);

  // Nodes spread through a flattened volume, edges to each node's nearest neighbours.
  const rand = rng(variantName === "hero" ? 7 : 19);
  const pos: number[] = [];
  for (let i = 0; i < count; i++) {
    const r = 1.6 + rand() * 2.6;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    pos.push(r * Math.sin(phi) * Math.cos(theta) * 1.25, r * Math.cos(phi) * 0.9, r * Math.sin(phi) * Math.sin(theta) * 0.8);
  }
  const edges = new Set<string>();
  const k = 2;
  for (let i = 0; i < count; i++) {
    const d: [dist: number, index: number][] = [];
    for (let j = 0; j < count; j++) {
      if (i === j) continue;
      const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1], dz = pos[i * 3 + 2] - pos[j * 3 + 2];
      d.push([dx * dx + dy * dy + dz * dz, j]);
    }
    d.sort((a, b) => a[0] - b[0]);
    for (let n = 0; n < k; n++) {
      const j = d[n][1];
      edges.add(i < j ? `${i}-${j}` : `${j}-${i}`);
    }
  }
  const linePos: number[] = [];
  edges.forEach((e) => {
    const [a, b] = e.split("-").map(Number);
    linePos.push(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]);
  });

  const color = new Color(v.color);
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  const tex = dotTexture();
  const nodeMat = new PointsMaterial({
    color, size: small ? 0.16 : 0.14, map: tex, transparent: true, opacity: v.nodeOpacity,
    depthWrite: false, sizeAttenuation: true,
  });
  group.add(new Points(nodeGeo, nodeMat));

  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute("position", new BufferAttribute(new Float32Array(linePos), 3));
  const lineMat = new LineBasicMaterial({ color, transparent: true, opacity: v.lineOpacity, depthWrite: false });
  group.add(new LineSegments(lineGeo, lineMat));

  group.rotation.x = 0.35;
  group.position.x = v.offsetX;
  group.rotation.y = 0.6;

  let width = 0, height = 0;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w; height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = host.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onLeave = () => { pointer.tx = 0; pointer.ty = 0; };

  function render() {
    renderer.render(scene, camera);
  }

  let raf = 0;
  let last = 0;
  let visible = true;
  const frame = (t: number) => {
    raf = 0;
    const dt = Math.min((t - last) / 1000 || 0, 0.05);
    last = t;
    group.rotation.y += dt * 0.06;
    group.rotation.x = 0.35 + Math.sin(t / 9000) * 0.05;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    group.position.x = v.offsetX + pointer.x * 0.35;
    group.position.y = -pointer.y * 0.25;
    render();
    raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    const run = visible && !document.hidden && !reduced.matches;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    if (!run) render();
  };

  const tile = host.parentElement || host;
  if (v.parallax && !small) {
    tile.addEventListener("pointermove", onPointer, { passive: true });
    tile.addEventListener("pointerleave", onLeave, { passive: true });
  }
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    sync();
  });
  io.observe(host);
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);

  resize();
  render();
  sync();
  requestAnimationFrame(() => onReady && onReady());

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
    tile.removeEventListener("pointermove", onPointer);
    tile.removeEventListener("pointerleave", onLeave);
    nodeGeo.dispose(); lineGeo.dispose(); nodeMat.dispose(); lineMat.dispose(); tex.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
