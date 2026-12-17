export type PortfolioSection = {
  id: string
  number: string
  title: string
  shortTitle: string
  pageTitle: string
  kicker: string
  description: string
  lede: string
  art: string
  asset: string
}

export const sections: PortfolioSection[] = [
  { id: 'home', number: '01', title: 'Home', shortTitle: 'Home', pageTitle: 'Home', kicker: 'HOME', description: 'Welcome to my portfolio.', lede: 'UI/UX Designer and Frontend Developer based in Bhilai, India.', art: 'art-home', asset: '/assets/islands/home.webp' },
  { id: 'about', number: '02', title: 'About', shortTitle: 'About', pageTitle: 'About', kicker: 'ABOUT', description: 'My background and design approach.', lede: 'User-centered design and responsive frontend development.', art: 'art-about', asset: '/assets/islands/greenhouse-live-240w.webp' },
  { id: 'projects', number: '03', title: 'Projects', shortTitle: 'Projects', pageTitle: 'Projects', kicker: 'SELECTED WORK', description: 'Selected work and case studies.', lede: 'Interface concepts for content discovery, accessibility, and product navigation.', art: 'art-projects', asset: '/assets/islands/projects.svg' },
  { id: 'skills', number: '04', title: 'Skills', shortTitle: 'Skills', pageTitle: 'Skills', kicker: 'SKILLS', description: 'Design, development and AI capabilities.', lede: 'Tools and skills across interface design, frontend work, and AI exploration.', art: 'art-skills', asset: '/assets/islands/skills.svg' },
  { id: 'journey', number: '05', title: 'Experience & Education', shortTitle: 'Experience & Education', pageTitle: 'Experience & Education', kicker: 'EXPERIENCE & EDUCATION', description: 'My professional and academic background.', lede: 'Frontend and UI/UX internship experience alongside computer science studies.', art: 'art-journey', asset: '/assets/islands/journey.svg' },
  { id: 'castle', number: '06', title: 'Contact', shortTitle: 'Contact', pageTitle: 'Contact', kicker: 'CONTACT', description: 'Professional enquiries and collaboration.', lede: 'Get in touch about work or professional opportunities.', art: 'art-castle', asset: '/assets/islands/castle.svg' },
]

const liveProjects = [
  {
    number: '01',
    title: 'Society Connect',
    category: 'Society Management · Frontend Development',
    description: '18 Aug – 4 Sep 2026. A live society management web application with dedicated interfaces for residents, presidents, administrators, and complaints.',
    role: 'Frontend interface development',
    contributions: [
      'Developed responsive interfaces for resident, president, admin, and complaints areas.',
      'Built page layouts, navigation, and reusable React.js components.',
      'Added frontend UI interactions for common society-management workflows.',
      'Data handling is frontend/local and is not connected to a verified backend service.',
    ],
    technologies: ['React.js', 'Responsive Design', 'Frontend Development', 'UI Interactions'],
    image: { src: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fsocity-taupe.vercel.app%2F?w=1200', alt: 'Society Connect live site landing page', placeholder: 'Live project preview' },
    github: '', prototype: '', demo: 'https://socity-taupe.vercel.app/',
  },
  {
    number: '02',
    title: 'FurniHome',
    category: 'Furniture Website · Frontend Development',
    description: '7 – 18 Sep 2026. A live furniture landing and categories website with responsive layouts, user-facing navigation, and content-focused sections.',
    role: 'Frontend interface development',
    contributions: [
      'Built the furniture landing page and category pages.',
      'Created responsive layouts for browsing furniture content across screen sizes.',
      'Implemented user-facing navigation and structured content sections.',
    ],
    technologies: ['React.js', 'Responsive Design', 'Landing Pages', 'Category Pages'],
    image: { src: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Ffurnihome-theta.vercel.app%2F?w=1200', alt: 'FurniHome live site landing page', placeholder: 'Live project preview' },
    github: '', prototype: '', demo: 'https://furnihome-theta.vercel.app/',
  },
  {
    number: '03',
    title: 'HemoCell',
    category: 'Blood Donation Website · Frontend Development',
    description: '21 – 30 Sep 2026. A live blood donation awareness website with dedicated home, donor, about, and contact pages.',
    role: 'Frontend interface development',
    contributions: [
      'Developed frontend pages for home, donor, about, and contact experiences.',
      'Created responsive layouts to support blood donation awareness and donor information.',
      'Added user-facing navigation and content sections for the donor journey.',
      'Data handling is frontend/local and is not connected to a verified backend service.',
    ],
    technologies: ['React.js', 'Responsive Design', 'Frontend Development', 'Content Design'],
    image: { src: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fblood-donate-lemon.vercel.app%2F?w=1200', alt: 'HemoCell live site landing page', placeholder: 'Live project preview' },
    github: '', prototype: '', demo: 'https://blood-donate-lemon.vercel.app/',
  },
]

export const portfolio = {
  name: 'K. Archana',
  title: 'UI/UX Designer & Frontend Developer',
  roleLine: 'UI/UX Designer · Frontend Developer',
  location: 'Bhilai, Chhattisgarh, India',
  phone: '+91 9893495916',
  introduction: 'I am a UI/UX Designer and Frontend Developer. I work on user research, interface design, prototyping, and responsive web applications. My interests include design systems, accessibility, frontend technologies, and AI-powered applications.',
  heroSupportingText: 'I design user interfaces and build responsive web applications.',
  about: 'I am a UI/UX Designer and Frontend Developer with experience in interface design and responsive web applications.\n\nMy work includes user research, workflow design, wireframing, high-fidelity prototyping, design systems, accessibility, and frontend development.\n\nI collaborate with cross-functional teams to translate requirements into practical solutions and reusable interfaces.\n\nI am exploring Generative AI, LLM integrations, and Retrieval-Augmented Generation (RAG).',
  philosophy: [
    { title: 'Understand the User', detail: 'I value user research, clear workflows, accessibility, and practical problem-solving.' },
    { title: 'Design with Purpose', detail: 'I focus on visual hierarchy, consistent design systems, meaningful interactions, and intuitive experiences.' },
    { title: 'Build with Care', detail: 'I believe good design should translate into responsive, reusable, maintainable frontend experiences.' },
  ],
  highlights: [
    'UI/UX and interface design',
    'Responsive frontend development',
    'Design systems and reusable components',
    'Accessibility and user-centered workflows',
    'AI and LLM-powered application exploration',
  ],
  email: 'k.archana18725@gmail.com',
  linkedin: '',
  linkedinName: 'K. Archana',
  github: '',
  resume: '',
  legacyProjects: [
    {
      number: '01',
      title: 'Blog Waves',
      category: 'Blogging Platform · UI/UX Design',
      description: 'A responsive blogging platform concept focused on content discovery and comfortable reading.',
      role: 'End-to-end UI/UX design',
      contributions: [
        'Designed an end-to-end blogging application in Figma.',
        'Established a comprehensive design system.',
        'Created high-fidelity user flows, wireframes, and interactive prototypes.',
        'Focused on typography hierarchy, intuitive content discovery, dark-mode styling, and optimized reading layouts.',
        'Designed for user engagement and retention.',
      ],
      technologies: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems', 'Responsive Design'],
      image: { src: '', alt: '', placeholder: 'Project screenshot not supplied' },
      github: '', prototype: '', demo: '',
    },
    {
      number: '02',
      title: 'Medicine Reminder App',
      category: 'Mobile & Web · UI/UX Design',
      description: 'A mobile and web concept for medication reminders and health tracking, with accessibility in mind.',
      role: 'Cross-platform UX and interface design',
      contributions: [
        'Designed mobile and desktop application experiences.',
        'Created intuitive medication scheduling workflows.',
        'Prioritized accessibility guidelines and high-contrast visual cues for elderly users and people with low vision.',
        'Mapped multi-step medication reminder tasks into simpler interactions.',
        'Focused on making common scheduling actions easier to complete.',
      ],
      technologies: ['Figma', 'Mobile UI/UX', 'Web UI/UX', 'Accessibility', 'WCAG', 'User Flows', 'Prototyping'],
      image: { src: '', alt: '', placeholder: 'Project screenshot not supplied' },
      github: '', prototype: '', demo: '',
    },
    {
      number: '03',
      title: 'Furniture E-Commerce Website',
      category: 'E-Commerce · Landing Page & Categories Page',
      description: 'A furniture storefront concept with responsive product pages, clear navigation, and category browsing.',
      role: 'Storefront and category-page design',
      contributions: [
        'Designed a high-converting storefront landing-page concept.',
        'Created responsive, visually driven product presentation grids.',
        'Used Figma Auto Layout, nested components, and dynamic variants.',
        'Built a reusable layout kit.',
        'Improved product discovery through clean visual hierarchy and prominent calls to action.',
      ],
      technologies: ['Figma', 'E-Commerce UI/UX', 'Auto Layout', 'Components', 'Responsive Design', 'Visual Hierarchy'],
      image: { src: '', alt: '', placeholder: 'Project screenshot not supplied' },
      github: '', prototype: '', demo: '',
    },
    {
      number: '04',
      title: 'Society Connect',
      category: 'Society Management Â· Frontend Development',
      description: '18 Aug â€“ 4 Sep 2026. A live society management web application with dedicated interfaces for residents, presidents, administrators, and complaints.',
      role: 'Frontend interface development',
      contributions: [
        'Developed responsive interfaces for resident, president, admin, and complaints areas.',
        'Built page layouts, navigation, and reusable React.js components.',
        'Added frontend UI interactions for common society-management workflows.',
        'Data handling is frontend/local and is not connected to a verified backend service.',
      ],
      technologies: ['React.js', 'Responsive Design', 'Frontend Development', 'UI Interactions'],
      image: { src: '', alt: '', placeholder: 'Live project preview' },
      github: '', prototype: '', demo: 'https://socity-taupe.vercel.app/',
      date: '18 Aug â€“ 4 Sep 2026',
    },
    {
      number: '05',
      title: 'FurniHome',
      category: 'Furniture Website Â· Frontend Development',
      description: '7 â€“ 18 Sep 2026. A live furniture landing and categories website with responsive layouts, user-facing navigation, and content-focused sections.',
      role: 'Frontend interface development',
      contributions: [
        'Built the furniture landing page and category pages.',
        'Created responsive layouts for browsing furniture content across screen sizes.',
        'Implemented user-facing navigation and structured content sections.',
      ],
      technologies: ['React.js', 'Responsive Design', 'Landing Pages', 'Category Pages'],
      image: { src: '', alt: '', placeholder: 'Live project preview' },
      github: '', prototype: '', demo: 'https://furnihome-theta.vercel.app/',
      date: '7 â€“ 18 Sep 2026',
    },
    {
      number: '06',
      title: 'HemoCell',
      category: 'Blood Donation Website Â· Frontend Development',
      description: '21 â€“ 30 Sep 2026. A live blood donation awareness website with dedicated home, donor, about, and contact pages.',
      role: 'Frontend interface development',
      contributions: [
        'Developed frontend pages for home, donor, about, and contact experiences.',
        'Created responsive layouts to support blood donation awareness and donor information.',
        'Added user-facing navigation and content sections for the donor journey.',
        'Data handling is frontend/local and is not connected to a verified backend service.',
      ],
      technologies: ['React.js', 'Responsive Design', 'Frontend Development', 'Content Design'],
      image: { src: '', alt: '', placeholder: 'Live project preview' },
      github: '', prototype: '', demo: 'https://blood-donate-lemon.vercel.app/',
      date: '21 â€“ 30 Sep 2026',
    },
  ],
  projects: liveProjects,
  skills: [
    { category: 'UI/UX Design', items: ['Figma', 'Wireframing', 'High-Fidelity Prototyping', 'Auto Layout', 'Component Libraries', 'Design Systems', 'UI Principles'] },
    { category: 'User Research & Project Skills', items: ['User Requirements', 'User Workflows', 'User Research', 'Agile Collaboration', 'Documentation', 'Team Collaboration', 'Accessibility', 'WCAG'] },
    { category: 'Frontend Development', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Redux'] },
    { category: 'Programming Languages', items: ['Python', 'JavaScript', 'TypeScript'] },
    { category: 'AI & LLM Integration', items: ['Generative AI', 'LLM APIs', 'OpenAI', 'Claude', 'Gemini', 'Prompt Engineering', 'Retrieval-Augmented Generation (RAG)'] },
    { category: 'Tools & Concepts', items: ['Git', 'GitHub', 'Visual Studio Code', 'Responsive Design', 'Version Control', 'Component Reusability'] },
  ],
  experience: [
    {
      period: 'June 2026 – Present',
      title: 'UI/UX & Frontend Developer Intern',
      organization: 'Innovate Systems Pvt. Ltd.',
      location: 'Bhilai, Chhattisgarh',
      type: 'experience',
      current: true,
      contributions: [
        'Built responsive user interfaces and modular web layouts using HTML5, CSS3, JavaScript, and TypeScript.',
        'Developed dynamic web application interactions using React and Redux for efficient global state management.',
        'Created reusable frontend components following modern UI/UX principles to maintain design consistency.',
        'Completed production-level frontend tasks while maintaining clean, documented, and maintainable code.',
        'Collaborated with cross-functional Agile teams using Git and GitHub for version control, code reviews, and feature rollouts.',
        'Worked on application performance improvements and cross-browser compatibility.',
      ],
    },
  ],
  education: [
    { period: '2023–2027', title: 'Bachelor of Technology in Computer Science Engineering', organization: 'O.P. Jindal University', location: 'Raigarh, Chhattisgarh', status: 'Pursuing' },
    { period: '2023', title: 'Class XII · CBSE', organization: 'Sri Sankara Vidyalaya', location: 'Bhilai, Chhattisgarh', status: '' },
    { period: '2021', title: 'Class X · CBSE', organization: 'Sri Sankara Vidyalaya', location: 'Bhilai, Chhattisgarh', status: '' },
  ],
}
