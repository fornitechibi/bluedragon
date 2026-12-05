import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { advisories, cvssRating, formatDate } from '../../data/advisories';
import { findingHref } from '../../data/findings';
import { certifications } from '../../data/certifications';
import { renderCard, type Card } from '../../lib/og';

// One 1200x630 card per page, written to /og/<slug>.png at build time.
export const getStaticPaths = (async () => {
  const findings = await getCollection('findings');
  const entries: { slug: string; card: Card }[] = [
    { slug: 'home', card: { kind: 'home' } },
    {
      slug: 'findings',
      card: {
        kind: 'page',
        eyebrow: 'Public technical reports',
        title: 'Findings, written up in full',
        subtitle: `${findings.length} reports across QUIC, sandboxes, crypto libraries, execution clients and consensus.`,
      },
    },
    {
      slug: 'certifications',
      card: {
        kind: 'page',
        eyebrow: 'Credentials',
        title: 'Certifications',
        subtitle: `${certifications.length} credentials across blockchain security, defensive and cloud security, and industry simulations.`,
      },
    },
    {
      slug: 'advisories',
      card: {
        kind: 'page',
        eyebrow: 'Credited by Microsoft',
        title: 'Credited CVEs',
        subtitle: advisories.map((a) => a.id).join(' and ') + ', fixed in the October 2026 security updates.',
      },
    },
    ...findings.map((e) => ({
      slug: findingHref(e.data.series, e.id).replace(/^\//, ''),
      card: {
        kind: 'report',
        title: e.data.title,
        product: e.data.product,
        target: e.data.target,
        severity: e.data.severity,
        reach: e.data.reach,
        component: e.data.component,
        date: e.data.date,
      } satisfies Card,
    })),
    ...advisories.map((a) => ({
      slug: `advisories/${a.slug}`,
      card: {
        kind: 'advisory',
        id: a.id,
        title: a.title,
        cvss: a.cvss.base,
        rating: a.severity === 'Important' ? 'Important' : cvssRating(a.cvss.base),
        cwe: a.cwe.id,
        released: formatDate(a.released),
      } satisfies Card,
    })),
  ];
  return entries.map(({ slug, card }) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderCard(props.card as Card);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' },
  });
};
