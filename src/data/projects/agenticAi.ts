import { buildDomainProjects, CompactProjectSeed } from './builder';

const AGENTIC_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Autonomous SOC Tier-1 Alert Triage Mesh', 'Managed Security Providers', 'analysts drowning in 12,000 daily SIEM false-positive alerts', 'orchestrates enrichment, threat-intel lookup, and host isolation approval agents', 'graph', ['LangGraph', 'FastAPI', 'Kafka']],
  ['Multi-Agent RFP & Technical Bid Compiler', 'Enterprise IT Vendors', 'solution architects spending 3 weeks assembling compliance matrices', 'coordinates pricing, security-questionnaire, and case-study agents with citation checks', 'pipeline', ['TypeScript', 'PostgreSQL', 'React']],
  ['Self-Healing CI/CD Flaky Test & PR Agent', 'DevOps Organizations', 'broken integration specs blocking Friday release trains', 'reproduces CI failures in ephemeral containers, bisects commits, and opens verified fix PRs', 'terminal', ['Docker', 'GitHub API', 'Node.js']],
  ['Autonomous Supply-Chain Disruption Negotiator', 'Electronics OEMs', 'sudden port closures leaving procurement teams scrambling for alternate suppliers', 'monitors freight feeds, qualifies secondary vendors, and drafts RFQ splits for approval', 'dashboard'],
  ['MCP-Connected Financial Close Reconciliation', 'Corporate Controllers', '5-day month-end close delays matching Stripe, bank feeds, and NetSuite ledgers', 'runs deterministic ledger-matching tools with human sign-off on exception buckets', 'analytics', ['MCP', 'Python', 'DuckDB']],
  ['Clinical Prior-Authorization Appeal Agent', 'Healthcare Billing', '42% initial insurance denials costing clinics uncollected revenue', 'extracts payer medical-necessity criteria and compiles chart-backed appeal packets', 'pipeline'],
  ['Autonomous Cloud FinOps Rightsizing Swarm', 'Multi-Cloud Infra', 'idle Kubernetes node groups and unattached EBS volumes burning 30% cloud spend', 'audits utilization windows, simulates spot fallbacks, and generates Terraform PRs', 'terminal', ['Terraform', 'Prometheus', 'Go']],
  ['Deep-Research Competitive Intelligence Swarm', 'Product Strategy Teams', 'fragmented changelog, patent, and pricing monitoring across 40+ rivals', 'dispatches scheduled browser/API scouts into structured delta briefings every Monday', 'graph'],
  ['Autonomous E-Commerce Merchandising Operator', 'Marketplace Brands', 'manual ad-bid, stockout-pause, and listing SEO updates lagging competitors', 'executes bounded ROAS adjustments and inventory-aware campaign throttling', 'dashboard'],
  ['Multi-Agent Smart Contract Audit & Patch Loop', 'Web3 Security Firms', 'manual Slither/Foundry triage slowing protocol launch timelines', 'pairs static-analysis agents with invariant fuzzing agents to prove and patch exploits', 'terminal', ['Foundry', 'Solidity', 'Python']],
];

const AGENTIC_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = AGENTIC_CORE[i % AGENTIC_CORE.length];
  const cycle = Math.floor(i / AGENTIC_CORE.length);
  const patterns = ['', 'Supervisor-Worker', 'Human-in-Loop', 'MCP-Native', 'Graph-State', 'Parallel Fan-Out', 'Critic-Refiner', 'Budget-Capped', 'Event-Driven', 'Deterministic Replay'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} (${patterns[cycle]})`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with bounded tool-call budgets and state checkpointing`,
    layout: base[4],
    metricA: ['Task Success', `${(92.4 + (i % 6) * 1.1).toFixed(1)}%`],
    metricB: ['Cycle Speedup', `${4.2 + (i % 7) * 1.3}x`],
    modules: ['Planner Node', 'MCP Tool Bus', 'State Guard', 'Human Gate'],
    techStack: base[5],
  };
});

export const AGENTIC_AI_PROJECTS = buildDomainProjects('agentic-ai', 'agent', AGENTIC_SEEDS);
