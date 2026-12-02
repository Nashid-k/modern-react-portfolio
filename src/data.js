import { Github, Linkedin, Mail } from 'lucide-react';

export const personalInfo = {
  name: 'NASHID K',
  title: 'Software Engineer (Full Stack)',
  location: 'Kerala, India',
  email: 'nashidk1999@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nashid-mern',
  github: 'https://github.com/Nashid-k',
  portfolio: 'https://portfolio-3py8.vercel.app',
  totalExperience: 'Nearly 3 years (December 2023–Present; as of December 2026)',
  status: 'Open to full-stack and backend Software Engineer roles.',
  socials: [
    { icon: Mail, link: 'mailto:nashidk1999@gmail.com', label: 'Email' },
    { icon: Linkedin, link: 'https://www.linkedin.com/in/nashid-mern', label: 'LinkedIn' },
    { icon: Github, link: 'https://github.com/Nashid-k', label: 'GitHub' },
  ],
};

export const summary = 'Software Engineer with nearly 3 years of combined experience as of December 2026, focused on JavaScript and TypeScript web applications. Public projects show work across React interfaces, Node.js APIs, data-backed product workflows, realtime features, and AI service integrations.';

export const skills = {
  Frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'JWT', 'OAuth 2.0', 'WebSockets'],
  'Data & realtime': ['MongoDB', 'Mongoose', 'Redis', 'BullMQ', 'Qdrant', 'Socket.IO', 'Yjs'],
  'AI integrations': ['Gemini', 'Groq', 'OpenAI SDK'],
  'Tools & delivery': ['Git', 'GitHub Actions', 'Vitest', 'Jest', 'Vercel', 'Render'],
};

export const experience = [
  {
    role: 'Software Engineer / Full Stack Developer',
    company: 'Dexpro Innovations',
    period: 'January 2026–Present',
    points: [],
  },
  {
    role: 'Full Stack Developer',
    company: 'Packapeer Pvt. Ltd.',
    period: 'December 2024–December 2025',
    points: [
      'Worked on React, Node.js, Express, and MongoDB application features.',
      'Contributed to e-commerce workflows and integrations including Razorpay, Google OAuth, email OTP, reviews, and administration tools.',
    ],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Independent projects',
    period: 'December 2023–December 2024',
    points: [
      'Built independent web application features with React, Node.js, Express, and MongoDB.',
      'Worked on API integrations, responsive interfaces, debugging, and Git-based delivery.',
    ],
  },
];

export const projects = [
  {
    title: 'Axiom Learning Platform',
    tech: 'Next.js, React, TypeScript, MongoDB, Redis',
    preview: '/project-axiom.jpg',
    github: 'https://github.com/Nashid-k/axiom-e-learning',
    description: [
      'Feature-oriented learning application with study paths, guided practice, learner progress, and search modules.',
      'Repository includes spaced-repetition and weakness-analysis foundations alongside shared platform services.',
    ],
  },
  {
    title: 'PrepHub Collaborative Coding Workspace',
    tech: 'React, Node.js, Express, Monaco, Yjs, WebSockets',
    preview: '/project-prephub.jpg',
    github: 'https://github.com/Nashid-k/prephub-dev-frontend',
    description: [
      'Learning and coding workflows backed by an Express API, with collaborative editing integrations using Yjs and WebSockets.',
      'Includes AI service integrations and Redis/BullMQ indexing components; the separate code runner is an experimental proof of concept.',
    ],
  },
  {
    title: 'Aura Habit & Personal Growth App',
    tech: 'React, Node.js, Express, MongoDB, Redis, BullMQ',
    preview: '/project-aura.jpg',
    github: 'https://github.com/Nashid-k/aura-frontend',
    description: [
      'Habit, activity log, mood, journaling, identity, and progress features across a React frontend and Express API.',
      'Includes Groq-backed insight workflows and background worker components using BullMQ and Redis.',
    ],
  },
  {
    title: 'Streamly Media Discovery & Player',
    tech: 'React, TypeScript, Vite, HLS, NestJS, TMDB API',
    preview: '/project-streamly.jpg',
    github: 'https://github.com/Nashid-k/streamly-frontend',
    description: [
      'React application with media discovery, a custom HLS playback experience, subtitle handling, and player-side stream utilities.',
      'Companion NestJS API aggregates catalogue data through provider adapters and uses caching and request throttling.',
    ],
  },
  {
    title: 'CartNest E-commerce Application',
    tech: 'Node.js, Express, MongoDB, EJS, Razorpay, Google OAuth',
    preview: '/project-commerce.jpg',
    github: 'https://github.com/Nashid-k/CartNest',
    description: [
      'Server-rendered e-commerce application with customer shopping flows and an administration area.',
      'Project includes authentication, checkout and payment-provider integration, coupons, wallet features, and reporting workflows.',
    ],
  },
  {
    title: 'BlogHub Publishing Platform',
    tech: 'JavaScript, React, Express, MongoDB, JWT',
    preview: '/project-bloghub.jpg',
    github: 'https://github.com/Nashid-k/bloghub-frontend',
    description: [
      'Publishing workflow with story discovery, author-owned edits, private drafts, profiles, and reading views.',
      'Backend includes paginated discovery and persistent likes, bookmarks, and discussion features.',
    ],
  },
];

export const education = [
  {
    degree: 'Higher Secondary / Plus Two',
    institution: '',
    details: [],
  },
];

export const strengths = [
  'Full-stack product development',
  'API and third-party service integration',
  'Debugging and iterative delivery',
];
