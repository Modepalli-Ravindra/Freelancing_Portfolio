import { buildDomainProjects, CompactProjectSeed } from './builder';

const GENAI_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Photorealistic 3D Product Turntable Studio', 'D2C Furniture & Footwear', 'expensive physical studio shoots for 4,000+ SKU colorways', 'synthesizes consistent studio-lit 360° product renders from two smartphone angles', 'pipeline', ['Three.js', 'ControlNet', 'FastAPI']],
  ['Domain-Tuned SQL & Schema Migration Copilot', 'Data Platform Teams', 'broken legacy stored procedures stalling warehouse modernization', 'translates Oracle/Teradata dialects to Snowflake/Postgres with automated unit test parity', 'terminal', ['Qwen2.5-Coder', 'vLLM', 'dbt']],
  ['Synthetic Medical Rare-Disease Cohort Generator', 'Biotech ML Teams', 'extreme class imbalance preventing diagnostic classifier convergence', 'generates privacy-preserving tabular + imaging cohorts verified via differential privacy', 'analytics'],
  ['Architectural Interior Material Configurator', 'Real Estate Developers', 'static pre-sale brochures failing to convey custom stone and lighting finishes', 'renders live style-locked architectural walkthrough variations from CAD elevation masks', 'dashboard', ['Flux', 'ComfyUI', 'React']],
  ['Brand-Locked Enterprise Marketing Copy Engine', 'Global Growth Teams', 'off-brand tone and unapproved compliance claims in regional campaigns', 'enforces style-guide grammar constraints and legal blocklists during decoding', 'pipeline'],
  ['Interactive Voice-Driven Technical Tutor', 'EdTech Platforms', 'passive pre-recorded video courses yielding low coding completion rates', 'conducts Socratic voice sessions paired with live executable sandbox whiteboards', 'dashboard', ['WebRTC', 'Python', 'React']],
  ['Automated Unit Test & Fuzz Case Synthesizer', 'FinTech Backend Teams', 'untested edge branches slipping past rushed sprint code freezes', 'generates property-based test suites targeting uncovered AST branches automatically', 'terminal', ['TypeScript', 'AST', 'Vitest']],
  ['Synthetic Financial Stress Scenario Simulator', 'Risk Committees', 'historical crisis datasets lacking novel liquidity contagion combinations', 'samples fat-tailed macro shock paths conditioned on current portfolio exposures', 'analytics'],
  ['Localized E-Learning Video Avatar Pipeline', 'Corporate L&D', 'multi-week studio re-shoots whenever compliance policies update', 'regenerates lip-synced regional training modules directly from updated Markdown scripts', 'pipeline'],
  ['Procedural Game Environment Asset Generator', 'Indie & AA Studios', 'repetitive modular rock, foliage, and prop texturing bottlenecks', 'outputs PBR-ready albedo, normal, and roughness maps locked to art-direction palettes', 'graph', ['PyTorch', 'Three.js', 'GLSL']],
];

const GENAI_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = GENAI_CORE[i % GENAI_CORE.length];
  const cycle = Math.floor(i / GENAI_CORE.length);
  const modes = ['', 'LoRA Fine-Tuned', 'Speculative Decode', 'JSON-Schema Locked', 'Guardrail-Verified', 'Multi-Modal', 'Batch-Distilled', 'Low-VRAM', 'Deterministic Seed', 'Studio Pipeline'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${modes[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with automated quality gating (v${cycle + 1}.2)`,
    layout: base[4],
    metricA: ['Output Pass', `${(94.5 + (i % 5) * 0.9).toFixed(1)}%`],
    metricB: ['Gen Throughput', `${2.4 + (i % 8) * 0.6}x`],
    modules: ['Prompt Compiler', 'LoRA Adapter', 'Policy Guard', 'Output Validator'],
    techStack: base[5],
  };
});

export const GEN_AI_PROJECTS = buildDomainProjects('gen-ai', 'genai', GENAI_SEEDS);
