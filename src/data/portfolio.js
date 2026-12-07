/**
 * Personal portfolio content and configuration.
 * Edit the values below to update your name, bio, skills, projects, and links across the site.
 */

export const SITE_META = {
  brandMark: 'KAA',
  brandName: 'Kazi Altamas Ali',
  intro: "HELLO, I'M",
  name: 'Kazi Altamas Ali',
  tagline: 'Computer Science Student | Aspiring Software Developer | Problem Solver',
  description:
    "I'm a Computer Science Engineering student passionate about software development, problem-solving and building practical applications. I enjoy exploring new technologies and continuously improving my development skills.",
  // Neutral academic/builder status (does not claim employment availability)
  status: {
    show: true,
    label: 'Computer Science Engineering · Building & Exploring',
  },
  // Place your PDF in /public/resume.pdf or update this path/URL
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Resume.pdf',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/kazialtamasali',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kazi-altamas-ali/',
  },
]

export const ABOUT_DATA = {
  eyebrow: '01 / ABOUT',
  title: 'About Me',
  paragraphs: [
    "I'm a Computer Science undergraduate at Techno International New Town, Kolkata, graduating in 2027. I'm interested in software development, machine learning, data-driven applications and problem-solving. I enjoy building practical projects and exploring technologies that solve real-world problems.",
  ],
  educationTitle: 'Education',
  education: [
    {
      label: 'Degree',
      value: 'B.Tech Computer Science & Engineering',
    },
    {
      label: 'Institution',
      value: 'Techno International New Town, Kolkata',
    },
    {
      label: 'Duration',
      value: '2023–2027 (Expected)',
    },
  ],
  achievementsTitle: 'Achievements',
  achievements: [
    'Selected to represent college at Smart India Hackathon.',
    'Participated in an internal college-level hackathon.',
    'Actively solving DSA problems on LeetCode and Coding Ninjas.',
  ],
}

export const SKILLS_DATA = {
  eyebrow: '02 / SKILLS',
  title: 'Skills & Technologies',
  subtitle:
    'Core languages, frameworks, and tools used across software development and machine learning projects.',
  categories: [
    {
      id: 'programming-languages',
      title: 'Programming Languages',
      icon: 'code',
      items: ['Python', 'C++', 'Java', 'SQL'],
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      icon: 'brain',
      items: ['XGBoost', 'LSTM'],
    },
    {
      id: 'backend-databases',
      title: 'Backend & Databases',
      icon: 'server',
      items: ['FastAPI', 'Node.js', 'Express', 'PostgreSQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'layout',
      items: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      id: 'styling',
      title: 'Styling',
      icon: 'palette',
      items: ['Tailwind CSS', 'Bootstrap'],
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      icon: 'binary',
      items: ['Data Structures and Algorithms'],
    },
    {
      id: 'tools',
      title: 'Tools',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'Visual Studio Code'],
    },
  ],
}

export const PROJECTS_DATA = {
  eyebrow: '03 / PROJECTS',
  title: 'Projects',
  subtitle:
    'Selected software development, machine learning, and frontend projects.',
  items: [
    {
      id: 'taskflow',
      index: '01',
      status: 'Completed',
      title: 'TaskFlow – AI-Assisted Task Management Web App',
      description:
        'A lightweight task management application featuring dark mode, task filtering, drag-and-drop organization and a Gemini-powered productivity assistant. Includes local browser storage and server-side API key handling.',
      technologies: [
        'HTML5',
        'CSS3',
        'Vanilla JavaScript',
        'Node.js',
        'Google Gemini API',
        'Google Apps Script',
        'localStorage',
        'SheetJS',
      ],
      githubUrl: 'https://github.com/kazialtamasali/TaskFlow',
      liveUrl: 'https://task-flow-kazi68.vercel.app/',
    },
    {
      id: 'agrosense',
      index: '02',
      status: 'In Progress',
      title: 'AgroSense – Intelligent Pre-Harvest Advisory Platform',
      note: 'Ongoing Team Project · Smart India Hackathon',
      description:
        'An ongoing AI-powered agricultural team project for Smart India Hackathon focused on crop yield prediction, demand forecasting, weather insights and smart farming advisories. Contributing to the machine learning components using XGBoost for crop yield prediction and LSTM for demand forecasting, along with backend and frontend development.',
      technologies: [
        'Python',
        'XGBoost',
        'LSTM',
        'FastAPI',
        'PostgreSQL',
        'React',
        'Tailwind CSS',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'netflix-clone',
      index: '03',
      status: 'In Progress',
      title: 'Netflix Clone',
      description:
        'An ongoing responsive frontend clone of the Netflix interface, being built to practise frontend development and responsive UI design.',
      technologies: ['HTML5', 'CSS3', 'Bootstrap'],
      githubUrl: '',
      liveUrl: '',
    },
  ],
}

export const CONTACT_DATA = {
  eyebrow: '04 / CONTACT',
  title: "Let's Connect",
  description:
    "Whether you'd like to discuss a project idea, collaborate on software, or simply connect, feel free to reach out directly.",
  email: 'your.email@example.com',
}
