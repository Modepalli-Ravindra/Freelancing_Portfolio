import { buildDomainProjects, CompactProjectSeed } from './builder';

const RAG_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['GraphRAG Regulatory Compliance Engine', 'Financial Institutions', 'flat chunk retrieval missing cross-referenced Basel III and SEC clauses', 'combines Neo4j entity knowledge graphs with dense Qdrant hybrid reranking', 'graph', ['Neo4j', 'Qdrant', 'LangGraph', 'FastAPI']],
  ['Air-Gapped Clinical Guidelines Copilot', 'Hospital Networks', 'hallucinated dosage answers from generic cloud chatbots violating HIPAA', 'serves quantized local Llama models grounded strictly in hospital formulary PDFs', 'dashboard', ['vLLM', 'Milvus', 'PostgreSQL', 'React']],
  ['Multimodal CAD & Engineering Spec RAG', 'Aerospace Manufacturing', 'engineers hunting across 10,000+ schematic diagrams and tolerance tables', 'indexes ColPali visual page embeddings alongside BOM structured SQL tables', 'pipeline', ['ColPali', 'Qdrant', 'Python']],
  ['Monorepo Codebase Architecture Oracle', 'Platform Engineering', 'new hires spending weeks tracing cross-service RPC and Kafka contracts', 'builds AST-aware symbol graphs paired with PR decision logs for cited answers', 'terminal', ['Tree-sitter', 'Weaviate', 'TypeScript']],
  ['Citation-Locked Legal Discovery Workbench', 'Litigation Firms', 'generative summaries inventing nonexistent case law citations', 'enforces sentence-level span verification against Bates-stamped PDF coordinates', 'dashboard'],
  ['Hybrid SQL + Unstructured BI Analyst', 'Enterprise Ops', 'analysts translating board questions across Snowflake tables and Confluence memos', 'routes numeric slices to verified dbt semantic SQL and narrative context to vector search', 'analytics', ['dbt', 'Snowflake', 'pgvector', 'FastAPI']],
  ['Live Incident Runbook & Postmortem RAG', 'SRE Teams', '3 AM pager alerts forcing responders to grep stale wiki pages', 'indexes PagerDuty incident timelines and Terraform diffs into instant remediation steps', 'terminal'],
  ['Pharmacopoeia & Drug-Interaction Lookup', 'Clinical Pharmacies', 'slow lookup of excipient interactions across multi-language monographs', 'retrieves cross-lingual BGE-M3 embeddings with strict contraindication badges', 'dashboard'],
  ['Tenant-Isolated B2B Knowledge Vault', 'SaaS Platforms', 'cross-tenant vector leakage risks in shared multi-customer indexes', 'enforces row-level cryptographic namespace filters inside every HNSW query', 'pipeline', ['PostgreSQL', 'pgvector', 'Node.js']],
  ['Patent Claims & Prior-Art Semantic Retriever', 'IP Law Boutiques', 'keyword boolean queries missing conceptually equivalent mechanical inventions', 'scores claim-element overlap using late-interaction ColBERTv2 rerankers', 'graph'],
];

const RAG_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = RAG_CORE[i % RAG_CORE.length];
  const cycle = Math.floor(i / RAG_CORE.length);
  const flavors = ['', 'Hybrid BM25', 'ColBERT Rerank', 'CRAG Guard', 'Graph-Hop', 'Parent-Child', 'Contextual Chunk', 'Semantic Cache', 'Ragas-Audited', 'Zero-Hallucination'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${flavors[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with verified faithfulness scoring (suite v${cycle + 1})`,
    layout: base[4],
    metricA: ['Faithfulness', `${(96.2 + (i % 4) * 0.8).toFixed(1)}%`],
    metricB: ['Retrieval p95', `${140 + (i % 10) * 18} ms`],
    modules: ['Chunk Router', 'Hybrid Index', 'Cross-Encoder', 'Span Citator'],
    techStack: base[5],
  };
});

export const RAG_PROJECTS = buildDomainProjects('rag', 'rag', RAG_SEEDS);
