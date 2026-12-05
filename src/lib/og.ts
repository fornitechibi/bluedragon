// Social cards (X, LinkedIn, Slack, iMessage...). Rendered at build time with satori + resvg,
// so every page gets a 1200x630 PNG that matches the site instead of one shared screenshot.
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { COLORS, networkSvg } from './network';

const ROOT = process.cwd();
const font = (pkg: string, file: string) =>
  fs.readFileSync(path.join(ROOT, 'node_modules/@fontsource', pkg, 'files', file));

let fontsCache: { name: string; data: Buffer; weight: 400 | 500 | 600 | 700; style: 'normal' }[] | undefined;
function fonts() {
  fontsCache ??= [
    { name: 'Serif', data: font('source-serif-4', 'source-serif-4-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Sans', data: font('ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Sans', data: font('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Mono', data: font('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'), weight: 500, style: 'normal' },
  ];
  return fontsCache;
}

let avatarCache: string | undefined;
function avatar() {
  avatarCache ??= `data:image/jpeg;base64,${fs.readFileSync(path.join(ROOT, 'src/assets/avatar-360.jpg')).toString('base64')}`;
  return avatarCache;
}

const FG = '#e6eef9';
const MUTE = '#8393ad';
const SOFT = '#c3d0e6';
const INK = '#040812';
const SEV: Record<string, string> = { Critical: '#ff4d6d', High: '#ff7a59', Medium: '#f2b54a', Low: '#6fa8ff' };

type Style = Record<string, string | number>;
type El = { type: string; props: { style?: Style; children?: unknown; [k: string]: unknown } };
const h = (type: string, style: Style, children?: unknown, extra: Record<string, unknown> = {}): El => ({
  type,
  props: { style, children, ...extra },
});
const row = (style: Style, children: unknown) => h('div', { display: 'flex', ...style }, children);
const col = (style: Style, children: unknown) => h('div', { display: 'flex', flexDirection: 'column', boxSizing: 'border-box', ...style }, children);
const text = (style: Style, s: string) => h('div', { display: 'flex', ...style }, s);
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/** Dot grid + soft glow, with the network art tucked to the right. */
function backdrop(opts: { glow: string; network?: { opacity: number; avatar?: boolean; x: number; y: number; scale: number } }) {
  const net = opts.network
    ? (() => {
        const svg = networkSvg({ avatar: opts.network.avatar ? avatar() : undefined });
        const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
        const { x, y, scale, opacity } = opts.network;
        return `<g opacity="${opacity}" transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
      })()
    : '';
  return dataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#060d1d"/><stop offset="1" stop-color="${INK}"/></linearGradient>
<radialGradient id="g" cx="0.85" cy="0.05" r="0.7"><stop offset="0" stop-color="${opts.glow}" stop-opacity="0.28"/><stop offset="1" stop-color="${opts.glow}" stop-opacity="0"/></radialGradient>
<pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="${COLORS.dragon}" fill-opacity="0.16"/></pattern>
</defs>
<rect width="1200" height="630" fill="url(#b)"/><rect width="1200" height="630" fill="url(#d)"/><rect width="1200" height="630" fill="url(#g)"/>
${net}
<rect x="1" y="1" width="1198" height="628" fill="none" stroke="${COLORS.dragon}" stroke-opacity="0.28" stroke-width="2"/>
</svg>`);
}

const frame = (bg: string, children: unknown) =>
  h(
    'div',
    { display: 'flex', width: 1200, height: 630, position: 'relative', fontFamily: 'Sans', color: FG },
    [
      h('img', { position: 'absolute', top: 0, left: 0, width: 1200, height: 630 }, undefined, { src: bg, width: 1200, height: 630 }),
      // Positioned too, so it paints above the absolutely positioned backdrop.
      h('div', { display: 'flex', position: 'absolute', top: 0, left: 0, width: 1200, height: 630 }, children),
    ],
  );

const chip = (label: string, color: string) =>
  row(
    { alignItems: 'center', padding: '8px 18px', borderRadius: 999, border: `1.5px solid ${color}99`, background: `${color}1a`, marginRight: 12 },
    [
      h('div', { width: 9, height: 9, borderRadius: 9, background: color, marginRight: 10 }),
      text({ fontSize: 20, fontWeight: 600, color }, label),
    ],
  );

const brandRow = () =>
  row({ alignItems: 'center' }, [
    h('img', { width: 52, height: 52, borderRadius: 52, border: `2px solid ${COLORS.dragon}` }, undefined, { src: avatar(), width: 52, height: 52 }),
    col({ marginLeft: 16 }, [
      text({ fontSize: 24, fontWeight: 600, color: FG }, 'Shibi Kishore N'),
      text({ fontFamily: 'Mono', fontSize: 17, color: COLORS.dragon }, 'Bluedragon · security research'),
    ]),
  ]);

const domain = () => text({ fontFamily: 'Mono', fontSize: 20, color: MUTE }, 'bluedragon.shibikishore5.workers.dev');

export type Card =
  | { kind: 'home' }
  | { kind: 'report'; title: string; product: string; target: string; severity: string; reach: string; component: string; date: Date }
  | { kind: 'advisory'; id: string; title: string; cvss: number; rating: string; cwe: string; released: string }
  | { kind: 'page'; eyebrow: string; title: string; subtitle: string };

function layout(card: Card): El {
  if (card.kind === 'home') {
    return frame(
      backdrop({ glow: COLORS.dragon, network: { opacity: 1, x: 640, y: 90, scale: 0.98 } }),
      [
      // Portrait is a real <img> (resvg does not load images nested inside an SVG image).
      h('img', { position: 'absolute', left: 849, top: 250, width: 130, height: 130, borderRadius: 65, border: `3px solid ${COLORS.dragon}` }, undefined, { src: avatar(), width: 130, height: 130 }),
      col({ padding: '60px 64px', width: 700, height: 630, justifyContent: 'space-between' }, [
        col({}, [
          text({ fontFamily: 'Mono', fontSize: 20, letterSpacing: 4, color: COLORS.frost }, 'PROSPECTIVE PH.D. RESEARCHER'),
          text({ fontFamily: 'Serif', fontSize: 72, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.04, marginTop: 20 }, 'Shibi Kishore N'),
          text({ fontFamily: 'Mono', fontSize: 26, color: COLORS.dragon, marginTop: 8 }, 'aka Bluedragon'),
          text({ fontSize: 26, color: SOFT, marginTop: 22, lineHeight: 1.35 }, 'Concurrency & systems security · Ex-bug bounty triager · AI agentic engineer'),
          row({ marginTop: 30 }, [chip('Concurrency', COLORS.sec), chip('Async Rust', COLORS.chain), chip('Security', COLORS.ai)]),
        ]),
        col({}, [
          row({ marginBottom: 26 }, [
            ...(
              [
                ['1M+', 'nSLOC', COLORS.dragon],
                ['2', 'Microsoft CVEs', COLORS.chain],
                ['12', 'public reports', COLORS.ai],
                ['5,000+', 'triaged', COLORS.frost],
              ] as const
            ).map(([n, l, c]) =>
              col({ marginRight: 38 }, [
                text({ fontFamily: 'Serif', fontSize: 40, fontWeight: 600, color: c }, n),
                text({ fontFamily: 'Mono', fontSize: 16, color: MUTE }, l),
              ]),
            ),
          ]),
          domain(),
        ]),
      ]),
      ],
    );
  }

  if (card.kind === 'report') {
    const accent = SEV[card.severity] ?? COLORS.dragon;
    const size = card.title.length > 95 ? 46 : card.title.length > 70 ? 52 : 58;
    const date = card.date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    return frame(
      backdrop({ glow: accent, network: { opacity: 0.28, x: 700, y: 120, scale: 0.9 } }),
      col({ padding: '56px 64px', width: 1200, height: 630, justifyContent: 'space-between' }, [
        col({}, [
          row({ alignItems: 'center' }, [
            text({ fontFamily: 'Mono', fontSize: 20, letterSpacing: 3.5, color: COLORS.frost }, `TECHNICAL REPORT · ${card.product.toUpperCase()}`),
            row(
              { marginLeft: 22, padding: '6px 16px', borderRadius: 8, border: `1.5px solid ${accent}`, background: `${accent}22` },
              text({ fontFamily: 'Mono', fontSize: 19, letterSpacing: 2.5, color: accent }, card.severity.toUpperCase()),
            ),
          ]),
          text({ fontFamily: 'Serif', fontSize: size, fontWeight: 600, lineHeight: 1.14, letterSpacing: -1, marginTop: 30, maxWidth: 1040 }, card.title),
        ]),
        col({}, [
          row({ fontFamily: 'Mono', fontSize: 19, color: MUTE, marginBottom: 28 }, [
            text({ color: SOFT }, card.target),
            text({ margin: '0 14px' }, '/'),
            text({}, card.reach),
            text({ margin: '0 14px' }, '/'),
            text({}, date),
          ]),
          row({ justifyContent: 'space-between', alignItems: 'center' }, [brandRow(), domain()]),
        ]),
      ]),
    );
  }

  if (card.kind === 'advisory') {
    const accent = card.cvss >= 9 ? SEV.Critical : card.cvss >= 7 ? SEV.High : card.cvss >= 4 ? SEV.Medium : SEV.Low;
    return frame(
      backdrop({ glow: accent, network: { opacity: 0.22, x: 720, y: 120, scale: 0.9 } }),
      col({ padding: '56px 64px', width: 1200, height: 630, justifyContent: 'space-between' }, [
        col({}, [
          text({ fontFamily: 'Mono', fontSize: 20, letterSpacing: 3.5, color: COLORS.frost }, 'MICROSOFT SECURITY RESPONSE CENTER · CREDITED FINDER'),
          text({ fontFamily: 'Mono', fontSize: 74, fontWeight: 500, color: accent, marginTop: 26, letterSpacing: -2 }, card.id),
          text({ fontFamily: 'Serif', fontSize: 50, fontWeight: 600, lineHeight: 1.16, letterSpacing: -1, marginTop: 14, maxWidth: 1000 }, card.title),
        ]),
        col({}, [
          row({ alignItems: 'center', marginBottom: 28 }, [
            row(
              { alignItems: 'baseline', padding: '8px 20px', borderRadius: 12, border: `1.5px solid ${accent}`, background: `${accent}22`, marginRight: 18 },
              [
                text({ fontFamily: 'Serif', fontSize: 38, fontWeight: 600, color: accent }, card.cvss.toFixed(1)),
                text({ fontFamily: 'Mono', fontSize: 19, color: accent, marginLeft: 12 }, `CVSS 3.1 · ${card.rating}`),
              ],
            ),
            text({ fontFamily: 'Mono', fontSize: 19, color: MUTE }, `${card.cwe}  ·  Released ${card.released}`),
          ]),
          row({ justifyContent: 'space-between', alignItems: 'center' }, [brandRow(), domain()]),
        ]),
      ]),
    );
  }

  return frame(
    backdrop({ glow: COLORS.dragon, network: { opacity: 0.4, x: 660, y: 100, scale: 0.95 } }),
    col({ padding: '60px 64px', width: 1200, height: 630, justifyContent: 'space-between' }, [
      col({}, [
        text({ fontFamily: 'Mono', fontSize: 20, letterSpacing: 4, color: COLORS.frost }, card.eyebrow.toUpperCase()),
        text({ fontFamily: 'Serif', fontSize: 78, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05, marginTop: 24, maxWidth: 760 }, card.title),
        text({ fontSize: 28, color: SOFT, marginTop: 24, lineHeight: 1.4, maxWidth: 700 }, card.subtitle),
      ]),
      row({ justifyContent: 'space-between', alignItems: 'center' }, [brandRow(), domain()]),
    ]),
  );
}

export async function renderSvg(card: Card): Promise<string> {
  return satori(layout(card) as never, { width: 1200, height: 630, fonts: fonts() });
}

export async function renderCard(card: Card): Promise<Buffer> {
  const svg = await renderSvg(card);
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
