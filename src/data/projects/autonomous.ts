import { buildDomainProjects, CompactProjectSeed } from './builder';

const AUTO_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Autonomous PR & Code-Review Swarm', 'Engineering Orgs', 'PR review queues stalling deployments for 48+ hours', 'spins up parallel Security, Performance, and Test-Coverage subagents on every pull request', 'graph', ['Multi-Agent', 'MCP', 'TypeScript']],
  ['Browser-Driven E2E Visual Regression Autopilot', 'Frontend Teams', 'brittle Selenium selectors breaking whenever CSS layouts evolve', 'drives headless browser telemetry agents to inspect responsive viewports and console errors', 'pipeline', ['Playwright', 'React', 'Node.js']],
  ['Full-Stack MVP Generator with Live Verification', 'Startup Founders', 'weeks of boilerplate setup before validating core product hypotheses', 'scaffolds frontend, API, database schema, and automated build verification in one pipeline', 'dashboard', ['Vite', 'TypeScript', 'Three.js']],
  ['MCP-Connected Inbox & CRM Follow-Up Concierge', 'Consulting Practices', 'missed client proposals buried in high-volume message threads', 'indexes thread context, drafts structured proposals, and logs action checklists safely', 'terminal', ['MCP', 'CLI', 'TypeScript']],
  ['Automated Manuscript Journal Classifier & Formatter', 'Academic Authors', 'uncertainty over Scopus/SCIE journal fit and manuscript structure compliance', 'parses research abstracts, benchmarks metrics, and maps papers to target journal scopes', 'analytics', ['PDF OCR', 'NLP', 'TypeScript']],
  ['Edge Workers Zero-Cold-Start App Bootstrapper', 'Edge Developers', 'complex KV/D1 bindings, migrations, and verification wiring errors', 'provisions edge database bindings, runs local explorer checks, and validates endpoints', 'terminal', ['Workers', 'D1', 'TypeScript']],
  ['Scheduled Morning Executive Telemetry Digest', 'Agency Operators', 'checking six dashboards every morning for revenue, repo, and uptime anomalies', 'runs recurring scheduled automations aggregating build health, server status, and KPIs', 'dashboard'],
  ['Multi-Agent Legacy Codebase Migration Pipeline', 'Enterprise Modernization', 'undocumented monoliths blocking cloud migration', 'fans out parallel worker agents per module to map contracts and emit typed TypeScript ports', 'graph', ['Python', 'AST', 'Workflow']],
  ['Autonomous UI Accessibility & Design-Token Auditor', 'Design Systems', 'inconsistent color contrast and off-palette tokens sneaking into production', 'inspects rendered DOM trees automatically and emits compliant design-token patches', 'pipeline'],
  ['Rapid Backend Auth & RLS Policy Provisioner', 'SaaS Builders', 'repetitive auth, row-level security, storage bucket, and webhook plumbing', 'provisions SQL migrations, RLS policies, and typed client SDK hooks end-to-end', 'dashboard', ['PostgreSQL', 'RLS', 'React']],
];

const AUTO_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = AUTO_CORE[i % AUTO_CORE.length];
  const cycle = Math.floor(i / AUTO_CORE.length);
  const modes = ['', 'Swarm Edition', 'MCP-Wired', 'Browser-Verified', 'Cron-Scheduled', 'Workflow-Orchestrated', 'Edge-Deployed', 'Zero-Touch', 'Parallel-Subagent', 'Production-Gated'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${modes[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with deterministic automated verification gates`,
    layout: base[4],
    metricA: ['Build Speed', `${5 + (i % 8)}x`],
    metricB: ['Gate Pass', '100%'],
    modules: ['Planner Node', 'Subagent Pool', 'Live Verify', 'Deploy Gate'],
    techStack: base[5],
  };
});

export const AUTONOMOUS_PROJECTS = buildDomainProjects('autonomous', 'auto', AUTO_SEEDS);
