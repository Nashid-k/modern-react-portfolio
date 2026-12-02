# Modern React Portfolio

A React and Vite portfolio site with animated sections for profile, experience, skills, education, projects, and contact. Profile content is maintained in `src/data.js`; the chat widget uses that data as its factual context.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run build` to create a production bundle and `npm run lint` to run ESLint.

## Content notes

- Experience, education, and skills are kept to the career information supplied for the portfolio.
- Project descriptions summarize public repository implementation and do not claim employment, customer adoption, production readiness, or measured outcomes.
- Live-demo links are shown only when a deployment URL is configured in `src/data.js`.
- The chatbot must not invent work details or claim Docker expertise, Kubernetes experience, a bachelor's degree, or more than the stated experience.
