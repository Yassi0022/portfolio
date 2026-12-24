import type { ProjectType } from './constants';

export interface Metric {
  label: string;
  value: string;
  description: string;
}

export interface PipelineStage {
  name: string;
  description: string;
  technologies: string[];
  order: number;
}

export interface ArchitectureStep {
  step: string;
  title: string;
  description: string;
  badge?: string;
}

export interface ProjectChart {
  title: string;
  image: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  badge: string;
  shortDescription: string;
  longDescription: string;
  type: ProjectType;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  architectureSteps?: ArchitectureStep[];
  keyMetrics: Metric[];
  pipelines?: PipelineStage[];
  limitations: string[];
  charts?: ProjectChart[];
  featured: boolean;
  thumbnail?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'hobbybuddy',
    title: 'HobbyBuddy',
    badge: 'Live product · Full-stack',
    shortDescription:
      'Social platform that connects people through shared hobbies and events, live at hobbybuddy.vercel.app. Spring Boot backend, React frontend, JWT auth, real-time chat, and a matching engine that ranks people qualitatively — shared hobbies and vibe, never a visible score.',
    longDescription:
      'A live full-stack social platform that connects people through shared hobbies and local events. Spring Boot 3 / Java 21 backend with JWT authentication and WebSocket-STOMP real-time chat, React frontend, TiDB (MySQL-compatible) database hosted in Frankfurt, email verification via Brevo and image uploads via Cloudinary. Matching ranks people qualitatively — shared hobbies and vibe words in the UI, with scores kept internal for ranking only and never shown to users.',
    type: 'fullstack',
    stack: ['Java 21', 'Spring Boot 3', 'React', 'TypeScript', 'TiDB / MySQL', 'JWT', 'WebSocket-STOMP', 'Docker'],
    githubUrl: 'https://github.com/Yassi0022/hobbybuddy',
    demoUrl: 'https://hobbybuddy.vercel.app',
    architectureSteps: [
      {
        step: '01',
        title: 'React Frontend',
        description:
          'Mobile-first social UI: people-first home, qualitative match cards (shared hobbies and vibe, no percentages), events with covers, bottom tab bar.',
        badge: 'React · TypeScript · Vite',
      },
      {
        step: '02',
        title: 'Spring Boot API & Security',
        description:
          'REST API with stateless JWT authentication, email verification, and role-based endpoint authorization.',
        badge: 'Spring Boot 3 · Java 21 · JWT',
      },
      {
        step: '03',
        title: 'Matching Engine',
        description:
          'Ranks people by shared hobbies, vibe compatibility and city. Scores stay internal for ranking; the UI explains matches qualitatively, never with numbers.',
        badge: 'Java · optional FastAPI service with Java fallback',
      },
      {
        step: '04',
        title: 'Data Layer',
        description:
          'Relational persistence on TiDB Cloud (MySQL-compatible) in Frankfurt, with Spring Data JPA / Hibernate.',
        badge: 'TiDB · MySQL · JPA',
      },
      {
        step: '05',
        title: 'Real-Time Chat & Media',
        description:
          'WebSocket-STOMP messaging, transactional email via Brevo SMTP, and image uploads via Cloudinary.',
        badge: 'STOMP · Brevo · Cloudinary',
      },
    ],
    keyMetrics: [
      { label: 'Status', value: 'Live', description: 'Deployed on Vercel (frontend) and Render (backend)' },
      { label: 'Backend', value: 'Spring Boot 3', description: 'Java 21, JWT auth, WebSocket-STOMP chat' },
      { label: 'Database', value: 'TiDB', description: 'MySQL-compatible, Frankfurt region' },
      { label: 'Matching UX', value: 'Qualitative', description: 'Shared hobbies and vibe — never a visible score' },
    ],
    limitations: [
      'Early-stage product with a small user base; matching quality is validated qualitatively, not yet at scale.',
      'Runs on free-tier infrastructure (Vercel/Render), so cold starts can affect first-load latency.',
      'External-events sourcing and native mobile packaging are still in progress.',
    ],
    featured: true,
    thumbnail: '/images/projects/hobbybuddy.svg',
  },
  {
    slug: 'hr-attrition-analysis',
    title: 'HR Attrition Analysis',
    badge: 'People Analytics · Predictive ML',
    shortDescription:
      'Predictive workforce analytics on the 1,470-record IBM HR benchmark dataset. Logistic regression reaches ROC-AUC 0.80 and a Random Forest baseline 0.784 on the held-out test split, with overtime, monthly income and age as the strongest attrition signals.',
    longDescription:
      'A people-analytics project on the public IBM HR Analytics benchmark (1,470 employee records): exploratory analysis, attrition segmentation by overtime, department and age, and predictive modeling with logistic regression and Random Forest. Random Forest baseline AUC 0.784; logistic regression reaches 0.80 ROC-AUC on the same test split. Feature importance highlights MonthlyIncome, OverTime and Age as the dominant signals — translated into retention questions an HR team can actually act on.',
    type: 'data-science',
    stack: ['Python', 'pandas', 'scikit-learn', 'matplotlib', 'seaborn'],
    githubUrl: 'https://github.com/Yassi0022/HR-Attrition-Analysis',
    architectureSteps: [
      {
        step: '01',
        title: 'Data Ingestion & Audit',
        description:
          'Ingestion of the 1,470-record IBM HR benchmark; constant and identifier columns dropped, target encoded.',
        badge: 'pandas · NumPy',
      },
      {
        step: '02',
        title: 'Exploratory & Statistical Profiling',
        description:
          'Attrition segmentation by overtime, department, job role and age; correlation analysis across workforce variables.',
        badge: 'seaborn · matplotlib',
      },
      {
        step: '03',
        title: 'Model Comparison',
        description:
          'Logistic regression (class-weighted) and Random Forest compared on a stratified held-out split with ROC-AUC, precision, recall and F1.',
        badge: 'scikit-learn',
      },
      {
        step: '04',
        title: 'Interpretation for HR',
        description:
          'Feature importance and segment rates translated into retention hypotheses: overtime load, compensation bands, early-career risk.',
        badge: 'People analytics',
      },
    ],
    keyMetrics: [
      { label: 'ROC-AUC — Logistic Regression', value: '0.80', description: 'Class-weighted, held-out test split (metrics file in repo)' },
      { label: 'ROC-AUC — Random Forest', value: '0.784', description: 'Baseline on the same test split' },
      { label: 'Dataset', value: '1,470', description: 'IBM HR Analytics benchmark records, declared as benchmark' },
      { label: 'Top signals', value: 'Overtime · Income · Age', description: 'Random Forest feature importance' },
    ],
    limitations: [
      'Results reflect the IBM public HR Analytics benchmark dataset; generalization to a real company requires organization-specific calibration.',
      'Feature importance is statistical attribution, not causation; interventions need empirical validation.',
      'Any use in employee evaluation would require fairness auditing before deployment.',
      'The benchmark is cross-sectional; longitudinal data would be needed to track evolving risk.',
    ],
    charts: [
      {
        title: 'Attrition Rate by Overtime Status',
        image: '/images/projects/charts/attrition_by_overtime.png',
        caption:
          'Generated from the IBM HR dataset by the repository scripts. Employees logging overtime leave at a markedly higher rate.',
      },
      {
        title: 'Feature Importance (Random Forest)',
        image: '/images/projects/charts/feature_importance.png',
        caption:
          'MonthlyIncome, OverTime and Age are the dominant split drivers in the Random Forest model.',
      },
      {
        title: 'ROC Curve (Random Forest, AUC 0.784)',
        image: '/images/projects/charts/roc_curve_random_forest.png',
        caption:
          'Held-out test-split ROC curve for the Random Forest baseline. Logistic regression reaches 0.80 on the same split.',
      },
      {
        title: 'Age Distribution by Attrition',
        image: '/images/projects/charts/age_distribution.png',
        caption: 'Attrition concentrates in early-career age brackets, supporting targeted junior retention strategies.',
      },
      {
        title: 'Attrition Distribution by Department',
        image: '/images/projects/charts/attrition_by_department.png',
        caption: 'Turnover dynamics vary across Sales, R&D and HR departments.',
      },
    ],
    featured: true,
    thumbnail: '/images/projects/hr-attrition-analysis.svg',
  },
  {
    slug: 'california-housing-ml',
    title: 'California Housing ML',
    badge: 'Machine Learning · FastAPI serving',
    shortDescription:
      'Regression pipeline on the California Housing dataset: pandas preprocessing, XGBoost training with RMSE/MAE/R² evaluation on a held-out split, FastAPI inference service and Docker packaging.',
    longDescription:
      'An end-to-end regression project predicting California housing values: data loading and preprocessing with pandas, feature scaling, XGBoost training evaluated with RMSE, MAE and R² on a held-out split, model serialization, an actual-vs-predicted diagnostic plot, and a FastAPI /predict service packaged with Docker.',
    type: 'ml',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'pandas', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/Yassi0022/California-Housing-ML',
    architectureSteps: [
      {
        step: '01',
        title: 'Data Loading & Preprocessing',
        description: 'California Housing CSV loaded with pandas; numeric preprocessing and feature/target separation.',
        badge: 'pandas',
      },
      {
        step: '02',
        title: 'Feature Engineering',
        description: 'Scaling fitted on training data and applied consistently to inference inputs.',
        badge: 'scikit-learn',
      },
      {
        step: '03',
        title: 'XGBoost Training & Evaluation',
        description: 'Gradient-boosted regression evaluated with RMSE, MAE and R² on a held-out split; diagnostic plot saved.',
        badge: 'XGBoost',
      },
      {
        step: '04',
        title: 'FastAPI Serving & Docker',
        description: 'Serialized model served behind a FastAPI /predict endpoint, containerized with Docker Compose.',
        badge: 'FastAPI · Docker',
      },
    ],
    keyMetrics: [
      { label: 'Model', value: 'XGBoost', description: 'Gradient-boosted regression, held-out evaluation (RMSE / MAE / R²)' },
      { label: 'Serving', value: 'FastAPI', description: '/predict inference endpoint loading the saved model' },
      { label: 'Packaging', value: 'Docker', description: 'Dockerfile and docker-compose included' },
      { label: 'Dataset', value: 'California Housing', description: 'Public census-based benchmark dataset' },
    ],
    limitations: [
      'Benchmarks reflect the public California Housing census dataset; real valuation needs richer parcel-level and macroeconomic features.',
      'The API is a local/containerized inference demo, not a scaled production deployment.',
    ],
    featured: true,
    thumbnail: '/images/projects/california-housing-mlops.svg',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getProjectsByType(type: ProjectType): Project[] {
  return PROJECTS.filter((p) => p.type === type);
}
