import { buildDomainProjects, CompactProjectSeed } from './builder';

const SEC_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['eBPF Kernel Syscall Anomaly & Escape Guard', 'Kubernetes Clusters', 'container breakout exploits bypassing user-space EDR agents', 'monitors tracepoints in kernel space via eBPF ring buffers to kill anomalous execve chains', 'terminal', ['eBPF', 'Go', 'Cilium', 'Prometheus']],
  ['Zero-Trust Service Mesh mTLS Policy Auditor', 'FinTech Microservices', 'over-permissive east-west pod networking exposing internal payment APIs', 'maps live Envoy mTLS traffic and auto-generates least-privilege NetworkPolicies', 'graph', ['Istio', 'OPA', 'TypeScript']],
  ['Smart Contract Reentrancy & Flashloan Fuzzer', 'DeFi Protocols', 'multi-block oracle manipulation attacks slipping past unit tests', 'executes stateful Foundry invariant fuzzing across mainnet-forked liquidity pools', 'terminal', ['Foundry', 'Rust', 'Solidity']],
  ['Real-Time Credential Stuffing & ATO Shield', 'Consumer Banking', 'distributed residential-proxy bots testing leaked breach combos', 'correlates JA4 TLS fingerprints, behavioral mouse cadence, and breach bloom filters', 'dashboard', ['Rust', 'Redis', 'React']],
  ['Cloud IAM Privilege Escalation Path Finder', 'AWS / GCP Enterprises', 'hidden cross-account AssumeRole chains granting silent admin access', 'constructs directed IAM permission graphs and computes minimum cut remediations', 'graph'],
  ['Automated Phishing Domain & Lookalike Takedown', 'Enterprise Brands', 'typo-squatted SSL domains harvesting employee SSO tokens', 'monitors Certificate Transparency logs with visual logo perceptual hashing in real time', 'analytics', ['Python', 'CertStream', 'React']],
  ['API Schema Fuzzing & BOLA/IDOR Scanner', 'SaaS Engineering', 'broken object-level authorization bugs leaking tenant records', 'replays authenticated OpenAPI specs with cross-tenant JWT mutations in CI gates', 'pipeline'],
  ['Ransomware Canary File & Volume Snapshot Lock', 'Enterprise Storage', 'rapid multi-threaded encryption wiping SMB shares overnight', 'places high-entropy canary tokens that trigger immutable ZFS snapshots within 200 ms', 'terminal'],
  ['SBOM Supply-Chain Dependency Tamper Gate', 'Software Vendors', 'compromised transitive npm/PyPI packages executing post-install scripts', 'verifies SLSA provenance attestations and blocks anomalous egress during builds', 'pipeline', ['Sigstore', 'Go', 'GitHub Actions']],
  ['SOC Threat-Hunting Sigma & KQL Copilot', 'Security Operations', 'junior analysts struggling to translate threat reports into SIEM queries', 'compiles STIX/TAXII indicators into tuned Sigma/KQL detections with false-positive checks', 'dashboard'],
];

const SEC_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = SEC_CORE[i % SEC_CORE.length];
  const cycle = Math.floor(i / SEC_CORE.length);
  const modes = ['', 'Zero-Trust', 'Kernel-Hook', 'CI-Gated', 'SIEM-Synced', 'Red-Team Verified', 'Air-Gapped', 'SOC-Automated', 'Post-Quantum', 'MITRE-Mapped'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${modes[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} mapped to MITRE ATT&CK controls (profile v${cycle + 1})`,
    layout: base[4],
    metricA: ['Threat Block', `${(98.4 + (i % 4) * 0.4).toFixed(1)}%`],
    metricB: ['Isolate Time', `${18 + (i % 9) * 6} ms`],
    modules: ['Telemetry Tap', 'Policy Engine', 'Kill Switch', 'Forensic Log'],
    techStack: base[5],
  };
});

export const CYBER_SECURITY_PROJECTS = buildDomainProjects('cyber-security', 'sec', SEC_SEEDS);
