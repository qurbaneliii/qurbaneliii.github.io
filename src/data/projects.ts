type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  summary: string;
  tech: string[];
  repository: string;
  evidence: ProjectLink;
  proof?: string;
  linkNote?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
};

export const colorectalStudy = {
  id: 'colorectal-field-cancerization',
  name: 'The field effect in colorectal cancer',
  category: 'Transcriptomics research',
  summary:
    'A reanalysis of public microarray cohorts to investigate gene-expression changes in normal-appearing tissue adjacent to colorectal tumors.',
  methods:
    'The study uses paired expression analysis and patient-grouped validation. The Phase III experiment compares two preprocessing pipelines using the same two-gene L2 logistic-regression specification.',
  proof: 'The field analysis reported 101 candidate genes, with 74 retaining support after tissue-composition adjustment.',
  tech: ['R', 'Bioconductor', 'limma', 'Python', 'scikit-learn'],
  repository: 'https://github.com/qurbaneliii/colorectal-field-cancerization',
  evidence: {
    label: 'Read the Phase III results',
    href: 'https://github.com/qurbaneliii/colorectal-field-cancerization/blob/ae08c4b7342c547fc9333a7bc1186b1d8cd8e296/reports/phase_iii/frozen_preprocessing/05_PLATFORM_TRANSPORT.md',
  },
  manuscript: 'https://github.com/qurbaneliii/colorectal-field-cancerization/blob/main/manuscript/manuscript.md',
  validation: {
    review: { label: 'Phase III experiment · PR #10', href: 'https://github.com/qurbaneliii/colorectal-field-cancerization/pull/10' },
    cohort: 'GSE41258 · Tumor vs. normal colon',
    conditions: '233 arrays from 190 patients at the fixed 0.41 cutoff.',
    rows: [
      { label: 'Macro-F1', jointRma: '0.8548', trainingFrozen: '0.9491' },
      { label: 'Balanced accuracy', jointRma: '80.8%', trainingFrozen: '93.7%' },
      { label: 'Specificity', jointRma: '61.5%', trainingFrozen: '88.5%' },
      { label: 'Sensitivity', jointRma: '100.0%', trainingFrozen: '98.9%' },
      { label: 'ROC-AUC', jointRma: '0.9827', trainingFrozen: '0.9829' },
    ],
    errorSummary: 'False positives fell from 20 to 6. False negatives rose from 0 to 2.',
    scope:
      'This is a retrospective comparison on a previously analyzed cohort. Independent validation of the healthy-versus-adjacent field-effect task is pending.',
  },
} satisfies Project & {
  methods: string;
  manuscript: string;
  validation: {
    review: ProjectLink;
    cohort: string;
    conditions: string;
    rows: { label: string; jointRma: string; trainingFrozen: string }[];
    errorSummary: string;
    scope: string;
  };
};

export const productProjects: Project[] = [
  {
    id: 'ddr-intelligence',
    name: 'DDR Intelligence',
    category: 'Document intelligence',
    summary:
      'Turns daily drilling PDFs and pressure plots into a searchable evidence base. Answers and extracted values can be traced back to source documents.',
    tech: ['Python', 'Streamlit', 'PostgreSQL', 'scikit-learn'],
    repository: 'https://github.com/qurbaneliii/ddr-ai-system',
    evidence: {
      label: 'View evaluation',
      href: 'https://github.com/qurbaneliii/ddr-ai-system/blob/1ec19012f7f0f1c3780f4d82dda186b901ea0c84/ddr_ai_system/docs/EVALUATION.md',
    },
    proof: 'Committed snapshot with 1,000 reports and 10,983 operation records.',
    image: {
      src: '/projects/ddr-overview.webp',
      width: 960,
      height: 600,
      alt: 'DDR Intelligence dashboard showing report counts, operations, and processing coverage',
      caption: 'Report coverage dashboard',
    },
  },
  {
    id: 'aria',
    name: 'ARIA',
    category: 'AI product',
    summary:
      'A workspace for drafting social content, reviewing it against brand context, and approving it for scheduling.',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    repository: 'https://github.com/qurbaneliii/AI-Social-Media-Manager',
    evidence: {
      label: 'Open preview',
      href: 'https://qurbaneliii.github.io/AI-Social-Media-Manager/',
    },
    proof: 'Guided content creation and a dedicated approval queue.',
    linkNote: 'Choose “Continue as Preview User” on the sign-in screen.',
    image: {
      src: '/projects/aria-create.webp',
      width: 960,
      height: 600,
      alt: 'ARIA workspace showing the guided content creation process from topic selection to review and confirmation',
      caption: 'Guided content creation',
    },
  },
];

export const supportingProjects: Project[] = [
  {
    id: 'flowpilot',
    name: 'FlowPilot MCP',
    category: 'Workflow automation',
    summary:
      'Builds an executable workflow graph from a request, tracks run state, and pauses for human approval before a GitHub write.',
    tech: ['FastAPI', 'Next.js', 'PostgreSQL', 'React Flow'],
    repository: 'https://github.com/qurbaneliii/FlowPilot-MCP--AI-Workflow-Automation-Builder',
    evidence: {
      label: 'Read an example report',
      href: 'https://github.com/qurbaneliii/FlowPilot-MCP--AI-Workflow-Automation-Builder/blob/faaffebdfe4fbd1be84c7fe6433ec888c533ec79/examples/sample_repo_audit_report.md',
    },
    proof: 'Approval and resume flows are covered by the MVP test suite.',
  },
  {
    id: 'sql-ai-copilot',
    name: 'SQL AI Copilot',
    category: 'Developer tool',
    summary:
      'Uses PostgreSQL schema context to draft, explain, and validate SQL, with read-only result previews.',
    tech: ['PostgreSQL', 'FastAPI', 'TypeScript', 'SQLGlot'],
    repository: 'https://github.com/qurbaneliii/SQL-ai-plugin',
    evidence: {
      label: 'Try sample demo',
      href: 'https://qurbaneliii.github.io/SQL-ai-plugin/',
    },
    linkNote: 'The public demo uses sample data.',
  },
];

export const projects: Project[] = [colorectalStudy, ...productProjects, ...supportingProjects];
