// Deterministic "three fields meet" network art, shared by the homepage hero (animated inline SVG)
// and the social cards (static, rasterised at build time).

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
}

const W = 560;
const H = 460;
export const CX = 280;
export const CY = 230;

export function networkSvg({ animate = false, avatar, seed = 11 }: Options = {}) {
  const rnd = rng(seed);
  const clusters = [
    { cx: 112, cy: 104, color: COLORS.sec },
    { cx: 452, cy: 112, color: COLORS.ai },
    { cx: 300, cy: 392, color: COLORS.chain },
  ];

  const nodes: { x: number; y: number; color: string; k: number }[] = [];
  clusters.forEach((c, k) => {
    for (let i = 0; i < 8; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 14 + rnd() * 62;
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
  // Deliberate links between the three fields.
  ([[0, 1], [1, 2], [0, 2]] as const).forEach(([ca, cb]) => {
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
      return `<line${flow ? ` class="${animate ? 'net-flow' : ''}"` : ''} x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${cross ? COLORS.frost : a.color}" stroke-opacity="${cross ? 0.5 : 0.3}"${flow ? ' stroke-dasharray="3 7"' : ''}${animate && flow ? ` style="animation-delay:${delay}s"` : ''}/>`;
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
    ['SECURITY', 112, 196, COLORS.sec],
    ['AGENTS', 452, 204, COLORS.ai],
    ['CHAIN', 300, 450, COLORS.chain],
  ]
    .map(
      ([t, x, y, c]) =>
        `<text x="${x}" y="${y}" text-anchor="middle" font-size="10" letter-spacing="2.4" fill="${c}" fill-opacity=".8" font-family="ui-monospace,Menlo,Consolas,monospace">${t}</text>`,
    )
    .join('');

  const portrait = avatar
    ? `<defs><clipPath id="av"><circle cx="${CX}" cy="${CY}" r="66"/></clipPath></defs><circle cx="${CX}" cy="${CY}" r="68" fill="#101c30"/><image xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="${avatar}" x="${CX - 66}" y="${CY - 66}" width="132" height="132" clip-path="url(#av)" preserveAspectRatio="xMidYMid slice"/><circle cx="${CX}" cy="${CY}" r="66" fill="none" stroke="${COLORS.dragon}" stroke-width="2"/>`
    : '';

  const rings = `<circle${animate ? ' class="net-ring"' : ''} cx="${CX}" cy="${CY}" r="${avatar ? 84 : 84}" fill="none" stroke="${COLORS.dragon}" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="3 9"/><circle${animate ? ' class="net-ring net-ring-rev"' : ''} cx="${CX}" cy="${CY}" r="76" fill="none" stroke="${COLORS.frost}" stroke-opacity=".3" stroke-width="1" stroke-dasharray="24 14"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="A network of nodes in three colours for systems security, blockchain and agentic AI, converging on the researcher's portrait" ${animate ? 'class="net"' : ''}><g>${lines}</g><g>${dots}</g>${labels}${rings}${portrait}</svg>`;
}
