// Content for the PhD-style homepage. Keep this in step with the GitHub profile README.

export type Hue = 'sec' | 'chain' | 'ai' | 'dragon';

export const thesis = {
  title: 'Cross-Layer Cancellation Correctness in Asynchronous Rust Systems',
  note: 'Stages two to four are a directional roadmap, conditional on an initial feasibility study and to be refined with an advisor.',
} as const;

export const abstract = [
  'I work on the correctness and security of concurrent and asynchronous systems, especially work that outlives the task that started it. In asynchronous Rust, cancelling a task usually drops its future, yet the operation it started may keep running in a blocking thread pool, the kernel or a native library, holding buffers and still able to write data.',
  'My path here is empirical. Two years of independent vulnerability research in systems code (protocol stacks, sandbox boundaries, cryptographic libraries and blockchain nodes) produced two CVEs credited to me by Microsoft, one of them a use-after-free, and twelve public technical reports. As a bug bounty triager at Cantina Security I judged more than 5,000 submissions, including Go data races in the node software of dYdX, Injective, Monad and Plasma.',
  'My proposed doctoral research asks how to model task, operation and side-effect lifecycles, find the orderings in which they break, and enforce them in existing systems. I also build long-running autonomous agents and use them as instruments in my own research.',
] as const;

export const areas: {
  id: 'understand' | 'discover' | 'prevent' | 'evaluate';
  hue: Hue;
  title: string;
  topics: string[];
  question: string;
  evidence: string;
}[] = [
  {
    id: 'understand',
    hue: 'ai',
    title: 'Understand',
    topics: ['Operations that outlive their task', 'Blocking pools, io_uring, native callbacks', 'Benchmark and taxonomy'],
    question:
      'How often do operations outlive the task that started them in real Rust systems, and which of the resulting failures do existing tools miss?',
    evidence: 'Root-cause judgement of 5,000+ triaged reports; two Microsoft CVEs, one of them a use-after-free.',
  },
  {
    id: 'discover',
    hue: 'sec',
    title: 'Discover',
    topics: ['Controlled scheduling', 'Deterministic replay', 'Cancellation-aware testing'],
    question:
      'Can a test harness control the order of cancellation, backend completion and effect commit, and replay the failures it finds?',
    evidence: 'Go goroutine races triaged in production node software; a cross-client map race written up in gVisor nvproxy.',
  },
  {
    id: 'prevent',
    hue: 'chain',
    title: 'Prevent',
    topics: ['Operation-lifecycle contracts', 'Confirmed termination', 'Resource retention and effect reconciliation'],
    question:
      'Which contracts let a system state whether an operation can be cancelled, what confirms it has ended, and which resources it needs until then?',
    evidence: 'Fix review for every finding, and vendor patches that followed coordinated disclosure.',
  },
  {
    id: 'evaluate',
    hue: 'dragon',
    title: 'Evaluate',
    topics: ['Real projects and maintainers', 'Coverage and false positives', 'Runtime overhead'],
    question:
      'Do these checks find real failures in real projects, at a cost their maintainers will accept?',
    evidence: 'Public reports on code from Microsoft, Google, Cloudflare, Polygon and Obyte.',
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
    period: 'Dec 2025 – Aug 2026',
    title: 'Bug bounty triager',
    org: 'Cantina Security',
    body: 'Triaged 5,000+ reports, including complex DLT and smart-contract submissions. Judged validity, severity and duplicates by root cause under live contest load.',
  },
  {
    period: '2024 – present',
    title: 'Independent security researcher',
    org: 'Coordinated disclosure, contests, open source',
    body: 'Systems code, protocol stacks, execution engines, consensus and EVM contracts. Two Microsoft CVEs, 1M+ nSLOC reviewed and 100+ validated findings.',
  },
  {
    period: 'Jul – Aug 2023',
    title: 'Defence hacker intern (virtual)',
    org: 'Excelerate with Illinois Institute of Technology',
    body: 'Cyber defence analyst for client Cisco: built virtualised threat-assessment environments and security-tooled VMs to test attack vectors.',
  },
] as const;

export const trajectory = [
  { year: '2024', hue: 'dragon', title: 'Learning the craft', lines: ['Contest audits begin:', 'Code4rena, CodeHawks,', 'Sherlock, Cantina'] },
  { year: '2025', hue: 'sec', title: 'Competitive results', lines: ['Top-10 finishes include', 'BitVault 5th · Reflector 6th', 'Flare 9th · Notional 9th'] },
  { year: '2026', hue: 'ai', title: 'Protocol research', lines: ['MsQuic, gVisor, cloudflared,', 'Obyte, Bor, Tink C++', '2 CVEs · Cipher agent system'] },
  { year: 'Next', hue: 'chain', title: 'Doctoral research', lines: ['Cancellation correctness', 'in asynchronous Rust:', 'understand, discover, prevent, evaluate'], next: true },
] as const;

export const directions = [
  {
    title: 'Understand: operations that outlive their task',
    body: 'A reproducible benchmark and taxonomy of operations that keep running after their task is cancelled, across blocking pools, io_uring, completion-based I/O and native callbacks, compared with existing tools.',
  },
  {
    title: 'Discover: testing the orderings that break',
    body: 'Controlled orderings of task cancellation, backend completion and effect commit, with deterministic replay of every failure found.',
  },
  {
    title: 'Prevent: operation-lifecycle contracts',
    body: 'Contracts for cancellability, confirmed termination, resource retention and effect reconciliation, which report \u201cunknown\u201d when a backend gives no such guarantee.',
  },
  {
    title: 'Evaluate: in the wild',
    body: 'Integration with real projects and their maintainers, measuring coverage, false positives and overhead.',
  },
] as const;
