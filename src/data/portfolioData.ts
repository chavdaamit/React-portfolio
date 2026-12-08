export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Full Stack & Backend' | 'Frontend';
  tags: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  icon: string;
  tag?: string;
}

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'database' | 'tools';
  name: string;
  subtitle: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: 'Education' | 'Practical Projects' | 'Hackathon' | 'Certification';
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export const portfolioData = {
  personal: {
    name: 'Amit Chavda',
    title: 'Full Stack Developer',
    careerLevel: 'Fresher / Entry-Level Developer',
    focus: 'React.js, Redux, Node.js, Express.js, MongoDB & REST APIs',
    email: 'adchavda7777@gmail.com',
    phone: '+91 7984656852',
    rawPhone: '7984656852',
    location: 'Bhavnagar, Gujarat, India',
    githubUsername: 'chavdaamit',
    githubUrl: 'https://github.com/chavdaamit',
    linkedinUrl: 'https://www.linkedin.com/in/amit1201/',
    whatsappUrl: 'https://wa.me/917984656852',
    avatarUrl: 'https://avatars.githubusercontent.com/u/215827427?v=4',
    resumePdfUrl: '/AMIT_CHAVDA_Resume.pdf',
    summary:
      'Entry-level Full Stack Developer based in Bhavnagar, Gujarat, focusing on React.js, Redux, Node.js, Express.js, MongoDB, Mongoose, and REST APIs. Passionate about building responsive websites and clean database-driven web applications.',
    typingRoles: [
      'Full Stack Developer',
      'MERN Stack Developer',
      'React.js & Redux Builder',
      'Node.js & REST API Developer',
    ],
    stats: [
      { label: 'Core Specialization', value: 'MERN Stack' },
      { label: 'Training Program', value: '2025–Present' },
      { label: 'Hackathon', value: 'Tech Wars 2026' },
      { label: 'Featured Projects', value: '6 Built' },
    ],
  },

  education: [
    {
      institution: 'Red & White Skill Education',
      course: 'Full Stack Web Development',
      location: 'Bhavnagar, Gujarat',
      period: '2025 – Present',
      status: 'Ongoing Training',
      description:
        'Hands-on coursework covering HTML5, CSS3, Bootstrap, JavaScript, React.js, Redux, Node.js, Express.js, MongoDB, Mongoose, REST APIs, and Git & GitHub workflows.',
    },
  ],

  experienceTimeline: [
    {
      id: 'rw-skill-education',
      period: '2025 – Present',
      type: 'Education',
      title: 'Full Stack Development Course',
      organization: 'Red & White Skill Education',
      location: 'Bhavnagar, Gujarat, India',
      description:
        'Completing practical Full Stack Development training focused on building responsive frontends, RESTful APIs, and database-backed applications.',
      highlights: [
        'Frontend development with HTML5, CSS3, Bootstrap, JavaScript, React.js, and Redux',
        'Backend & API engineering with Node.js, Express.js, JWT authentication, and REST APIs',
        'Database design and CRUD operations using MongoDB and Mongoose ODM',
      ],
    },
    {
      id: 'practical-projects',
      period: '2025 – Present',
      type: 'Practical Projects',
      title: 'Practical React.js & Node.js Project Development',
      organization: 'Coursework & Self-Driven Projects (GitHub)',
      location: 'Bhavnagar, Gujarat, India',
      description:
        'Built and published practical full stack, backend API, and responsive frontend projects on GitHub, with live frontend deployments on Netlify.',
      highlights: [
        'Created Food Ordering REST API, Secure JWT Auth System, and Event Management System with Node.js, Express.js & MongoDB',
        'Built an interactive React E-Commerce application with dynamic filtering and cart state',
        'Deployed responsive Bootstrap & CSS Grid sites (ASUS Laptop Clone & Archivanta Portal) on Netlify',
      ],
    },
    {
      id: 'tech-wars-2026',
      period: '2026',
      type: 'Hackathon',
      title: 'Tech Wars 2026 Hackathon',
      organization: 'Tech Wars',
      location: 'Gujarat, India',
      description:
        'Participated in a competitive coding hackathon, collaborating under time constraints to design and build functional software solutions.',
      highlights: [
        'Practiced rapid prototyping, debugging, and collaborative problem-solving',
        'Applied full stack architecture concepts in a fast-paced team environment',
      ],
    },
    {
      id: 'future-forward',
      period: '2025 – 2026',
      type: 'Certification',
      title: 'Future Forward Certificate',
      organization: 'Design + Development Initiative',
      location: 'Bhavnagar, Gujarat',
      description:
        'Earned certification recognizing practical proficiency in responsive web design, modern UI layout implementation, and backend integration.',
      highlights: [
        'Responsive layouts using semantic HTML5, CSS Grid, Flexbox, and Bootstrap',
        'Client-server data integration fundamentals',
      ],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      title: 'Tech Wars 2026 Hackathon',
      organization: 'Tech Wars',
      role: 'Hackathon Participant & Innovator',
      year: '2026',
      description:
        'Collaborated under pressure to design, architect, and deliver practical software solutions.',
    },
    {
      title: 'Future Forward Certificate',
      organization: 'Design + Development Initiative',
      role: 'Design & Full Stack Engineering',
      year: '2025–2026',
      description:
        'Certified proficiency in responsive web design, modern UI engineering, and backend integration.',
    },
  ],

  languages: [
    { name: 'English', proficiency: 'Professional Working' },
    { name: 'Hindi', proficiency: 'Native / Bilingual' },
    { name: 'Gujarati', proficiency: 'Native / Bilingual' },
  ],

  skillsCategories: [
    {
      id: 'frontend',
      name: 'Frontend',
      subtitle: 'UI & Client Layer',
      description: 'Building responsive, accessible interfaces and interactive React applications.',
      skills: [
        { name: 'HTML5', icon: 'html', tag: 'Semantic Markup' },
        { name: 'CSS3', icon: 'css', tag: 'Grid & Flexbox' },
        { name: 'Bootstrap', icon: 'bootstrap', tag: 'Responsive UI' },
        { name: 'JavaScript', icon: 'javascript', tag: 'ES6+ & DOM' },
        { name: 'React.js', icon: 'react', tag: 'Components & Hooks' },
        { name: 'Redux', icon: 'redux', tag: 'State Management' },
        { name: 'TypeScript', icon: 'typescript', tag: 'Typed JavaScript' },
      ],
    },
    {
      id: 'backend',
      name: 'Backend',
      subtitle: 'Server & APIs',
      description: 'Designing structured REST APIs, middleware routes, and secure auth flows.',
      skills: [
        { name: 'Node.js', icon: 'nodejs', tag: 'Server Runtime' },
        { name: 'Express.js', icon: 'express', tag: 'Web Framework' },
        { name: 'REST APIs', icon: 'api', tag: 'JSON Endpoints' },
        { name: 'JWT Authentication', icon: 'shield', tag: 'Token Auth' },
        { name: 'EJS Templating', icon: 'code', tag: 'Server Views' },
        { name: 'Bcrypt & Middleware', icon: 'lock', tag: 'Route Security' },
      ],
    },
    {
      id: 'database',
      name: 'Database',
      subtitle: 'Persistence & Hosting',
      description: 'Schema design, CRUD persistence, media storage, and cloud deployment.',
      skills: [
        { name: 'MongoDB', icon: 'mongodb', tag: 'NoSQL Database' },
        { name: 'Mongoose', icon: 'mongoose', tag: 'ODM & Schemas' },
        { name: 'Cloudinary', icon: 'cloud', tag: 'Media Storage' },
        { name: 'Render', icon: 'server', tag: 'Backend Hosting' },
        { name: 'Vercel & Netlify', icon: 'globe', tag: 'Web Deployment' },
      ],
    },
    {
      id: 'tools',
      name: 'Tools',
      subtitle: 'Development Workflow',
      description: 'Version control, API endpoint testing, and modern developer tooling.',
      skills: [
        { name: 'Git', icon: 'git', tag: 'Version Control' },
        { name: 'GitHub', icon: 'github', tag: 'Code Hosting' },
        { name: 'VS Code', icon: 'terminal', tag: 'Code Editor' },
        { name: 'Postman', icon: 'send', tag: 'API Testing' },
        { name: 'Cursor AI', icon: 'sparkles', tag: 'AI IDE' },
        { name: 'GitHub Copilot', icon: 'bot', tag: 'Code Assistant' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'food-ordering-api',
      title: 'Food Ordering REST API',
      category: 'Full Stack & Backend',
      featured: true,
      image: '/projects/food-ordering-api.svg',
      imageAlt: 'Food Ordering REST API endpoint tester and JSON order response preview',
      description:
        'RESTful backend architecture built for a food delivery and restaurant ecosystem. Includes JWT-based user authentication, role-based controls, restaurant directory, menu management, order placement, and CRUD operations.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'REST APIs', 'Postman'],
      githubUrl: 'https://github.com/chavdaamit/node.js/tree/main/food_order',
      highlights: [
        'User signup, login & token verification via JWT',
        'CRUD routes for restaurants, menu items, and orders',
        'Mongoose schema validation and relationship modeling',
        'Tested across endpoints with Postman',
      ],
    },
    {
      id: 'asus-laptop-clone',
      title: 'ASUS Laptop Website Clone',
      category: 'Frontend',
      featured: true,
      image: '/projects/asus-laptop-clone.svg',
      imageAlt: 'ASUS Laptop Website Clone responsive storefront interface preview',
      description:
        'Responsive showcase website clone for ASUS ROG & ZenBook laptops featuring structured product sections, specification grids, smooth navigation, and a mobile-first layout.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive Web Design'],
      liveUrl: 'https://jade-pavlova-8f316d.netlify.app/',
      githubUrl: 'https://github.com/chavdaamit/asus-laptop',
      highlights: [
        'Responsive layout adapting from mobile to desktop displays',
        'Product showcase sections and specification grid',
        'Interactive navigation bar and layout components',
        'Deployed live on Netlify',
      ],
    },
    {
      id: 'jwt-authentication',
      title: 'Secure JWT Authentication System',
      category: 'Full Stack & Backend',
      featured: true,
      image: '/projects/jwt-authentication.svg',
      imageAlt: 'Secure JWT Authentication System bcrypt and token verification pipeline preview',
      description:
        'Modular authentication and authorization service built with Node.js, Express.js, and MongoDB. Implements password hashing with bcrypt, JWT signing & verification, and route guard middleware.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt'],
      githubUrl: 'https://github.com/chavdaamit/node.js/tree/main/auth_login',
      highlights: [
        'Cryptographic password hashing using bcrypt',
        'Stateless token authentication with expiration handling',
        'Reusable authorization middleware for protected routes',
        'Structured error handling without leaking sensitive details',
      ],
    },
    {
      id: 'ecommerce-project',
      title: 'Full-Featured E-Commerce Platform',
      category: 'Full Stack & Backend',
      featured: true,
      image: '/projects/ecommerce-project.svg',
      imageAlt: 'Full-Featured E-Commerce Platform catalog and shopping cart UI preview',
      description:
        'Interactive online retail web application featuring catalog filtering, cart management, item quantity updates, and dynamic order total calculations.',
      tags: ['React.js', 'JavaScript', 'Bootstrap', 'REST APIs', 'State Management'],
      githubUrl: 'https://github.com/chavdaamit/E-commerce-project',
      highlights: [
        'Dynamic cart calculation with real-time item updates',
        'Product categorization and keyword search filtering',
        'Modular React component hierarchy',
        'Responsive shopping UI for mobile and desktop',
      ],
    },
    {
      id: 'html-css-exam-showcase',
      title: 'Responsive Web Portal Showcase',
      category: 'Frontend',
      featured: false,
      image: '/projects/web-portal-showcase.svg',
      imageAlt: 'Archivanta Responsive Web Portal CSS Grid showcase preview',
      description:
        'Multi-section responsive web portal (Archivanta) built to demonstrate structured CSS Grid layouts, Flexbox alignment, typography hierarchy, and mobile responsiveness.',
      tags: ['HTML5', 'CSS3', 'Bootstrap', 'Flexbox', 'CSS Grid', 'Netlify'],
      liveUrl: 'https://graceful-naiad-6cc6eb.netlify.app/',
      githubUrl: 'https://github.com/chavdaamit/html-css-exam',
      highlights: [
        'Semantic HTML5 structure for readability and accessibility',
        'Fluid CSS Grid and responsive media query breakpoints',
        'Deployed live on Netlify',
      ],
    },
    {
      id: 'event-management',
      title: 'Event Management Practical System',
      category: 'Full Stack & Backend',
      featured: false,
      image: '/projects/event-management.svg',
      imageAlt: 'Event Management Practical System schedule and attendee API preview',
      description:
        'Backend management system for scheduling events, tracking attendees, and managing registrations with MongoDB and Mongoose persistence.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
      githubUrl: 'https://github.com/chavdaamit/Event-management-practical',
      highlights: [
        'Event creation, editing, deletion, and attendee tracking',
        'Schema validation and registration status updates',
        'Structured RESTful API endpoints',
      ],
    },
  ] as Project[],
};
