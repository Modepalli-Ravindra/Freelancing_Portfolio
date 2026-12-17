import { buildDomainProjects, CompactProjectSeed } from './builder';

const MERN_CORE: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph', string[]?][] = [
  ['Multi-Tenant SaaS Billing & Usage Metering Hub', 'B2B Cloud Startups', 'brittle webhook handlers dropping Stripe overage events and seat syncs', 'implements idempotent event queues, MongoDB time-series metering, and React usage portals', 'dashboard', ['MongoDB', 'Express', 'React', 'Node.js', 'Stripe']],
  ['Real-Time Collaborative Kanban & Sprint OS', 'Remote Product Teams', 'stale board states and merge conflicts during concurrent sprint grooming', 'streams CRDT Socket.io deltas with optimistic React UI and role-scoped audit logs', 'pipeline', ['MERN', 'Socket.io', 'Redis']],
  ['Telehealth Video Consultation & eRx Portal', 'Outpatient Clinics', 'disconnected intake forms, WebRTC call drops, and manual PDF prescriptions', 'unifies encrypted appointment rooms, MongoDB EHR timelines, and signed PDF Rx export', 'dashboard'],
  ['B2B Wholesale Vendor & RFQ Marketplace', 'Manufacturing Buyers', 'email-thread quote chaos across hundreds of regional parts suppliers', 'centralizes tiered MOQ pricing matrices, PO approvals, and automated GST/VAT invoicing', 'analytics', ['MongoDB', 'Express', 'React', 'Node.js']],
  ['Omnichannel POS & Multi-Store Inventory Sync', 'Retail Chains', 'oversold online items caused by delayed brick-and-mortar checkout sync', 'runs atomic MongoDB transactions with barcode scanner hooks and low-stock webhooks', 'dashboard'],
  ['Creator Cohort LMS & Live Assignment Grader', 'EdTech Academies', 'fragmented Zoom links, Notion docs, and spreadsheet attendance tracking', 'delivers video progress tracking, rubric grading queues, and automated certificates', 'pipeline', ['MERN', 'AWS S3', 'TypeScript']],
  ['Fleet Maintenance & Driver Trip Expense Suite', 'Transport Operators', 'lost paper fuel receipts and missed preventive oil-change intervals', 'captures odometer uploads, routes approval workflows, and computes cost-per-km KPIs', 'analytics'],
  ['Event Ticketing & Dynamic Seat-Map Engine', 'Live Venues', 'double-booked seats during high-concurrency concert drops', 'uses Redis distributed seat locks backed by Express workers and QR gate validation', 'graph', ['MERN', 'Redis', 'WebSockets']],
  ['Freelance Agency Client Portal & Deliverable Hub', 'Digital Studios', 'endless WhatsApp status pings and scattered Figma/GitHub feedback links', 'gives clients live milestone progress, invoice checkout, and threaded approval sign-offs', 'dashboard'],
  ['Property Management & Tenant Maintenance OS', 'Commercial Landlords', 'untracked repair tickets, late rent reminders, and vendor invoice disputes', 'automates recurring rent ledgers, technician dispatch boards, and lease expiry alerts', 'pipeline', ['MongoDB', 'Express', 'React', 'Node.js']],
];

const MERN_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  const base = MERN_CORE[i % MERN_CORE.length];
  const cycle = Math.floor(i / MERN_CORE.length);
  const editions = ['', 'RBAC Enterprise', 'Socket-Live', 'Stripe-Metered', 'Redis-Cached', 'PWA Mobile', 'Audit-Ready', 'API-First', 'GraphQL Hybrid', 'High-Concurrency'];
  return {
    title: cycle === 0 ? base[0] : `${base[0]} · ${editions[cycle]}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} with JWT refresh rotation and zero-downtime deployment`,
    layout: base[4],
    metricA: ['API p95', `${28 + (i % 10) * 6} ms`],
    metricB: ['Uptime SLA', '99.95%'],
    modules: ['Auth & RBAC', 'Mongo Ledger', 'Express API', 'React Console'],
    techStack: base[5],
  };
});

export const MERN_PROJECTS = buildDomainProjects('mern', 'mern', MERN_SEEDS);
