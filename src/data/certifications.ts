// Credentials shown on the homepage and on /certifications. Each entry states only what
// the certificate itself or the issuer's own page shows. Source files live in the
// public "Certifications" Google Drive folder; `verify` points at the issuer's check
// where one exists, otherwise at the certificate file.
export type Emblem =
  | 'hackingflix'
  | 'solana'
  | 'microsoft'
  | 'cyfrin'
  | 'google'
  | 'cisco'
  | 'mastercard'
  | 'anz'
  | 'illinois';

export type CertGroup = 'blockchain' | 'defence' | 'simulations' | 'foundations';

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  kind: string;
  issued?: string;
  /** Sort key, YYYY-MM-DD. Undated entries sort after dated ones in their group. */
  date?: string;
  credentialId?: string;
  hue: 'sec' | 'ai' | 'dragon' | 'chain' | 'frost';
  emblem: Emblem;
  group: CertGroup;
  featured?: boolean;
  body: string;
  skills: string[];
  verify: { label: string; href: string };
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const certGroups: Record<CertGroup, { title: string; blurb: string }> = {
  blockchain: {
    title: 'Blockchain and smart-contract security',
    blurb: 'Program development and auditing on Solana and the EVM, down to assembly and formal verification.',
  },
  defence: {
    title: 'Defensive and cloud security',
    blurb: "Hands-on defence: Microsoft's security stack, a virtual defence-hacking internship and Google Cloud security engineering.",
  },
  simulations: {
    title: 'Industry job simulations',
    blurb: 'Practical task-based programmes from ANZ and Mastercard, run on Forage.',
  },
  foundations: {
    title: 'Foundations',
    blurb: 'Where it started: an ethical-hacking camp and the fundamentals of threats and network defence.',
  },
};

export const certGroupOrder: CertGroup[] = ['blockchain', 'defence', 'simulations', 'foundations'];

export const certifications: Certification[] = [
  {
    id: 'cyber-warrior',
    title: 'Certified Cyber Warrior',
    issuer: 'HackingFlix Academy',
    kind: 'Certification',
    issued: 'Jun 2023',
    date: '2023-06-22',
    credentialId: '96480732062115',
    hue: 'sec',
    emblem: 'hackingflix',
    group: 'foundations',
    featured: true,
    body: 'Awarded for completing the requirements of the Cyber Warrior online camp, the starting point of the path from web and network security to vulnerability research.',
    skills: ['Ethical hacking', 'Web security', 'Network security'],
    verify: { label: 'Verify certificate', href: 'https://hackingflix.verified.cv/en/verify/96480732062115' },
  },
  {
    id: 'school-of-solana',
    title: 'School of Solana',
    issuer: 'Ackee Blockchain Security',
    kind: 'Graduate · Season 6',
    hue: 'ai',
    emblem: 'solana',
    group: 'blockchain',
    featured: true,
    body: 'Nine-week programme in Rust and the Solana programming model, run by Ackee Blockchain Security with the Solana Foundation. Graduation requires the weekly assignments and a working Solana program.',
    skills: ['Rust', 'Anchor', 'Solana programs', 'Program security'],
    verify: { label: 'View badge', href: drive('1N3_coUvg-ejYLdxUISzuPaU9xUGY9kUc') },
  },
  {
    id: 'security-immersion',
    title: 'Security Immersion',
    issuer: 'Microsoft',
    kind: 'Completion badge',
    hue: 'dragon',
    emblem: 'microsoft',
    group: 'defence',
    featured: true,
    body: "Completion badge for Microsoft's Security Immersion programme, a hands-on workshop series on Microsoft's security products, verified on Credly.",
    skills: ['Defensive security', 'Cloud security', 'Hands-on labs'],
    verify: { label: 'Verify on Credly', href: 'https://www.credly.com/badges/b3b3847c-eae0-44c3-b778-d7a8acce5638' },
  },
  {
    id: 'cyfrin-security',
    title: 'Smart Contract Security and Auditing',
    issuer: 'Cyfrin Updraft',
    kind: 'Course completion',
    hue: 'frost',
    emblem: 'cyfrin',
    group: 'blockchain',
    body: "Cyfrin Updraft's security and auditing course: manual review of Solidity protocols, common vulnerability classes, fuzzing and static analysis, and writing audit reports.",
    skills: ['Manual review', 'Fuzzing', 'Static analysis', 'Audit reports'],
    verify: { label: 'View certificate', href: drive('1xKGyNcPctMWAx3KOG7z5VJ-zFX44swRZ') },
  },
  {
    id: 'cyfrin-formal-verification',
    title: 'Assembly and Formal Verification',
    issuer: 'Cyfrin Updraft',
    kind: 'Course completion',
    hue: 'chain',
    emblem: 'cyfrin',
    group: 'blockchain',
    body: 'EVM internals below Solidity, written in Huff and Yul, then proving contract properties with symbolic execution and formal verification tools.',
    skills: ['EVM opcodes', 'Huff and Yul', 'Symbolic execution', 'Formal verification'],
    verify: { label: 'View certificate', href: drive('1mX-kuYVgyx3dgFEcE70r7DJScAt47606') },
  },
  {
    id: 'defence-hacking-internship',
    title: 'Cyber Security Defence Hacking Virtual Internship',
    issuer: 'Illinois Institute of Technology · Excelerate',
    kind: 'Internship certificate',
    issued: 'Aug 2023',
    date: '2023-08-05',
    hue: 'sec',
    emblem: 'illinois',
    group: 'defence',
    body: 'Virtual internship from Illinois Tech, powered by Excelerate: built virtualised threat-assessment environments and security-tooled VMs to test attack vectors.',
    skills: ['Threat assessment', 'Virtualised labs', 'Attack vectors'],
    verify: { label: 'View certificate', href: drive('1Xe8AIp_oYp53NMpmxfNoyy5rjRYxVnxx') },
  },
  {
    id: 'google-cloud-security',
    title: 'Preparing for Your Professional Cloud Security Engineer Journey',
    issuer: 'Google Cloud · Coursera',
    kind: 'Course certificate',
    issued: 'Jan 2023',
    date: '2023-01-03',
    credentialId: 'WFMRW7MGW6KC',
    hue: 'dragon',
    emblem: 'google',
    group: 'defence',
    body: 'Course authorised by Google Cloud on the Professional Cloud Security Engineer role: access control, network security, data protection and security operations on Google Cloud.',
    skills: ['Cloud IAM', 'Network security', 'Data protection'],
    verify: { label: 'Verify on Coursera', href: 'https://coursera.org/verify/WFMRW7MGW6KC' },
  },
  {
    id: 'anz-cyber-management',
    title: 'Cyber Security Management Virtual Experience',
    issuer: 'ANZ · Forage',
    kind: 'Certificate of completion',
    issued: 'Jul 2023',
    date: '2023-07-17',
    hue: 'frost',
    emblem: 'anz',
    group: 'simulations',
    body: "ANZ's job simulation on Forage, completed in July 2023 with practical tasks in social-engineering investigation and digital investigation.",
    skills: ['Social engineering', 'Digital investigation'],
    verify: { label: 'View certificate', href: drive('1N3LE1phdzOjrTw3waYn1b6KIJpILOzsW') },
  },
  {
    id: 'mastercard-cybersecurity',
    title: 'Cybersecurity Virtual Experience',
    issuer: 'Mastercard · Forage',
    kind: 'Certificate of completion',
    issued: 'Jul 2023',
    date: '2023-07-07',
    hue: 'chain',
    emblem: 'mastercard',
    group: 'simulations',
    body: "Mastercard's job simulation on Forage with the New York Jobs CEO Council: designing a phishing email simulation and interpreting its results.",
    skills: ['Phishing simulation', 'Security awareness'],
    verify: { label: 'View certificate', href: drive('1aRfa8-9XVbJx0iSe_ThzEc9ugu-uPcd3') },
  },
  {
    id: 'cisco-intro-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    kind: 'Course badge',
    hue: 'ai',
    emblem: 'cisco',
    group: 'foundations',
    body: "Cisco Networking Academy's introductory course on the threat landscape, common attacks and how organisations protect their networks and data, verified on Credly.",
    skills: ['Threat landscape', 'Network defence'],
    verify: { label: 'Verify on Credly', href: 'https://www.credly.com/badges/67a1e7aa-ff26-4fb6-b055-1a2470032b6f' },
  },
];

export const featuredCertifications = certifications.filter((c) => c.featured);

/** Distinct issuing organisations, counting a partner pair like "ANZ · Forage" once by its first name. */
export const certIssuers = new Set(certifications.map((c) => c.issuer.split(' · ')[0])).size;
