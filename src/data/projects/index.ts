import { DomainSlug, ProjectItem } from '../../types/project';
import { AI_PROJECTS } from './ai';
import { ML_PROJECTS } from './ml';
import { DL_PROJECTS } from './dl';
import { RAG_PROJECTS } from './rag';
import { NLP_PROJECTS } from './nlp';
import { GEN_AI_PROJECTS } from './genAi';
import { AGENTIC_AI_PROJECTS } from './agenticAi';
import { BLOCKCHAIN_PROJECTS } from './blockchain';
import { CYBER_SECURITY_PROJECTS } from './cyberSecurity';
import { MERN_PROJECTS } from './mern';
import { AUTONOMOUS_PROJECTS } from './autonomous';

export const PROJECTS_BY_DOMAIN: Record<DomainSlug, ProjectItem[]> = {
  ai: AI_PROJECTS,
  ml: ML_PROJECTS,
  dl: DL_PROJECTS,
  rag: RAG_PROJECTS,
  nlp: NLP_PROJECTS,
  'gen-ai': GEN_AI_PROJECTS,
  'agentic-ai': AGENTIC_AI_PROJECTS,
  blockchain: BLOCKCHAIN_PROJECTS,
  'cyber-security': CYBER_SECURITY_PROJECTS,
  mern: MERN_PROJECTS,
  autonomous: AUTONOMOUS_PROJECTS,
};

export const ALL_PROJECTS: ProjectItem[] = [
  ...AI_PROJECTS,
  ...ML_PROJECTS,
  ...DL_PROJECTS,
  ...RAG_PROJECTS,
  ...NLP_PROJECTS,
  ...GEN_AI_PROJECTS,
  ...AGENTIC_AI_PROJECTS,
  ...BLOCKCHAIN_PROJECTS,
  ...CYBER_SECURITY_PROJECTS,
  ...MERN_PROJECTS,
  ...AUTONOMOUS_PROJECTS,
];
