import { buildDomainProjects, CompactProjectSeed } from './builder';

const NLP_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Clinical De-Identification & HIPAA Scrubber', 'Health Information Exchanges', 'patient PHI leaking inside free-text radiology and nursing notes', 'runs BiLSTM-CRF + DeBERTa NER ensembles to redact 18 Safe-Harbor identifiers deterministically', 'terminal', ['spaCy', 'DeBERTa-v3', 'FastAPI']],
  ['Multilingual Voice-of-Customer Aspect Miner', 'Global Consumer Brands', 'aggregate star ratings hiding regional packaging and delivery failures', 'clusters Telugu, Hindi, English, and Spanish reviews into fine-grained aspect sentiment trees', 'analytics', ['XLM-RoBERTa', 'BERTopic', 'ClickHouse']],
  ['Financial Earnings Call Tone & Hedging Detector', 'Quant Equity Desks', 'subtle executive hesitation cues buried in 90-minute Q&A transcripts', 'scores linguistic uncertainty, modal shift, and deflection ratios against historical baselines', 'dashboard', ['FinBERT', 'Python', 'React']],
  ['Automated Regulatory Clause Redline Diff', 'M&A Legal Teams', 'associates spending 18 hours comparing counterparty NDA edits across versions', 'aligns semantic clause intent rather than raw string diffs to flag hidden liability shifts', 'pipeline'],
  ['Code-Mixed Indic Support Intent Router', 'Telecom & Fintech India', 'English-only chatbots failing on Tenglish, Hinglish, and Tanglish customer tickets', 'fine-tunes IndicBERT classifiers to route regional code-mixed intents in under 35 ms', 'terminal', ['IndicBERT', 'ONNX', 'Redis']],
  ['Scientific Literature Claim-Evidence Linker', 'Pharma Medical Affairs', 'manual systematic review screening across 40,000 PubMed abstracts', 'extracts PICO entities (Population, Intervention, Outcome) and contradiction edges automatically', 'graph'],
  ['Real-Time PII & Secret Leak Intercept Proxy', 'Enterprise GenAI Gateways', 'employees pasting API keys and customer SSNs into external web tools', 'scans outbound payloads with regex + GLiNER zero-shot entity masking under 15 ms', 'terminal', ['GLiNER', 'Rust', 'Envoy']],
  ['Automated Academic Manuscript Formatter', 'University Publishing', 'desk rejections caused by citation style mismatches and abstract structure gaps', 'parses LaTeX/DOCX sections to validate IMRAD flow, reference integrity, and journal scope', 'pipeline'],
  ['Dispatch Emergency 911/112 Keyword Extractor', 'Public Safety Centers', 'panicked callers giving fragmented location landmarks over noisy cellular audio', 'streams Whisper ASR transcripts into gazetteer-linked NER for instant unit dispatch', 'dashboard'],
  ['Contract Obligation & SLA Deadline Extractor', 'Vendor Management', 'forgotten auto-renewal windows and uncollected SLA credit penalties', 'maps prose obligations into calendarized owner tasks with confidence intervals', 'analytics', ['Python', 'Transformers', 'PostgreSQL']],
];

const NLP_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = NLP_CORE[i % NLP_CORE.length];
  const cycle = Math.floor(i / NLP_CORE.length);
  const flavors = ['', 'Zero-Shot GLiNER', 'Quantized ONNX', 'Cross-Lingual', 'Span-Aligned', 'Streaming Token', 'Domain-Adapted', 'CRF-Fused', 'Active-Learned', 'Batch-Distilled'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} — ${flavors[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} (evaluation checkpoint r${cycle + 1})`,
    layout: base[4],
    metricA: ['Entity F1', `${(94.1 + (i % 5) * 0.9).toFixed(1)}%`],
    metricB: ['Token Latency', `${14 + (i % 9) * 3} ms`],
    modules: ['Tokenizer', 'NER / Span', 'Ontology Map', 'Eval Harness'],
    techStack: base[5],
  };
});

export const NLP_PROJECTS = buildDomainProjects('nlp', 'nlp', NLP_SEEDS);
