// Content for the PhD-style homepage. Keep this in step with the GitHub profile README.

export type Hue = 'sec' | 'chain' | 'ai';

export const abstract = [
  'I study how the guarantees of distributed and cryptographic systems fail in practice, and how autonomous agents can find those failures faster while keeping every claim verifiable.',
  'Over two years of independent vulnerability research I have analysed QUIC stacks, sandbox boundaries, cryptographic libraries, execution clients, consensus nodes and DeFi protocols. That work has produced two CVEs credited to me by Microsoft and twelve public technical reports against Microsoft, Google, Cloudflare, Polygon and Obyte code. As a former Cantina triager I assessed more than 5,000 submissions for validity, severity and duplication.',
  'In parallel I build long-running agent systems: persistent memory, typed tool interfaces, and sandboxed proof validation so that a finding is never declared by a model alone. I am applying to doctoral programmes to turn this practice into rigorous, publishable research.',
] as const;

export const areas: {
  id: string;
  hue: Hue;
  title: string;
  topics: string[];
  question: string;
  evidence: string;
}[] = [
  {
    id: 'security',
    hue: 'sec',
    title: 'Systems security',
    topics: ['Memory-safety and integer bugs', 'Protocol state machines', 'Sandbox and FFI boundaries'],
    question:
      'Why do mature, heavily fuzzed protocol stacks still ship state-machine, integer-width and FFI-boundary errors, and what would make them detectable by construction?',
    evidence: 'Two Microsoft-credited QUIC CVEs, six MsQuic reports, gVisor nvproxy, Tink C++ and cloudflared findings.',
  },
  {
    id: 'blockchain',
    hue: 'chain',
    title: 'Blockchain',
    topics: ['Consensus and state integrity', 'Execution clients and RPC', 'Smart contracts and DeFi'],
    question:
      'Which implicit assumptions in full nodes and execution clients (state cached before commit, rollback, finality, RPC cost) let a single peer subvert state or availability?',
    evidence: 'Obyte hash-tree rollback (Critical), Polygon Bor RPC amplification, 100k+ nSLOC of EVM and DeFi review.',
  },
  {
    id: 'agents',
    hue: 'ai',
    title: 'Agentic AI',
    topics: ['Persistent agent memory', '24h+ autonomous runs', 'Machine-verified findings'],
    question:
      'How far can autonomous agents with persistent memory sustain research for 24+ hours while every claim stays machine-verified and cost-bounded?',
    evidence: 'Cipher, persistent-memory harnesses, and typed tooling designed to be more dependable than typical MCP servers.',
  },
];

export const method = [
  { n: '01', title: 'Observe', body: 'Read code, specs and prior bugs' },
  { n: '02', title: 'Hypothesize', body: 'State invariants and how they fail' },
  { n: '03', title: 'Instrument', body: 'Harness, fuzz, trace the path' },
  { n: '04', title: 'Prove', body: 'Replay a minimal PoC in a sandbox', gate: true },
  { n: '05', title: 'Disclose', body: 'Coordinated, root-cause report' },
  { n: '06', title: 'Learn', body: 'Review the fix; notes feed hunts' },
] as const;

export const systems = [
  {
    name: 'Cipher',
    href: 'https://github.com/fornitechibi/cipher',
    hue: 'ai' as Hue,
    stack: 'Python · LangGraph · Playwright · Docker',
    body: 'Autonomous bug-bounty hunting where nothing is reported until a sandboxed validator has replayed the proof of concept. Deterministic attack-surface scoring with zero LLM tokens, a coordinator that writes per-endpoint hypotheses, a solver swarm, and a self-compounding knowledge wiki.',
  },
  {
    name: 'Dragon Chain',
    href: 'https://github.com/fornitechibi/Dragon-Chain',
    hue: 'chain' as Hue,
    stack: 'Go',
    body: 'A modular blockchain written from scratch to understand the layers I audit: block and state structures with Merkle proofs, a mempool, a stack-based VM, P2P transport and RPC.',
  },
  {
    name: 'Quantum Watermarking',
    href: 'https://github.com/fornitechibi/Quantum-Watermarking',
    hue: 'sec' as Hue,
    stack: 'Python · Qiskit · Flask',
    body: 'Image watermarking that combines LSB embedding with quantum-enhanced Shamir secret sharing and quantum-generated randomness.',
  },
  {
    name: 'Persistent-memory harnesses',
    href: undefined,
    hue: 'ai' as Hue,
    stack: 'TypeScript · Python · private research',
    body: 'Checkpointing, compaction and recovery so an agent keeps working on a task for more than a day with bounded cost and a complete record of what it did.',
  },
];

export const education = {
  school: 'Vellore Institute of Technology (VIT), Vellore',
  degree: 'B.Tech in Computer Science and Engineering, specialization in Information Security',
  period: '2022 – Jul 2026',
  cgpa: '8.18 / 10',
  cgpa4: '3.27 / 4.0',
  note: 'The 4.0 figure is a linear rescale (8.18 × 4 / 10). There is no single official conversion, and credential evaluators such as WES may report a different value.',
};

export const experience = [
  {
    period: '2026 – present',
    title: 'AI agentic engineer',
    org: 'Independent',
    body: 'Building and researching long-running autonomous agents: persistent memory, agent harnesses, context pipelines, and tool interfaces that fail loudly and predictably. These agents now support my own security review.',
  },
  {
    period: 'Cantina',
    title: 'Triager',
    org: 'Cantina',
    body: 'Triaged 5,000+ reports, including complex DLT and smart-contract submissions. Judged validity, severity and duplicates under live contest load.',
  },
  {
    period: '2024 – present',
    title: 'Independent security researcher',
    org: 'Contests, live programs, open source',
    body: 'EVM contracts, execution engines, BFT and consensus, and open-source infrastructure. 100k+ nSLOC reviewed and 100+ validated findings.',
  },
] as const;

export const trajectory = [
  { year: '2024', hue: 'dragon', title: 'Learning the craft', lines: ['Contest audits begin:', 'Code4rena, CodeHawks,', 'Sherlock, Cantina'] },
  { year: '2025', hue: 'sec', title: 'Competitive results', lines: ['Top-10 finishes include', 'BitVault 5th · Reflector 6th', 'Flare 9th · Notional 9th'] },
  { year: '2026', hue: 'ai', title: 'Protocol research', lines: ['MsQuic, gVisor, cloudflared,', 'Obyte, Bor, Tink C++', '2 CVEs · Cipher agent system'] },
  { year: 'Next', hue: 'chain', title: 'Doctoral research', lines: ['Security · blockchain · AI', 'Verifiable, long-horizon', 'autonomous research'], next: true },
] as const;

export const directions = [
  {
    title: 'Finding protocol state-machine bugs systematically',
    body: 'From the QUIC work: which invariants of a protocol RFC can be extracted, encoded and checked against an implementation to surface path-validation, negotiation and lifetime errors automatically?',
  },
  {
    title: 'Trust assumptions in full nodes and execution clients',
    body: 'From the Obyte and Bor work: a model of what a node assumes about caches, rollback, finality and request cost, and tooling to test those assumptions adversarially.',
  },
  {
    title: 'Verifiable, long-horizon agentic research',
    body: 'From Cipher: agents that carry proofs rather than claims, remember across sessions, and stay reliable and cost-bounded past 24 hours.',
  },
] as const;
