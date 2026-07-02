# MindRecover AI

MindRecover AI is a premium AI-powered recovery and mental wellness web application built with Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Firebase, and OpenAI integration scaffolding.

## Included

- Landing page with premium SaaS-style UI
- Auth pages for email, Google, and anonymous mode flows
- Onboarding and adaptive intake experience
- Recovery dashboard, analytics, plan, chat, notifications, settings, privacy, emergency, and support pages
- Firebase client/admin scaffolding
- AI API routes for plan generation, chat, and adaptive recovery updates
- Firestore and Storage rules
- Firebase Functions starter
- PWA manifest

## Setup

1. Copy `.env.example` to `.env.local`
2. Fill Firebase and OpenAI environment variables
3. Install dependencies:

```bash
npm install
```

4. Start development:

```bash
npm run dev
```

## Project brain

MindRecover AI now includes a built-in project memory system:

```bash
npm run brain:update
```

This refreshes:

- `brain/project-brain.json`
- `brain/memory.md`

To keep it updating while you work:

```bash
npm run brain:watch
```

The app also includes a protected `/brain` page that shows:

- what the website does
- current capabilities
- routes and API routes
- recent file-level changes

## Go live

### Vercel

1. Push the project to GitHub
2. Import the repo into Vercel
3. Add the variables from `.env.example`
4. Deploy

`vercel.json` is included and runs `npm run brain:update && npm run build`.

### Firebase

1. Set your project in `.firebaserc`
2. Install Firebase CLI
3. Deploy Hosting / Functions / Firestore / Storage rules

Example:

```bash
firebase deploy
```

## Deployment targets

- Vercel for the Next.js app
- Firebase Authentication, Firestore, Storage, and optional Functions
- Firebase Hosting optional if you prefer Firebase-first deployment

## Important safety note

This product must not claim to diagnose, prescribe, or replace licensed mental health, medical, or crisis care. High-risk signals should always escalate to human support.
