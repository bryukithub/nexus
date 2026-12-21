# NEXUS

**Your personal operating system for learning, projects and life.**

NEXUS is an early student-first workspace MVP. Its purpose is to connect information to action and personal development — not just collect pages.

## Product principles

- **Connected, not siloed:** knowledge, goals, tasks and projects should reinforce each other.
- **Student-first:** students are the primary users; parents can collaborate through intentionally shared plans.
- **Private by default:** personal notes and materials are private unless explicitly shared.
- **Human-directed intelligence:** future AI features can suggest connections and next steps, while important decisions remain with the user.

## Current MVP

- Overview dashboard with task and project summaries
- Task creation, completion and search
- Project overview for Road to ITMO, NEXUS and Road to Apple
- Knowledge-space foundation
- Nexus Graph concept view
- Shared Space principles and collaboration foundation
- Responsive desktop and mobile layout

## Tech stack

- React 18
- TypeScript
- Vite
- Lucide icons
- CSS (responsive, component-oriented)

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.tsx       Main application and MVP interactions
  main.tsx      React entry point
  styles.css    Responsive visual system
index.html      Vite document
vite.config.ts Vite configuration
```

## Roadmap

1. Persist workspace data with a real database and user accounts.
2. Build the rich-text page editor and knowledge objects.
3. Turn the Nexus Graph into an interactive graph backed by real relationships.
4. Add projects, milestones and linked tasks.
5. Implement shared spaces, invitations, ownership and granular permissions.
6. Add context-aware AI suggestions with explicit user control.

## Security note

Never commit API keys, passwords, private user data, or production secrets. Use environment variables and a server-side secrets store when backend services are introduced.

---

NEXUS is an evolving product. The current repository is a frontend MVP foundation, not a production-ready multi-user service.