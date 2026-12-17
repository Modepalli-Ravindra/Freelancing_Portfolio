import { DomainSlug, ProjectItem, SampleLayoutType } from '../../types/project';

export interface CompactProjectSeed {
  title: string;
  sector: string;
  painPoint: string;
  solution: string;
  layout: SampleLayoutType;
  metricA: [string, string];
  metricB: [string, string];
  modules: [string, string, string, string];
  techStack?: string[];
}

export function buildDomainProjects(
  domain: DomainSlug,
  prefix: string,
  seeds: CompactProjectSeed[]
): ProjectItem[] {
  return seeds.map((seed, idx) => {
    const num = String(idx + 1).padStart(3, '0');
    return {
      id: `${prefix}-${num}`,
      domain,
      title: seed.title,
      problemStatement: `${seed.sector} teams struggle with ${seed.painPoint}, creating operational bottlenecks, high error exposure, and delayed decision cycles.`,
      abstract: `MODEX architectural blueprint for ${seed.title}. The system ${seed.solution}, delivering deterministic observability, production-grade throughput, and verifiable accuracy across ${seed.sector.toLowerCase()} workflows.`,
      techStack: seed.techStack,
      sampleUI: {
        layoutType: seed.layout,
        primaryMetricLabel: seed.metricA[0],
        primaryMetricValue: seed.metricA[1],
        secondaryMetricLabel: seed.metricB[0],
        secondaryMetricValue: seed.metricB[1],
        modules: [...seed.modules],
        statusLabel: idx % 3 === 0 ? 'PROD_VERIFIED' : idx % 3 === 1 ? 'LOW_LATENCY' : 'ACTIVE_MESH',
      },
    };
  });
}
