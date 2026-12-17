import { ResearchPaper } from '../types/project';

export const DEMO_REFERENCE_PAPER: ResearchPaper = {
  id: 'demo-reference-2026',
  badge: 'Reference Publication',
  title: 'Decentralized Asset Verification & AI-Assisted Content Monitoring Architecture',
  authorsLabel: 'MODEX Research Division · Sample Manuscript',
  keywords: [
    'Distributed Ledger',
    'Smart Contracts',
    'IPFS Storage',
    'AI Similarity Detection',
    'Digital Rights Management',
    'Cryptographic Hashing',
  ],
  abstract:
    'This reference demonstration paper illustrates how an interdisciplinary engineering manuscript—combining immutable cryptographic ledger registration, automated smart-contract licensing, decentralized IPFS storage, and Transformer-based similarity monitoring—is evaluated and mapped into recognized academic journal series such as IEEE, Scopus, SCIE (Web of Science), Elsevier, Springer, and UGC-CARE.',
  architectureNodes: [
    {
      step: '01',
      label: 'Asset Ingestion Layer',
      detail: 'Normalizes uploaded digital documents, imagery, or code packages into canonical payloads.',
    },
    {
      step: '02',
      label: 'Off-Chain IPFS Vault',
      detail: 'Pins large binary media off-chain with content-addressed CIDs for fast retrieval.',
    },
    {
      step: '03',
      label: 'Cryptographic Ledger',
      detail: 'Records immutable SHA-3 fingerprints and Merkle tree proofs for verifiable ownership.',
    },
    {
      step: '04',
      label: 'Smart Contract Rules',
      detail: 'Executes automated licensing approvals and deterministic revenue splitting.',
    },
    {
      step: '05',
      label: 'AI Similarity Engine',
      detail: 'Scans vector embeddings with cosine similarity to detect unauthorized duplication.',
    },
  ],
  metrics: [
    {
      label: 'Ledger Throughput',
      value: '50+ TPS',
      note: 'Reference benchmark for concurrent registration transactions',
    },
    {
      label: 'Contract Execution',
      value: '3–5 sec',
      note: 'Automated rule evaluation and settlement latency',
    },
    {
      label: 'AI Match Accuracy',
      value: '90%',
      note: 'Reference detection precision on similarity test benchmarks',
    },
    {
      label: 'Retrieval Latency',
      value: '1–2 sec',
      note: 'Average decentralized storage fetch duration',
    },
    {
      label: 'Overhead Reduction',
      value: '35–40%',
      note: 'Estimated operational savings vs manual intermediary workflows',
    },
    {
      label: 'Reliability Score',
      value: '92%+',
      note: 'Composite system verification consistency in demo trials',
    },
  ],
  formulas: [
    {
      name: 'Content Fingerprint',
      expression: 'H(x) = y  (Fixed-length SHA-3 digest)',
    },
    {
      name: 'Vector Cosine Similarity',
      expression: 'Sim(A, B) = (Σ Aᵢ·Bᵢ) / (√Σ Aᵢ² · √Σ Bᵢ²)',
    },
    {
      name: 'Automated Split',
      expression: 'Payout = (Usage × Rate) / Stakeholders',
    },
    {
      name: 'Merkle Verification',
      expression: 'H_root = H(H(L₁) + H(L₂))',
    },
  ],
  journalClassification: {
    primaryCategory:
      'Blockchain & Distributed Ledger Systems · Information Security & Digital Rights Management',
    secondaryCategories: [
      'Applied Artificial Intelligence & Pattern Forensics',
      'Distributed Computing & Cloud Software Engineering',
    ],
    indexingDatabases: [
      'Scopus (Elsevier)',
      'SCIE / Web of Science',
      'IEEE Xplore',
      'UGC-CARE Group II',
    ],
    recommendedJournals: [
      {
        name: 'IET Blockchain',
        publisher: 'Wiley / IET',
        series: 'SCIE · Scopus',
        fitScore: '97% Fit',
        scope: 'Strong match for decentralized registries, smart contracts, and digital asset protection.',
      },
      {
        name: 'IEEE Access',
        publisher: 'IEEE',
        series: 'IEEE · SCIE · Scopus',
        fitScore: '94% Fit',
        scope: 'Multidisciplinary engineering journal ideal for hybrid Blockchain + AI architectures.',
      },
      {
        name: 'Blockchain: Research and Applications',
        publisher: 'Elsevier',
        series: 'Elsevier · Scopus · SCIE',
        fitScore: '93% Fit',
        scope: 'Focuses on cryptographic ledgers, throughput benchmarks, and decentralized storage.',
      },
      {
        name: 'Peer-to-Peer Networking and Applications',
        publisher: 'Springer',
        series: 'Springer · SCIE · Scopus',
        fitScore: '91% Fit',
        scope: 'Fits IPFS distributed content delivery paired with verification protocols.',
      },
      {
        name: 'Journal of Information Security and Applications',
        publisher: 'Elsevier',
        series: 'Elsevier · SCIE · Scopus',
        fitScore: '90% Fit',
        scope: 'Suitable for security-first AI monitoring and tamper-proof ownership frameworks.',
      },
    ],
  },
};

export interface ClassifierRule {
  category: string;
  keywords: string[];
  indexing: string[];
  journals: string[];
}

export const JOURNAL_CLASSIFIER_RULES: ClassifierRule[] = [
  {
    category: 'Blockchain, Web3 & Digital Rights Management',
    keywords: ['blockchain', 'smart contract', 'ipfs', 'solidity', 'ledger', 'royalty', 'ip', 'copyright', 'web3', 'merkle', 'zero knowledge', 'zk'],
    indexing: ['SCIE', 'Scopus', 'IEEE Xplore', 'UGC-CARE'],
    journals: ['IET Blockchain (Wiley)', 'Blockchain: Research and Applications (Elsevier)', 'Peer-to-Peer Networking and Applications (Springer)'],
  },
  {
    category: 'Artificial Intelligence, LLMs & Agentic Systems',
    keywords: ['llm', 'rag', 'agent', 'agentic', 'transformer', 'generative', 'gpt', 'nlp', 'prompt', 'retrieval', 'multimodal'],
    indexing: ['SCIE', 'Scopus', 'IEEE Xplore', 'ACL Anthology'],
    journals: ['IEEE Transactions on AI', 'Knowledge-Based Systems (Elsevier)', 'Expert Systems with Applications (Elsevier)'],
  },
  {
    category: 'Machine Learning & Deep Learning Forensics',
    keywords: ['deep learning', 'cnn', 'neural', 'classification', 'detection', 'cosine similarity', 'computer vision', 'accuracy', 'f1-score', 'federated'],
    indexing: ['SCIE', 'Scopus', 'SpringerLink'],
    journals: ['Applied Soft Computing (Elsevier)', 'Neural Computing and Applications (Springer)', 'Pattern Recognition Letters (Elsevier)'],
  },
  {
    category: 'Cyber Security & Privacy Engineering',
    keywords: ['security', 'intrusion', 'malware', 'cryptography', 'zero trust', 'siem', 'vulnerability', 'threat', 'privacy', 'encryption'],
    indexing: ['SCIE', 'Scopus', 'IEEE Xplore', 'ACM DL'],
    journals: ['IEEE Transactions on Information Forensics & Security', 'Computers & Security (Elsevier)', 'Journal of Information Security and Applications (Elsevier)'],
  },
  {
    category: 'Distributed Cloud & Full-Stack Software Engineering',
    keywords: ['mern', 'microservice', 'cloud', 'latency', 'throughput', 'tps', 'scalable', 'api', 'distributed', 'real-time'],
    indexing: ['Scopus', 'SCIE', 'IEEE Xplore'],
    journals: ['Journal of Systems and Software (Elsevier)', 'IEEE Transactions on Cloud Computing', 'Future Generation Computer Systems (Elsevier)'],
  },
];
