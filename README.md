<!-- ══════════════════════════════════════════════════════════════════ -->
<!--                     NASHID K  —  PORTFOLIO WEBSITE                 -->
<!-- ══════════════════════════════════════════════════════════════════ -->

# 🌐 Modern React Portfolio — Developer Showcase

<p align="center">
  <img src="https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react" alt="React" />
  &nbsp;
  <img src="https://img.shields.io/badge/Vite-7.x-646CFF?style=flat-square&logo=vite" alt="Vite" />
  &nbsp;
  <img src="https://img.shields.io/badge/TailwindCSS-3.x-38B2AC?style=flat-square&logo=tailwindcss" alt="Tailwind" />
  &nbsp;
  <img src="https://img.shields.io/badge/Animation-Framer%20Motion-pink?style=flat-square" alt="Framer Motion" />
</p>

<p align="center">
  <strong>My personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features a premium glassmorphic UI, dynamic project links, and an interactive chat widget.</strong>
</p>

---

## 📌 Project Overview
This website serves as my primary professional portfolio. It displays my skills, experience, and projects dynamically by linking directly to my production repositories.

### ✨ Key Features
*   **Apple-Inspired Glassmorphism:** Clean, modern aesthetics with smooth dark/light mode configurations.
*   **Framer Motion Animations:** Fluid scroll reveals, spring transitions, and interactive card hover overlays.
*   **Dynamic Repository Integrations:** Projects link directly to active codebase repositories (e.g. Axiom, PrepHub, Aura).
*   **Fully Responsive:** Fluid layouts designed to work seamlessly across mobile, tablet, and desktop viewports.

---

## 📂 Project Structure

```text
src/
├── assets/       # Static logo and icon vectors
├── components/   # UI Layout panels (Navbar, Hero, Experience, Skills, Projects, Contact)
│   └── ui/       # Custom reusable primitive components (Spotlight cards, buttons)
├── data.js       # Centralized skills, experience, and project data definitions
├── index.css     # Global style directives and Tailwind classes
└── main.jsx      # Vite React boot file
```

---

## ⚙️ Local Development Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Nashid-k/modern-react-portfolio.git
   cd modern-react-portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

---

## 🛡️ Best Practices & Quality Standards
*   **Component-Driven Development:** Reusable components separated from data models.
*   **Asset Optimization:** Icons imported dynamically to reduce build bundle payloads.
*   **Standard Git Flow:** Structured commit logs.
