// Central configuration and portfolio content for Arishma Anees.
// Update RESUME_CONFIG or project links below when deploying live demos or repositories.

export const SITE_CONFIG = {
  name: 'Arishma Anees',
  initials: 'AA',
  email: 'arishmaanees@gmail.com',
  githubUrl: 'https://github.com/Arishma-Anees',
  resumePath: '/assets/resume/arishma-anees-resume.pdf',
  resumeFilename: 'Arishma-Anees-Resume.pdf',
};

export const HERO_DATA = {
  status: 'Open to Collaborations & New Opportunities',
  heading: "Hi, I'm Arishma Anees.",
  roles: ['Creative Developer', 'Full Stack Developer', 'UI Enthusiast'],
  supportingText:
    'I build modern, interactive, and meaningful digital experiences by combining creativity with technology.',
};

export const ABOUT_DATA = {
  heading: 'A Little About Me',
  introduction:
    "I'm an aspiring Full Stack Developer and Software Engineering student passionate about creating modern web applications and meaningful digital experiences. I enjoy transforming ideas into functional, visually appealing solutions while continuously learning new technologies and improving my development skills.",
  profileDetails: [
    { label: 'Name', value: 'Arishma Anees' },
    { label: 'Education', value: 'Intermediate (1st Year), PECHS College' },
    { label: 'Matriculation', value: '90%, ASF Public School' },
    { label: 'Diploma', value: 'Software Engineering, Aptech' },
    { label: 'Diploma Progress', value: '2 Years Completed out of 3 Years' },
    { label: 'Career Interest', value: 'Full Stack Development' },
  ],
  stats: [
    { value: 90, suffix: '%', label: 'Matric Result' },
    { value: 2, suffix: ' Years', label: 'Software Engineering Diploma Completed' },
    { value: 6, suffix: '', label: 'Featured Projects' },
  ],
};

export const EDUCATION_DATA = [
  {
    id: 'pechs',
    institution: 'PECHS College',
    program: 'Intermediate — 1st Year',
    status: 'Currently Studying',
    badge: 'Current',
    description:
      'Pursuing intermediate studies while actively building full-stack web applications and strengthening software engineering fundamentals.',
  },
  {
    id: 'aptech',
    institution: 'Aptech Learning',
    program: 'Diploma in Software Engineering',
    status: '3-Year Program • 2 Years Completed',
    badge: '2 / 3 Years',
    description:
      'Hands-on software engineering curriculum covering frontend development, backend systems, relational & NoSQL databases, and desktop/enterprise frameworks.',
  },
  {
    id: 'asf',
    institution: 'ASF Public School',
    program: 'Matriculation',
    status: 'Achieved 90%',
    badge: '90% Score',
    description:
      'Completed secondary education with distinction, building a strong analytical foundation in mathematics and computing.',
  },
];

// Configurable project links:
// Replace `liveUrl` or `codeUrl` with your actual deployed URL or GitHub repository URL when ready.
// When `liveUrl` is null, the UI displays a "Coming Soon" state instead of a broken link.
export const PROJECTS_DATA = [
  {
    id: 'arish-attire',
    number: '01',
    title: 'Arish Attire',
    category: 'E-commerce Website',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A stylish e-commerce clothing store designed to showcase fashion products with an elegant shopping experience.',
    accent: '#42D9FF',
    layout: 'featured',
    mockupType: 'fashion',
    liveUrl: null,
    codeUrl: null,
  },
  {
    id: 'covid-19-website',
    number: '02',
    title: 'COVID-19 Website',
    category: 'Web Application',
    technologies: ['PHP', 'MySQL'],
    description:
      'A COVID-19 information website designed to organize and present pandemic-related information through a database-driven web platform.',
    accent: '#A78BFA',
    layout: 'standard',
    mockupType: 'health',
    liveUrl: null,
    codeUrl: null,
  },
  {
    id: 'lawyer-website',
    number: '03',
    title: 'Lawyer Website',
    category: 'Legal Web Platform',
    technologies: ['PHP', 'MySQL'],
    description:
      'A lawyer-focused website designed to provide legal information and create an accessible online platform for legal services.',
    accent: '#4263EB',
    layout: 'standard',
    mockupType: 'legal',
    liveUrl: null,
    codeUrl: null,
  },
  {
    id: 'wandernest',
    number: '04',
    title: 'WanderNest',
    category: 'Travel Website',
    technologies: ['PHP', 'MySQL'],
    description:
      'A travel platform designed to help users explore destinations, discover travel options, and plan their journeys.',
    accent: '#42D9FF',
    layout: 'wide',
    mockupType: 'travel',
    liveUrl: null,
    codeUrl: null,
  },
  {
    id: 'connection-management-system',
    number: '05',
    title: 'Connection Management System',
    category: 'Desktop / Management Application',
    technologies: ['C#', '.NET', 'Microsoft SQL Server'],
    description:
      'A management system developed to organize and manage connection-related records and information.',
    accent: '#A78BFA',
    layout: 'standard',
    mockupType: 'desktop',
    liveUrl: null,
    codeUrl: null,
  },
  {
    id: 'event-management-system',
    number: '06',
    title: 'Event Management System',
    category: 'Full Stack Web Application',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'An event management platform designed to manage events, exhibitors, booths, attendees, sessions, and event-related interactions.',
    accent: '#42D9FF',
    layout: 'featured',
    mockupType: 'events',
    liveUrl: null,
    codeUrl: null,
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Programming & Frameworks',
  'CMS & E-Commerce',
];

export const SKILLS_DATA = [
  { name: 'HTML5', category: 'Frontend', tag: 'Semantic Markup' },
  { name: 'CSS3', category: 'Frontend', tag: 'Modern Styling' },
  { name: 'JavaScript', category: 'Frontend', tag: 'Interactive Logic' },
  { name: 'React.js', category: 'Frontend', tag: 'Component UI' },
  { name: 'Bootstrap', category: 'Frontend', tag: 'Responsive Grid' },

  { name: 'PHP', category: 'Backend', tag: 'Server Scripting' },
  { name: 'Laravel', category: 'Backend', tag: 'MVC Framework' },
  { name: 'Node.js', category: 'Backend', tag: 'Runtime Environment' },
  { name: 'Express.js', category: 'Backend', tag: 'REST APIs' },

  { name: 'MySQL', category: 'Database', tag: 'Relational DB' },
  { name: 'MongoDB', category: 'Database', tag: 'NoSQL Document DB' },
  { name: 'Microsoft SQL Server', category: 'Database', tag: 'Enterprise RDBMS' },

  { name: 'C#', category: 'Programming & Frameworks', tag: 'Object-Oriented' },
  { name: '.NET', category: 'Programming & Frameworks', tag: 'Application Platform' },

  { name: 'WordPress', category: 'CMS & E-Commerce', tag: 'Content Platform' },
  { name: 'Shopify', category: 'CMS & E-Commerce', tag: 'Online Storefronts' },
];

export const SPECIALITIES_DATA = [
  {
    id: 'responsive',
    title: 'Responsive Web Development',
    description: 'Crafting fluid layouts that adapt cleanly across desktop, tablet, and mobile viewports.',
    icon: 'Smartphone',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building accessible, interactive interfaces with clean architecture and thoughtful motion.',
    icon: 'Layout',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing structured server-side logic, APIs, and dynamic data-driven web workflows.',
    icon: 'Server',
  },
  {
    id: 'database',
    title: 'Database Management',
    description: 'Modeling relational and document schemas in MySQL, SQL Server, and MongoDB.',
    icon: 'Database',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Development',
    description: 'Creating engaging digital storefronts and shopping experiences tailored to brands.',
    icon: 'ShoppingBag',
  },
  {
    id: 'ui',
    title: 'UI Implementation',
    description: 'Translating design concepts into crisp, pixel-accurate, component-based interfaces.',
    icon: 'Sparkles',
  },
  {
    id: 'fullstack',
    title: 'Full Stack Application Development',
    description: 'Connecting intuitive frontends with reliable backends and persistent storage.',
    icon: 'Layers',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Breaking down real-world requirements into maintainable, practical technical solutions.',
    icon: 'Cpu',
  },
];

export const JOURNEY_DATA = {
  heading: 'Always Learning. Always Building.',
  description:
    'Technology never stops evolving, and neither do I. I believe in learning through building real projects, experimenting with new technologies, and continuously improving my development skills.',
  pillars: [
    { label: 'Explore', detail: 'Studying modern stacks & UI patterns' },
    { label: 'Build', detail: 'Turning ideas into working applications' },
    { label: 'Refine', detail: 'Improving code quality & user experience' },
  ],
};
