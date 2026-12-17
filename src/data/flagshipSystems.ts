import { FlagshipSystem } from '../types/project';

export const FLAGSHIP_SYSTEMS: FlagshipSystem[] = [
  {
    id: 'sys-ip-ledger',
    name: 'Decentralized IP Protection Platform',
    category: 'Blockchain & MERN Stack',
    span: 'wide',
    summary:
      'End-to-end digital intellectual property registry combining tamper-proof asset fingerprinting, decentralized file pinning, and automated license verification.',
    howItWorks: [
      'Generates a unique cryptographic SHA-3 fingerprint when a creator uploads digital media or documents.',
      'Stores heavy asset payloads off-chain via decentralized storage while anchoring ownership hashes on-chain.',
      'Automates licensing transfers and royalty distribution rules through deterministic verification workflows.',
    ],
  },
  {
    id: 'sys-verity-ai',
    name: 'VERITY AI & VERITAS',
    category: 'Verification Intelligence',
    summary:
      'Claim and fact-verification engine built to cross-examine assertions against structured evidence pipelines before surfacing confidence scores.',
    howItWorks: [
      'Decomposes incoming claims into atomic verifiable predicates and entity relationships.',
      'Retrieves corroborating or contradicting evidence chunks using hybrid semantic ranking.',
      'Outputs calibrated truth-alignment scores with transparent source attribution.',
    ],
  },
  {
    id: 'sys-neuroscope',
    name: 'NeuroScope',
    category: 'Deep Learning Diagnostics',
    summary:
      'Neural network inspection workbench designed to profile layer activations, feature drift, and classification boundaries during model training.',
    howItWorks: [
      'Hooks directly into PyTorch/Python training loops to capture intermediate tensor distributions.',
      'Computes gradient sensitivity and saliency overlays to isolate misclassified edge samples.',
      'Flags class imbalance and overfitting plateaus before full production deployment.',
    ],
  },
  {
    id: 'sys-deepcodex',
    name: 'DeepCodeX',
    category: 'Code Intelligence',
    summary:
      'Automated static + semantic code analysis system that maps repository dependencies, architectural bottlenecks, and refactor opportunities.',
    howItWorks: [
      'Parses multi-language source trees into abstract syntax graphs and call hierarchies.',
      'Detects cyclic dependencies, dead code paths, and high-complexity functions automatically.',
      'Produces structured remediation summaries per module without altering runtime behavior.',
    ],
  },
  {
    id: 'sys-notes-rag',
    name: 'MyNotes RAG Engine',
    category: 'Retrieval-Augmented Generation',
    summary:
      'Private semantic knowledge retrieval system transforming unstructured notes and PDFs into citation-backed conversational answers.',
    howItWorks: [
      'Chunks Markdown and PDF documents using boundary-aware recursive splitting.',
      'Indexes dense vector embeddings locally for rapid similarity lookup with zero external leakage.',
      'Synthesizes grounded responses strictly anchored to retrieved paragraph references.',
    ],
  },
  {
    id: 'sys-traffic-cv',
    name: 'Nighttime Traffic Violation AI',
    category: 'Low-Light Computer Vision',
    span: 'wide',
    summary:
      'Low-light surveillance vision pipeline engineered to detect helmetless riding, signal jumping, and license plates under glare and darkness.',
    howItWorks: [
      'Applies adaptive low-light frame enhancement and headlight glare suppression prior to inference.',
      'Runs real-time multi-object detection and multi-frame tracking across road intersection zones.',
      'Captures violation timestamps and crops vehicle plate regions for automated enforcement review.',
    ],
  },
  {
    id: 'sys-talentiq',
    name: 'TalentIQ & Interview Copilot',
    category: 'AI Assessment Systems',
    summary:
      'Structured technical evaluation and interview intelligence platform combining skill rubrics with real-time response scoring.',
    howItWorks: [
      'Maps role competency matrices into calibrated adaptive technical prompts.',
      'Evaluates candidate reasoning depth, edge-case coverage, and clarity in real time.',
      'Generates unbiased scorecard breakdowns for engineering hiring teams.',
    ],
  },
  {
    id: 'sys-terraflect',
    name: 'TerraFlect & Vektor',
    category: 'ML / DL Research Frameworks',
    summary:
      'Modular experimentation suite for geospatial modeling, vector similarity benchmarking, and reproducible deep learning evaluation.',
    howItWorks: [
      'Standardizes dataset preprocessing, augmentation pipelines, and seed-locked splits.',
      'Benchmarks embedding recall and model convergence across multiple hyperparameter sweeps.',
      'Exports clean evaluation tables ready for technical reporting and production handoff.',
    ],
  },
  {
    id: 'sys-omniverify',
    name: 'OmniVerify & VLSI Studio',
    category: 'Automation & Hardware Tooling',
    summary:
      'Cross-domain verification tooling spanning automated software validation workflows and structured TypeScript VLSI design environments.',
    howItWorks: [
      'Validates multi-stage pipeline assertions against deterministic rule schemas.',
      'Provides interactive visual inspection of logic states, timing paths, and test coverage.',
      'Eliminates manual verification bottlenecks across complex technical specifications.',
    ],
  },
];
