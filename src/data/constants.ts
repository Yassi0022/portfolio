export type ProjectType = 'fullstack' | 'data-science' | 'ml';

export const SITE_CONFIG = {
  name: 'Yassine Hatouf',
  title: 'Data Science, People Analytics & Software Development',
  description:
    'Software Developer Intern in Palermo. MSc in HR Psychology (Sapienza), Computer Engineering student. Data science, people analytics and software development with Python, SQL and Java.',
  url: 'https://yassi0022.github.io/portfolio',
  github: 'https://github.com/Yassi0022',
  linkedin: 'https://www.linkedin.com/in/yassine-hatouf',
  email: 'yassinehatouf@gmail.com',
  ogImage: '/portfolio/images/og-image.png',
  cv: '/portfolio/Yassine_Hatouf_CV_2026.pdf',
};

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: SITE_CONFIG.github },
  { label: 'LinkedIn', href: SITE_CONFIG.linkedin },
  { label: 'Email', href: `mailto:${SITE_CONFIG.email}` },
];

export const NAV_ITEMS = [
  { label: 'About', href: '/portfolio/#profile' },
  { label: 'Experience', href: '/portfolio/#experience' },
  { label: 'Work', href: '/portfolio/#projects' },
  { label: 'Skills', href: '/portfolio/#skills' },
  { label: 'Contact', href: '/portfolio/#contact' },
];
