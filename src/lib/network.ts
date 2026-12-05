// Deterministic network art for the four research stages, shared by the homepage hero (animated,
// light Swiss palette) and the social cards (static, dark palette, rasterised at build time).

/** Monochrome palette for the light homepage: black ink, grey links, one tan accent. */
export const LIGHT = {
  ink: '#0a0a0a',
  grey: '#9ca3af',
  tan: '#b38b6d',
  paper: '#f5f1e8',
} as const;

export const COLORS = {
  sec: '#ff7a59',
  chain: '#f2b54a',
  ai: '#4fd1a5',
  dragon: '#4d8dff',
  frost: '#a9cbff',
} as const;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Options {
  /** Adds CSS classes so the hero stylesheet can animate pulses and flowing dashes. */
  animate?: boolean;
  /** Data URI of the portrait, drawn in the centre ring (used by the social cards). */
  avatar?: string;
  seed?: number;
  /** 'dark' keeps the coloured social-card look; 'light' is the monochrome homepage palette. */
  theme?: 'dark' | 'light';
}

const W = 560;
const H = 460;
export const CX = 280;
export const CY = 230;

export function networkSvg({ animate = false, avatar, seed = 11, theme = 'dark' }: Options = {}) {
  const rnd = rng(seed);
  const light = theme === 'light';
  const tone = (c: string) => (light ? LIGHT.ink : c);
  const clusters = [
    { cx: 104, cy: 96, color: tone(COLORS.ai) },
    { cx: 456, cy: 96, color: tone(COLORS.sec) },
    { cx: 456, cy: 364, color: tone(COLORS.chain) },
    { cx: 104, cy: 364, color: tone(COLORS.frost) },
  ];

  const nodes: { x: number; y: number; color: string; k: number }[] = [];
  clusters.forEach((c, k) => {
    for (let i = 0; i < 7; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 12 + rnd() * 54;
      nodes.push({
        x: Math.min(Math.max(c.cx + Math.cos(a) * r * 1.15, 14), W - 14),
        y: Math.min(Math.max(c.cy + Math.sin(a) * r * 0.9, 14), H - 14),
        color: c.color,
        k,
      });
    }
  });

  const keys = new Set<string>();
  const edges: [number, number][] = [];
  const add = (i: number, j: number) => {
    const key = i < j ? `${i}-${j}` : `${j}-${i}`;
    if (i !== j && !keys.has(key)) {
      keys.add(key);
      edges.push([i, j]);
    }
  };
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => ({ j, d: Math.hypot(n.x - m.x, n.y - m.y) }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach((o) => add(i, o.j));
  });
  // Deliberate links around the cycle: understand, discover, prevent, evaluate, and back.
  ([[0, 1], [1, 2], [2, 3], [3, 0]] as const).forEach(([ca, cb]) => {
    let best = { d: Infinity, i: 0, j: 0 };
    nodes.forEach((n, i) => {
      if (n.k !== ca) return;
      nodes.forEach((m, j) => {
        if (m.k !== cb) return;
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < best.d) best = { d, i, j };
      });
    });
    add(best.i, best.j);
  });

  const lines = edges
    .map(([i, j], n) => {
      const a = nodes[i];
      const b = nodes[j];
      const cross = a.k !== b.k;
      const flow = cross || n % 3 === 0;
      const delay = (-rnd() * 4).toFixed(2);
      return `<line${flow ? ` class="${animate ? 'net-flow' : ''}"` : ''} x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${cross ? (light ? LIGHT.tan : COLORS.frost) : light ? LIGHT.grey : a.color}" stroke-opacity="${cross ? (light ? 0.9 : 0.5) : light ? 0.7 : 0.3}"${flow ? ' stroke-dasharray="3 7"' : ''}${animate && flow ? ` style="animation-delay:${delay}s"` : ''}/>`;
    })
    .join('');

  const dots = nodes
    .map((n) => {
      const r = [2.8, 3.4, 4.2][Math.floor(rnd() * 3)];
      const delay = (-rnd() * 3.6).toFixed(2);
      return `<circle${animate ? ' class="net-node"' : ''} cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r}" fill="${n.color}"${animate ? ` style="animation-delay:${delay}s"` : ''}/>`;
    })
    .join('');

  const labels = [
    ['01 UNDERSTAND', 104, 178, COLORS.ai],
    ['02 DISCOVER', 456, 178, COLORS.sec],
    ['03 PREVENT', 456, 446, COLORS.chain],
    ['04 EVALUATE', 104, 446, COLORS.frost],
  ]
    .map(
      ([t, x, y, c]) =>
        `<text x="${x}" y="${y}" text-anchor="middle" font-size="10" letter-spacing="2.4" fill="${light ? LIGHT.ink : c}" fill-opacity="${light ? 1 : 0.8}" font-family="IBM Plex Mono,ui-monospace,Menlo,Consolas,monospace">${t}</text>`,
    )
    .join('');

  const portrait = avatar
    ? `<defs><clipPath id="av"><circle cx="${CX}" cy="${CY}" r="66"/></clipPath></defs><circle cx="${CX}" cy="${CY}" r="68" fill="#101c30"/><image xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="${avatar}" x="${CX - 66}" y="${CY - 66}" width="132" height="132" clip-path="url(#av)" preserveAspectRatio="xMidYMid slice"/><circle cx="${CX}" cy="${CY}" r="66" fill="none" stroke="${COLORS.dragon}" stroke-width="2"/>`
    : '';

  const rings = `<circle${animate ? ' class="net-ring"' : ''} cx="${CX}" cy="${CY}" r="84" fill="none" stroke="${light ? LIGHT.ink : COLORS.dragon}" stroke-opacity="${light ? 0.85 : 0.7}" stroke-width="1.6" stroke-dasharray="3 9"/><circle${animate ? ' class="net-ring net-ring-rev"' : ''} cx="${CX}" cy="${CY}" r="76" fill="none" stroke="${light ? LIGHT.tan : COLORS.frost}" stroke-opacity="${light ? 0.9 : 0.3}" stroke-width="1" stroke-dasharray="24 14"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="A network of four node clusters for the research stages, understand, discover, prevent and evaluate, linked in a cycle around the researcher's portrait" ${animate ? 'class="net"' : ''}><g>${lines}</g><g>${dots}</g>${labels}${rings}${portrait}</svg>`;
}
