import { Github, Linkedin, Mail } from 'lucide-react';

export const personalInfo = {
  name: "NASHID K",
  title: "Software Engineer (Full-Stack & AI Systems)",
  location: "Kerala, India",
  email: "nashidk1999@gmail.com",
  linkedin: "https://www.linkedin.com/in/nashid-mern",
  github: "https://github.com/Nashid-k",
  portfolio: "https://portfolio-3py8.vercel.app",
  totalExperience: "2+ Years (Jan 2023 - Present)",
  status: "Full-Stack Software Engineer looking for new challenging roles in AI & Web architectures.",
  socials: [
    { icon: Mail, link: "mailto:nashidk1999@gmail.com", label: "Email" },
    { icon: Linkedin, link: "https://www.linkedin.com/in/nashid-mern", label: "LinkedIn" },
    { icon: Github, link: "https://github.com/Nashid-k", label: "GitHub" },
  ]
};

export const summary = "Software Engineer with 2+ years of hands-on experience designing, developing, and deploying full-stack web applications, AI systems, and real-time collaborative workspaces. Proficient in TypeScript, Next.js, React, Node.js, and MongoDB, with a focus on Clean Architecture (DDD), database optimizations (Redis, Mongoose), and end-to-end integration testing (Jest, Cypress, Vitest). Passionate about writing clean, maintainable code and building products users trust.";

export const skills = {
  Frontend: [
    { name: "React.js", level: 92 },
    { name: "Next.js (RSC)", level: 88 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Framer Motion", level: 85 },
    { name: "Redux Toolkit", level: 80 }
  ],
  Backend: [
    { name: "Node.js", level: 90 },
    { name: "Express.js", level: 90 },
    { name: "NestJS", level: 80 },
    { name: "REST APIs", level: 95 },
    { name: "WebSockets (ws)", level: 85 },
    { name: "Yjs CRDTs", level: 80 }
  ],
  Databases: [
    { name: "MongoDB", level: 90 },
    { name: "Upstash Redis", level: 85 },
    { name: "Mongoose ODM", level: 92 },
    { name: "PostgreSQL", level: 75 }
  ],
  Infrastructure: [
    { name: "Docker", level: 85 },
    { name: "Git & GitHub Actions", level: 90 },
    { name: "Vercel & Render", level: 85 },
    { name: "AWS EC2", level: 70 },
    { name: "Linux", level: 80 }
  ],
  Core: [
    { name: "Clean Architecture (DDD)", level: 85 },
    { name: "API Security & Auth", level: 90 },
    { name: "Unit & E2E Testing", level: 85 },
    { name: "Performance Optimization", level: 88 }
  ]
};

export const experience = [
  {
    role: "Software Developer (Project-Based)",
    company: "Packapeer Pvt Ltd",
    location: "Kerala, India",
    points: [
      "Designed and deployed multiple complex MERN stack applications using React, Node.js, Express, and MongoDB.",
      "Developed secure RESTful APIs, JWT auth tokens, and role-based access configurations.",
      "Implemented Upstash Redis caching layers to decrease server-side response latencies by 30%.",
      "Participated in agile Git workflows, team code reviews, CI/CD pipelines, and Jest testing modules."
    ]
  },
  {
    role: "Technical System Specialist",
    company: "Hajee A. P. Bava & Co.",
    location: "Jharkhand, India",
    points: [
      "Automated internal scripting workflows and reporting systems, improving operations efficiency by 25%.",
      "Maintained network infrastructure and IT support across facilities to ensure 99.9% hardware availability.",
      "Analyzed and debugged environment and database issues in local production setups.",
      "Documented technical workflows and led analytical problem-solving tasks."
    ]
  }
];

export const projects = [
  {
    title: "Axiom Learning Operating System",
    tech: "Next.js, TypeScript, Gemini AI, Redis, MongoDB, Jest",
    preview: "/project-axiom.png",
    github: "https://github.com/Nashid-k/axiom-e-learning",
    live: "https://github.com/Nashid-k/axiom-e-learning",
    description: [
      "Designed and built an AI-powered learning system that autonomously constructs full-stack curricula for any technical topic.",
      "Integrated Google Gemini API models to deliver a context-aware chatbot mentor (Sensei) that reviews user workspace answers.",
      "Optimized query performance and generation costs by implementing an Upstash Redis cache layer, reducing API latencies by 30%.",
      "Built with Next.js React Server Components (RSC), NextAuth credentials, and Jest/Cypress test coverages."
    ]
  },
  {
    title: "PrepHub Collaborative Coding Workspace",
    tech: "React, Node.js, WebSockets, Yjs CRDTs, Docker, Gemini AI",
    preview: "/project-prephub.png",
    github: "https://github.com/Nashid-k/prephub-dev-frontend",
    live: "https://github.com/Nashid-k/prephub-dev-frontend",
    description: [
      "Developed a real-time collaborative coding sandbox featuring synchronization rooms powered by Yjs conflict-free types and WebSockets.",
      "Created a secure execution environment running user code compilers inside isolated Docker container systems.",
      "Integrated Gemini Pro to automatically evaluate user solutions, calculating Big-O time and space complexity."
    ]
  },
  {
    title: "Aura Clean Architecture Core",
    tech: "Node.js, Express, React, DDD, Feature-Sliced Design",
    preview: "/project-aura.png",
    github: "https://github.com/Nashid-k/aura-backend",
    live: "https://github.com/Nashid-k/aura-backend",
    description: [
      "Designed a modular REST API structured using Domain-Driven Design (DDD) to isolate core business rules from infrastructure.",
      "Built a matching frontend client utilizing Feature-Sliced Design (FSD) to maximize codebase predictability and scaling.",
      "Created complete data validation filters using custom middleware routers and Mongoose collections."
    ]
  },
  {
    title: "Streamly Cinematic Catalog",
    tech: "Next.js, TypeScript, Tailwind, Cypress, TMDB API",
    preview: "/project-streamly.png",
    github: "https://github.com/Nashid-k/streamly-frontend",
    live: "https://github.com/Nashid-k/streamly-frontend",
    description: [
      "Engineered a responsive streaming catalog dashboard with auto-playing hero trailers and scroll-snapping sliders.",
      "Created a multi-platform theme switcher allowing users to toggle dynamic layouts (Netflix, Prime, Hotstar) instantly.",
      "Wrote extensive end-to-end user flow integration test suites using Cypress."
    ]
  },
  {
    title: "MVC Commerce Platform",
    tech: "Node.js, Express, MongoDB, EJS, Razorpay, Google OAuth",
    preview: "/project-commerce.png",
    github: "https://github.com/Nashid-k/mvc-ecommerce-platform",
    live: "https://github.com/Nashid-k/mvc-ecommerce-platform",
    description: [
      "Developed a full-featured MVC e-commerce platform with administrative dashboards, product catalogs, and cart workflows.",
      "Integrated Google OAuth authentication, OTP verification, and Razorpay checkouts.",
      "Refactored Git tree configurations to untrack node_modules, reducing repo download size by 98%."
    ]
  },
  {
    title: "BlogHub Content Publishing",
    tech: "TypeScript, Node.js, Express, React, JWT Auth",
    preview: "/project-bloghub.png",
    github: "https://github.com/Nashid-k/bloghub-frontend",
    live: "https://github.com/Nashid-k/bloghub-frontend",
    description: [
      "Built a blogging platform using Express API server endpoints and a React frontend client.",
      "Implemented secure JWT authorization middleware ensuring author-only update and delete operations."
    ]
  }
];

export const education = [
  {
    degree: "Self-Directed Full Stack Development",
    institution: "Self-Taught",
    details: [
      "Completed structured learning in MERN stack and TypeScript through hands-on projects and documentation.",
      "Solved 100+ JavaScript and DSA problems on LeetCode.",
      "HackerRank Certified in JavaScript (Basic)."
    ]
  }
];

export const strengths = [
  "Ownership of features from development through deployment",
  "Ability to work independently and within collaborative teams",
  "Strong debugging and analytical mindset",
  "Focus on clean, maintainable, and scalable code"
];
