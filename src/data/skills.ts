export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data',
    label: 'Data Science & People Analytics',
    description:
      'Workforce and business analytics: SQL modeling, statistical analysis, A/B testing and dashboards people can act on.',
    skills: ['Python', 'SQL', 'pandas', 'Statistics', 'A/B Testing', 'Power BI', 'Excel'],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    description:
      'Predictive modeling with honest evaluation: baselines first, tuning second, explainability always.',
    skills: ['scikit-learn', 'XGBoost', 'SHAP', 'Optuna'],
  },
  {
    id: 'software',
    label: 'Software Development',
    description:
      'Backend services and data products: REST APIs, relational design, containers and version control.',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Docker', 'Git'],
  },
];
