import { buildDomainProjects, CompactProjectSeed } from './builder';

const BLOCKCHAIN_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Creator IP Registry & AI Infringement Ledger', 'Digital Media & Research', 'centralized copyright delays and uncompensated unauthorized asset reuse', 'commits SHA-3 Merkle fingerprints on-chain with IPFS storage and automated smart-contract royalties', 'graph', ['Solidity', 'IPFS', 'Ethers.js', 'AI Monitor']],
  ['Tokenized Carbon Credit Retirement Registry', 'Climate Finance', 'double-counted voluntary offsets eroding institutional ESG trust', 'mints serial-verified MRV satellite batches with atomic on-chain retirement proofs', 'dashboard', ['Solidity', 'Polygon', 'React']],
  ['Zero-Knowledge KYC Credential Vault', 'DeFi & Fintech', 'repeated passport uploads creating honeypot breach liabilities', 'issues Groth16 ZK-attestations proving jurisdiction & age without exposing raw PII', 'terminal', ['Circom', 'SnarkJS', 'Solidity']],
  ['Automated Milestone Escrow for Freelancers', 'Global Software Agencies', 'cross-border invoice disputes and 5% wire settlement deductions', 'locks stablecoin tranches into multisig deliverable contracts with verifiable PR oracle release', 'pipeline', ['Solidity', 'USDC', 'Next.js']],
  ['Pharma Cold-Chain Provenance Ledger', 'Biologics Distribution', 'counterfeit vaccine vials entering secondary emerging-market wholesalers', 'anchors NFC-signed IoT temperature checkpoints into immutable ERC-1155 batch twins', 'analytics'],
  ['Cross-Chain Liquidity Intent Settlement Hub', 'Web3 Protocols', 'fragmented bridge UX and MEV sandwich extraction on multi-hop swaps', 'routes solver-auctioned cross-rollup intents with deterministic slippage bounds', 'graph'],
  ['Decentralized Academic Credential Verifier', 'Universities & Employers', 'slow registrar transcript verification and forged degree PDFs', 'issues W3C Verifiable Credentials anchored via Soulbound Merkle roots', 'dashboard', ['Solidity', 'DID', 'TypeScript']],
  ['On-Chain Parametric Crop Drought Insurance', 'AgriTech Cooperatives', '6-month loss-adjuster payouts bankrupting smallholder farmers', 'triggers instant Chainlink weather-oracle smart-contract disbursements when rainfall drops', 'analytics'],
  ['DAO Treasury Streaming & Vesting Controller', 'Protocol Foundations', 'opaque multisig grants and cliff-dump governance shocks', 'streams Sablier-style milestone allocations with token-gated spend caps', 'dashboard'],
  ['Immutable Forensic Evidence Chain-of-Custody', 'Law Enforcement Tech', 'contested digital bodycam & disk-image integrity during court discovery', 'notarizes SHA-256 evidence hashes with cryptographic custodian handoff signatures', 'terminal', ['Hyperledger', 'IPFS', 'Go']],
];

const BLOCKCHAIN_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = BLOCKCHAIN_CORE[i % BLOCKCHAIN_CORE.length];
  const cycle = Math.floor(i / BLOCKCHAIN_CORE.length);
  const nets = ['', 'L2 Rollup', 'ZK-Validium', 'IPFS-Anchored', 'Account Abstraction', 'Cross-Chain CCIP', 'Gas-Optimized', 'Multisig Guarded', 'Merkle-Batched', 'Audit-Ready'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${nets[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} (deterministic contract suite v${cycle + 1}.0)`,
    layout: base[4],
    metricA: ['Throughput', `${48 + (i % 12) * 8} TPS`],
    metricB: ['Settlement', `${2.8 + (i % 5) * 0.5} sec`],
    modules: ['Smart Contract', 'IPFS Pinning', 'Merkle Verifier', 'Royalty Split'],
    techStack: base[5],
  };
});

export const BLOCKCHAIN_PROJECTS = buildDomainProjects('blockchain', 'chain', BLOCKCHAIN_SEEDS);
