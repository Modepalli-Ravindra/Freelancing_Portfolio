export type DomainSlug =
  | 'ai'
  | 'ml'
  | 'dl'
  | 'rag'
  | 'nlp'
  | 'gen-ai'
  | 'agentic-ai'
  | 'blockchain'
  | 'cyber-security'
  | 'mern'
  | 'autonomous';

export type SampleLayoutType =
  | 'dashboard'
  | 'pipeline'
  | 'terminal'
  | 'analytics'
  | 'graph';

export interface SampleUIConfig {
  layoutType: SampleLayoutType;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  modules: string[];
  statusLabel: string;
}

export interface ProjectItem {
  id: string;
  domain: DomainSlug;
  title: string;
  problemStatement: string;
  abstract: string;
  techStack?: string[];
  sampleUI: SampleUIConfig;
}

export interface DomainMeta {
  slug: DomainSlug;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  count: number;
}

export interface FlagshipSystem {
  id: string;
  name: string;
  category: string;
  summary: string;
  howItWorks: string[];
  span?: 'wide' | 'normal';
}

export interface ResearchPaper {
  id: string;
  badge: string;
  title: string;
  authorsLabel: string;
  keywords: string[];
  abstract: string;
  architectureNodes: {
    step: string;
    label: string;
    detail: string;
  }[];
  metrics: {
    label: string;
    value: string;
    note: string;
  }[];
  formulas: {
    name: string;
    expression: string;
  }[];
  journalClassification: {
    primaryCategory: string;
    secondaryCategories: string[];
    indexingDatabases: string[];
    recommendedJournals: {
      name: string;
      publisher: string;
      series: string;
      fitScore: string;
      scope: string;
    }[];
  };
}
