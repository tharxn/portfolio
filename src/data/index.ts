export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroData = {
  greeting: "Hello, I'm",
  name: "Tharun Kumar S",
  roles: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "UI/UX Designer",
    "Open Source Contributor",
  ],
  description:
    "Aspiring Software Engineer & AI Engineer passionate about building scalable applications, intelligent systems, and turn ideas into real-world applications.",
  cta: {
    primary: { label: "View My Work", href: "#projects" },
    secondary: { label: "Get In Touch", href: "#contact" },
  },
  socials: [
    { label: "GitHub", href: "https://github.com/tharxn" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/Tharun17" },
    { label: "LeetCode", href: "https://leetcode.com/tharxn17" },
  ],
};

// NOTE: Electrical & Electronics Engineering is only mentioned here (the
// intro paragraph, as "currently pursuing") and in educationData below.
// It's intentionally left out of hero roles/description and the
// highlights so it isn't repeated across the rest of the site.
export const aboutData = {
  intro:
    "I'm Tharun Kumar, a B.Tech student in Electrical and Electronics Engineering (With Specialization in Smart Grid and Electric Vehicles) at SASTRA Deemed University and an aspiring Software Engineer & AI Engineer. I'm passionate about building innovative, scalable solutions that solve real-world problems and create meaningful user experiences. Constantly learning, exploring new technologies, and creating software that is efficient, scalable, and user-focused.",
  highlights: [
    "Built production-ready full-stack applications with scalable backend architectures",
    "Gained real-world software development experience through internships and open-source contributions.",
    "Focused on Software Engineering, AI, and creating impactful real-world solutions",
  ],
};

export const educationData = [
  {
    id: 1,
    degree:
      "B.Tech in Electrical and Electronics Engineering (Smart Grid & Electric Vehicles)",
    institution: "SASTRA Deemed University",
    location: "Thanjavur, Tamil Nadu",
    period: "2023 – 2027",
    description: "",
  },
  {
    id: 2,
    degree: "Higher & Secondary Education (CBSE)",
    institution: "Montfort School",
    location: "Tiruchirappalli, Tamil Nadu",
    period: "2012 – 2023",
    description: "Class XII: 85.0% · Class X: 90%.",
  },
];

export const experienceData = [
  {
    id: 1,
    role: "Open Source Contributor",
    company: "GSSoC '26 (GirlScript Summer of Code)",
    location: "Remote",
    period: "Jun 2026 – Present",
    type: "Open Source",
    description: [
      "Contributing to open source projects as part of GirlScript Summer of Code 2026, resolving issues and submitting pull requests across web development repositories.",
      "Collaborating with mentors and fellow contributors to improve code quality, documentation, and project features.",
    ],
    tech: ["React", "JavaScript", "Git", "Open Source"],
  },
  {
    id: 2,
    role: "Full Stack Web Developer Intern",
    company: "Webstack Academy (WSA)",
    location: "Remote",
    period: "Sep 2025 – Nov 2025",
    type: "Internship",
    description: [
      "Developed a full-stack hotel room booking platform with dynamic UI and backend integration.",
      "Implemented RESTful APIs to handle user authentication and booking operations.",
      "Designed responsive frontend components to enhance user experience.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: 3,
    role: "Front-end Web Developer Intern",
    company: "Jime Developers",
    location: "Remote",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    description: [
      "Developed responsive and user-friendly e-commerce web interfaces.",
      "Improved UI/UX design for better usability and customer interaction.",
      "Gained practical experience in backend integration using PHP and Laravel.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "PHP", "Laravel"],
  },
];

export const projectsData = [
  {
    id: 5,
    number: "01",
    title: "Zeroth",
    tagline: "Personal AI assistant with voice and memory",
    description:
      "A full-stack personal AI assistant with streaming chat, real-time voice, and long-term memory. Uses Gemini Live and Groq with provider fallbacks, PostgreSQL for account-scoped conversations and personal records, and Redis for short-lived context and caching. Includes notes, to-dos, reminders, expense tracking, web search, and editable plans with PDF export, with Google OAuth and per-account usage limits.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Gemini Live",
      "Groq",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    live: "https://zerothh.vercel.app/",
    github: "https://github.com/tharxn/zeroth",
    year: "2026",
  },
  {
    id: 4,
    number: "02",
    title: "Veilo",
    tagline: "On-device privacy protection for AI chats",
    description:
      "A browser extension that checks AI chat prompts for personal information and developer secrets before submission, with selective placeholder redaction across ChatGPT, Claude, Gemini, and Copilot. Runs detection and image OCR locally using TypeScript rules and Tesseract.js, and warns about sensitive content in supported attachments without uploading data to a Veilo server.",
    tech: [
      "TypeScript",
      "Chrome Extensions",
      "Tesseract.js",
      "Next.js",
      "React",
      "Vite",
      "Vercel",
    ],
    live: "https://veilo-app.vercel.app/",
    github: "https://github.com/tharxn/Veilo",
    year: "2026",
  },
  {
    id: 1,
    number: "03",
    title: "Inquira",
    tagline: "Multi-document RAG research assistant",
    description:
      "A full-stack RAG application with four AI-powered features — document Q&A chat, summarization, research paper analysis, and ATS resume scoring. Uses Pinecone vector search and the Groq LLM API for accurate, source-grounded multi-document Q&A, with a microservice architecture separating the embedding pipeline (Sentence-Transformers on a Dockerized Hugging Face Space) from the FastAPI backend on Render.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "Groq LLM",
      "Pinecone",
      "Docker",
      "Render",
      "Vercel",
      "Hugging Face Spaces",
    ],
    live: "https://inquiraa.vercel.app",
    github: "https://github.com/tharxn/Inquira",
    year: "2026",
  },
  {
    id: 2,
    number: "04",
    title: "Clerca",
    tagline: "Personal productivity dashboard",
    description:
      "A full-stack productivity dashboard with JWT authentication and Google OAuth2, implementing refresh token rotation and automatic silent re-authentication across all secured Spring Boot REST API endpoints. Features per-user data scoping across Notes, Tasks, and Calendar modules with role-based access control.",
    tech: [
      "Next.js",
      "Spring Boot",
      "PostgreSQL",
      "Neon",
      "JWT",
      "Google OAuth2",
      "Vercel",
      "Render",
    ],
    live: "https://clerca.vercel.app",
    github: "https://github.com/tharxn/Clerca",
    year: "2026",
  },
];

export const skillsData = [
  {
    category: "Languages",
    icon: "⬡",
    skills: [
      { name: "Python", level: 88 },
      { name: "Java", level: 80 },
      { name: "C++", level: 85 },
      { name: "C", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 88 },
    ],
  },
  {
    category: "Frameworks & Libraries",
    icon: "⬡",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "Spring Boot", level: 75 },
      { name: "FastAPI", level: 78 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Django", level: 55 },
    ],
  },
  {
    category: "Database",
    icon: "⬡",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 80 },
      { name: "H2 Database", level: 60 },
      { name: "Pinecone", level: 70 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "⬡",
    skills: [
      { name: "GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "Vercel", level: 85 },
      { name: "Render", level: 80 },
      { name: "Firebase", level: 75 },
      { name: "Postman", level: 80 },
      { name: "Hugging Face", level: 70 },
      { name: "Figma", level: 65 },
    ],
  },
];

// Sliding "Tools & Technologies" strip on the Skills section.
// Programming languages are intentionally excluded here (they're already
// covered in the Skills bubbles above) — this strip is just frameworks,
// libraries, databases, and dev tools/platforms.
//
// `invert: true` marks icons whose devicon SVG is solid black on a
// transparent background (Vercel, Express, Next.js, GitHub) — those are
// invisible against this site's black background unless inverted to
// white. Skills.tsx reads this flag to apply a different filter to just
// those icons instead of the standard dimmed style used for colorful ones.
//
// Neon is added here only (per request) — it does not appear in the
// skillsData bubbles above, just this sliding strip.
export const toolsData = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    invert: true,
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    invert: true,
  },
  {
    name: "Spring Boot",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  {
    name: "FastAPI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "Tailwind",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  { name: "Neon", icon: "https://cdn.simpleicons.org/neon" },
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    invert: true,
  },
  {
    name: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    invert: true,
  },
  { name: "Render", icon: "https://cdn.simpleicons.org/render/00979D" },
  {
    name: "Postman",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  },
  {
    name: "Hugging Face",
    icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
  },
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
  { name: "Cloudinary", icon: "https://cdn.simpleicons.org/cloudinary/3448C5" },
  {
    name: "Groq",
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='12' fill='%23F55036'/%3E%3Cpath d='M13.5 4L7 13h5.5L10 20l7-9h-5.5z' fill='white'/%3E%3C/svg%3E",
  },
  {
  name: "Pinecone",
  icon: "https://api.iconify.design/logos:pinecone-icon.svg",
},
];

export const contactData = {
  email: "tharxn17@gmail.com",
  phone: "+91 7358860822",
  location: "Trichy, Tamil Nadu",
};
