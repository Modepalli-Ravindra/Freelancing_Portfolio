import { buildDomainProjects, CompactProjectSeed } from './builder';

const ML_SEEDS: CompactProjectSeed[] = [
  {
    title: 'Calibrated Credit Default Ensemble',
    sector: 'Fintech Lending',
    painPoint: 'uncalibrated tree probabilities distorting loan-loss reserve calculations',
    solution: 'trains LightGBM + isotonic calibration pipelines with PSI drift alarms and SHAP rationales',
    layout: 'analytics',
    metricA: ['ROC-AUC', '0.942'],
    metricB: ['Brier Score', '0.041'],
    modules: ['Feature Store', 'LightGBM Pool', 'SHAP Explainer', 'PSI Monitor'],
    techStack: ['Python', 'LightGBM', 'SHAP', 'MLflow'],
  },
  {
    title: 'Bearing Remaining Useful Life Estimator',
    sector: 'CNC Manufacturing',
    painPoint: 'catastrophic spindle seizures halting precision machining mid-batch',
    solution: 'extracts wavelet kurtosis features from triaxial accelerometers to predict RUL hours',
    layout: 'dashboard',
    metricA: ['MAE Hours', '4.2 hrs'],
    metricB: ['Downtime Cut', '68%'],
    modules: ['FFT Extractor', 'Weibull Fit', 'RUL Curve', 'CMMS Hook'],
    techStack: ['Scikit-Learn', 'SciPy', 'FastAPI', 'TimescaleDB'],
  },
  {
    title: 'Real-Time Card-Not-Present Fraud Scorer',
    sector: 'Payment Gateways',
    painPoint: 'high false-positive declines frustrating legitimate cross-border shoppers',
    solution: 'computes 140+ velocity graph aggregations in <12 ms using CatBoost and Redis feature cache',
    layout: 'pipeline',
    metricA: ['Score p99', '11.4 ms'],
    metricB: ['False Decline', '-47%'],
    modules: ['Redis Velocity', 'CatBoost Core', 'Rule Guard', 'Chargeback Loop'],
    techStack: ['CatBoost', 'Redis', 'Go', 'Kafka'],
  },
  {
    title: 'Hierarchical SKU Demand Forecaster',
    sector: 'CPG Distributors',
    painPoint: 'inconsistent store-level vs warehouse-level weekly replenishment forecasts',
    solution: 'reconciles LightGBM quantile forecasts across SKU-region hierarchies via MinT projection',
    layout: 'analytics',
    metricA: ['WMAPE', '8.7%'],
    metricB: ['Bias Drift', '<0.6%'],
    modules: ['Promo Calendar', 'Quantile Tree', 'MinT Reconcile', 'ERP Export'],
  },
  {
    title: 'Dynamic Ride-Hailing Surge Elasticity',
    sector: 'Urban Mobility',
    painPoint: 'abrupt price multipliers causing rider abandonment and driver overshooting',
    solution: 'models causal price elasticity across hexagonal H3 zones using Double Machine Learning',
    layout: 'graph',
    metricA: ['Match Rate', '+14.8%'],
    metricB: ['ETA Error', '38 sec'],
    modules: ['H3 Hex Grid', 'Causal DML', 'Supply Curve', 'Zone Cap'],
    techStack: ['EconML', 'Python', 'H3', 'ClickHouse'],
  },
  {
    title: 'Customer Lifetime Value & Cohort Pricer',
    sector: 'Subscription Gaming',
    painPoint: 'bloated UA ad spend acquiring high-churn low-LTV player cohorts',
    solution: 'combines BG/NBD retention curves with Day-3 behavioral embeddings to bid on ROAS',
    layout: 'dashboard',
    metricA: ['D90 R²', '0.88'],
    metricB: ['ROAS Lift', '+23%'],
    modules: ['Cohort Funnel', 'BG/NBD Core', 'Ad Bid API', 'Spend Guard'],
  },
  {
    title: 'Sepsis Early-Warning Tabular Engine',
    sector: 'ICU Telemetry',
    painPoint: 'late recognition of subtle lactate and heart-rate variability trajectories',
    solution: 'scores rolling 15-minute physiological windows with strict false-alarm suppression',
    layout: 'analytics',
    metricA: ['Lead Time', '5.4 hrs'],
    metricB: ['AUROC', '0.918'],
    modules: ['HL7 Stream', 'Lag Features', 'Risk Trajectory', 'Nurse Alert'],
    techStack: ['XGBoost', 'Python', 'HL7 FHIR', 'React'],
  },
  {
    title: 'Insurance Actuarial Loss-Cost Modeler',
    sector: 'Property & Casualty',
    painPoint: 'legacy GLMs failing to capture non-linear wildfire and hail exposure interactions',
    solution: 'blends Tweedie gradient boosting with monotonic regulatory constraints and lift charts',
    layout: 'dashboard',
    metricA: ['Gini Index', '0.67'],
    metricB: ['Loss Ratio', '-4.2%'],
    modules: ['Tweedie GBM', 'Monotone Check', 'Territory Map', 'Rate Filing'],
  },
  {
    title: 'Adversarial Click-Farm Bot Filter',
    sector: 'Programmatic AdTech',
    painPoint: 'automated headless click farms draining performance marketing budgets',
    solution: 'clusters pointer entropy, TLS fingerprints, and session dwell via Isolation Forests',
    layout: 'terminal',
    metricA: ['Bot Recall', '98.6%'],
    metricB: ['Filter Speed', '3.2 ms'],
    modules: ['JA4 Probe', 'Entropy Tree', 'IP Graph', 'Bid Blocker'],
    techStack: ['Python', 'ONNX', 'Rust', 'ClickHouse'],
  },
  {
    title: 'Lithium-Ion Battery SoH Predictor',
    sector: 'EV Fleet Leasing',
    painPoint: 'opaque residual battery valuation at 36-month fleet lease terminations',
    solution: 'regresses State-of-Health from partial fast-charge dQ/dV curves without full discharge',
    layout: 'analytics',
    metricA: ['SoH RMSE', '1.15%'],
    metricB: ['Test Time', '4 mins'],
    modules: ['dQ/dV Curve', 'Ridge + SVR', 'Cell Variance', 'Valuation Cert'],
  },
];

const EXTRA_ML_TITLES: [string, string, string, string, 'dashboard' | 'pipeline' | 'terminal' | 'analytics' | 'graph'][] = [
  ['B2B Lead Propensity & Territory Scorer', 'Enterprise SaaS', 'sales reps chasing unverified inbound leads', 'ranks accounts with calibrated win-probability and buying-intent signals', 'dashboard'],
  ['Credit Card Delinquency Roll-Rate Model', 'Retail Banking', 'reactive collections outreach after 30-day delinquency', 'predicts 1-to-30 day roll probability to trigger soft restructuring offers', 'analytics'],
  ['Hospital Readmission 30-Day Risk Engine', 'Care Management', 'preventable readmissions incurring CMS penalties', 'scores discharge complexity, social determinants, and medication adherence', 'dashboard'],
  ['Steel Alloy Tensile Strength Predictor', 'Foundry Metallurgy', 'destructive coupon testing delaying coil release', 'predicts yield and elongation from melt chemistry and rolling mill temperatures', 'pipeline'],
  ['E-Commerce Size & Fit Return Minimizer', 'Apparel Retail', '34% bracket-buying return rates eroding margin', 'learns brand-specific fit residuals from historical buyer-SKU return matrices', 'analytics'],
  ['Solar Rooftop Shading Yield Estimator', 'Residential Solar', 'inaccurate sales quotes causing post-install disputes', 'combines LiDAR horizon angles and NREL TMY weather into hourly kWh curves', 'graph'],
  ['Freight Spot-Rate Lane Forecaster', 'Logistics Brokers', 'margin compression on locked contract lanes', 'forecasts 14-day truckload spot rates from tender rejection and diesel indices', 'analytics'],
  ['Telecom Subscriber Port-Out Predictor', 'Mobile Carriers', 'reactive win-back offers sent after SIM port requests', 'identifies network-drop frustration signatures 21 days before churn', 'dashboard'],
  ['Oilfield ESP Pump Failure Classifier', 'Upstream Energy', 'sudden downhole submersible pump burnouts', 'detects amp-chart gas-locking and sand abrasion signatures continuously', 'terminal'],
  ['Real Estate Automated Valuation Model', 'PropTech Lending', 'stale comparable appraisals delaying mortgage closings', 'blends spatial kriging residuals with CatBoost hedonic property attributes', 'analytics'],
];

const ML_FULL_SEEDS: CompactProjectSeed[] = Array.from({ length: 100 }, (_, i) => {
  if (i < ML_SEEDS.length) return ML_SEEDS[i];
  const base = EXTRA_ML_TITLES[(i - ML_SEEDS.length) % EXTRA_ML_TITLES.length];
  const tier = Math.floor((i - ML_SEEDS.length) / EXTRA_ML_TITLES.length) + 1;
  const modes = ['Pipeline', 'Engine', 'Matrix', 'Workbench', 'Core', 'Suite', 'Monitor', 'Calibration', 'Cluster'];
  return {
    title: `${base[0]} · ${modes[(tier - 1) % modes.length]} ${String(i + 1).padStart(2, '0')}`,
    sector: base[1],
    painPoint: base[2],
    solution: `${base[3]} across calibrated production cohort v${tier}`,
    layout: base[4],
    metricA: ['Validation F1', `${(0.89 + (i % 9) * 0.01).toFixed(2)}`],
    metricB: ['Inference p95', `${8 + (i % 15)} ms`],
    modules: ['Feature Pipe', 'Cross-Val', 'SHAP Drift', 'Batch API'],
    techStack: i % 3 !== 0 ? ['Python', 'LightGBM', 'Scikit-Learn', 'MLflow'] : undefined,
  };
});

export const ML_PROJECTS = buildDomainProjects('ml', 'ml', ML_FULL_SEEDS);
