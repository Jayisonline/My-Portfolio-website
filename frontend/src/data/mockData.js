export const mockProfile = {
  name: "Alex Morrison",
  title: "Senior Software Engineer",
  tagline: "I craft digital experiences that live at the intersection of design & engineering.",
  email: "alex@morrison.dev",
  location: "San Francisco, CA",
  bio: "With over 8 years of experience building scalable web applications, I specialize in creating performant, accessible, and beautifully crafted software. I believe great engineering is invisible — users should only see the magic.",
  avatarUrl: "",
  resumeUrl: "#",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    dribbble: "https://dribbble.com"
  },
  stats: [
    { label: "Years Experience", value: "8+" },
    { label: "Projects Delivered", value: "50+" },
    { label: "Companies Worked", value: "4" },
    { label: "Open Source Contributions", value: "120+" }
  ]
};

export const mockSkills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 92 },
  { name: "Node.js", level: 88 },
  { name: "Python", level: 85 },
  { name: "System Design", level: 90 },
  { name: "AWS / Cloud", level: 82 },
  { name: "GraphQL", level: 78 },
  { name: "Docker / K8s", level: 80 }
];

export const mockProjects = [
  {
    id: "1",
    title: "Nebula Analytics",
    description: "Real-time analytics dashboard processing 10M+ events daily with sub-second latency. Built with React, D3.js, and Go microservices.",
    tags: ["React", "Go", "D3.js", "Redis"],
    category: "Full Stack",
    link: "#",
    github: "#",
    featured: true,
    year: "2024"
  },
  {
    id: "2",
    title: "Quantum Design System",
    description: "Component library serving 200+ developers across 12 teams. Includes automated accessibility testing and visual regression CI.",
    tags: ["TypeScript", "Storybook", "Testing Library"],
    category: "Frontend",
    link: "#",
    github: "#",
    featured: true,
    year: "2024"
  },
  {
    id: "3",
    title: "Flux Orchestrator",
    description: "Event-driven microservices platform handling 50K concurrent connections. Implemented CQRS pattern with EventStore.",
    tags: ["Node.js", "Kafka", "PostgreSQL", "Docker"],
    category: "Backend",
    link: "#",
    github: "#",
    featured: true,
    year: "2023"
  },
  {
    id: "4",
    title: "Neural Search Engine",
    description: "AI-powered search with vector embeddings. Reduced search latency by 60% and improved relevance scores by 40%.",
    tags: ["Python", "FastAPI", "Pinecone", "OpenAI"],
    category: "AI/ML",
    link: "#",
    github: "#",
    featured: false,
    year: "2023"
  },
  {
    id: "5",
    title: "CloudSync Platform",
    description: "Multi-cloud deployment orchestration tool. Manages infrastructure across AWS, GCP, and Azure with unified API.",
    tags: ["Go", "Terraform", "AWS", "Kubernetes"],
    category: "DevOps",
    link: "#",
    github: "#",
    featured: false,
    year: "2022"
  },
  {
    id: "6",
    title: "Pixel Motion",
    description: "Creative animation framework for React. GPU-accelerated with spring physics and gesture support.",
    tags: ["React", "WebGL", "WASM", "TypeScript"],
    category: "Frontend",
    link: "#",
    github: "#",
    featured: false,
    year: "2022"
  }
];

export const mockExperience = [
  {
    id: "1",
    company: "Stripe",
    role: "Senior Software Engineer",
    period: "2022 — Present",
    description: "Leading frontend architecture for the Payments Dashboard. Spearheaded migration to React Server Components, reducing initial load time by 45%. Mentoring team of 6 engineers.",
    technologies: ["React", "TypeScript", "Ruby", "GraphQL"]
  },
  {
    id: "2",
    company: "Vercel",
    role: "Software Engineer II",
    period: "2020 — 2022",
    description: "Core contributor to the deployment infrastructure. Built the Edge Functions runtime and improved build times by 3x. Collaborated with the Next.js team on framework optimizations.",
    technologies: ["Next.js", "Go", "Rust", "AWS"]
  },
  {
    id: "3",
    company: "Figma",
    role: "Frontend Engineer",
    period: "2018 — 2020",
    description: "Built collaborative editing features using CRDTs. Implemented real-time cursor tracking and selection sync for the design canvas. Optimized WebSocket connections reducing bandwidth by 35%.",
    technologies: ["TypeScript", "WebSocket", "Canvas API", "C++"]
  },
  {
    id: "4",
    company: "Airbnb",
    role: "Junior Software Engineer",
    period: "2016 — 2018",
    description: "Developed search and discovery features serving millions of users. Built A/B testing framework and contributed to the internal design system.",
    technologies: ["React", "Java", "Elasticsearch", "Redis"]
  }
];

export const mockArticles = [
  {
    id: "1",
    title: "The Architecture of Real-Time Collaborative Editing",
    excerpt: "Deep dive into CRDTs, operational transforms, and how modern apps handle concurrent edits at scale.",
    date: "March 2025",
    readTime: "12 min read",
    tags: ["Architecture", "Real-Time"],
    link: "#"
  },
  {
    id: "2",
    title: "Why I Stopped Using useEffect for Data Fetching",
    excerpt: "Exploring React Server Components, Suspense, and the future of data loading patterns in React applications.",
    date: "January 2025",
    readTime: "8 min read",
    tags: ["React", "Performance"],
    link: "#"
  },
  {
    id: "3",
    title: "Building Design Systems That Scale",
    excerpt: "Lessons learned from building a component library used by 200+ developers. Token-based theming, automated testing, and governance.",
    date: "November 2024",
    readTime: "15 min read",
    tags: ["Design Systems", "DX"],
    link: "#"
  },
  {
    id: "4",
    title: "Edge Computing: The Next Frontier",
    excerpt: "How edge functions are changing the way we think about server-side rendering and API design.",
    date: "August 2024",
    readTime: "10 min read",
    tags: ["Edge", "Infrastructure"],
    link: "#"
  }
];

export const mockNavLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" }
];
