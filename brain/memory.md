# MindRecover AI Brain

Last updated: 2026-06-10T12:58:59.272Z

## What this website does

- Supports addiction recovery, anxiety, depression, panic, burnout, stress, loneliness, and harmful routines
- Provides onboarding, AI intake, adaptive recovery planning, analytics, AI chat, privacy controls, and emergency support
- Uses Next.js App Router, TypeScript, Tailwind, Framer Motion, Firebase, and OpenAI scaffolding

## Current capabilities

- Authentication pages and secure account flows
- Animated onboarding and adaptive intake experience
- Global AI recovery coach chat interface
- Dashboard analytics, charts, and streak tracking
- AI API routes for plan generation, chat, and plan adaptation
- Emergency support and crisis escalation UX
- Voice input scaffolding for intake and chat
- PWA service worker and installable app foundation

## Main routes

- /
- /about
- /analytics
- /brain
- /chat
- /contact
- /dashboard
- /emergency
- /forgot-password
- /login
- /notifications
- /onboarding
- /plan
- /privacy
- /settings
- /settings/data
- /signup
- components/recovery-dashboard/app

## API routes

- /api/ai/adapt-plan
- /api/ai/chat
- /api/ai/generate-plan
- /api/brain

## Firestore collections

- users
- recovery_plans
- behavior_logs
- progress_tracking
- ai_analysis
- mood_tracking
- notifications
- routines
- chat_history

## Environment variables

- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
- NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
- NEXT_PUBLIC_FIREBASE_APP_ID
- FIREBASE_PROJECT_ID
- FIREBASE_CLIENT_EMAIL
- FIREBASE_PRIVATE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL

## Latest changes

- updated: app/api/ai/chat/route.ts
- updated: components/app/app-shell.tsx
- updated: components/chat/chat-view.tsx
- added: components/recovery-dashboard/.gitignore
- added: components/recovery-dashboard/app/globals.css
- added: components/recovery-dashboard/app/layout.tsx
- added: components/recovery-dashboard/app/page.tsx
- added: components/recovery-dashboard/components/metric-cards.tsx
- added: components/recovery-dashboard/components/mood-chart.tsx
- added: components/recovery-dashboard/components/quick-log-dialog.tsx
- added: components/recovery-dashboard/components/streak-card.tsx
- added: components/recovery-dashboard/components/theme-provider.tsx
- added: components/recovery-dashboard/components/ui/accordion.tsx
- added: components/recovery-dashboard/components/ui/alert-dialog.tsx
- added: components/recovery-dashboard/components/ui/alert.tsx
- added: components/recovery-dashboard/components/ui/aspect-ratio.tsx
- added: components/recovery-dashboard/components/ui/avatar.tsx
- added: components/recovery-dashboard/components/ui/badge.tsx
- added: components/recovery-dashboard/components/ui/breadcrumb.tsx
- added: components/recovery-dashboard/components/ui/button-group.tsx
- added: components/recovery-dashboard/components/ui/button.tsx
- added: components/recovery-dashboard/components/ui/calendar.tsx
- added: components/recovery-dashboard/components/ui/card.tsx
- added: components/recovery-dashboard/components/ui/carousel.tsx
- added: components/recovery-dashboard/components/ui/chart.tsx
- added: components/recovery-dashboard/components/ui/checkbox.tsx
- added: components/recovery-dashboard/components/ui/collapsible.tsx
- added: components/recovery-dashboard/components/ui/command.tsx
- added: components/recovery-dashboard/components/ui/context-menu.tsx
- added: components/recovery-dashboard/components/ui/dialog.tsx
- added: components/recovery-dashboard/components/ui/drawer.tsx
- added: components/recovery-dashboard/components/ui/dropdown-menu.tsx
- added: components/recovery-dashboard/components/ui/empty.tsx
- added: components/recovery-dashboard/components/ui/field.tsx
- added: components/recovery-dashboard/components/ui/form.tsx
- added: components/recovery-dashboard/components/ui/hover-card.tsx
- added: components/recovery-dashboard/components/ui/input-group.tsx
- added: components/recovery-dashboard/components/ui/input-otp.tsx
- added: components/recovery-dashboard/components/ui/input.tsx
- added: components/recovery-dashboard/components/ui/item.tsx
- added: components/recovery-dashboard/components/ui/kbd.tsx
- added: components/recovery-dashboard/components/ui/label.tsx
- added: components/recovery-dashboard/components/ui/menubar.tsx
- added: components/recovery-dashboard/components/ui/navigation-menu.tsx
- added: components/recovery-dashboard/components/ui/pagination.tsx
- added: components/recovery-dashboard/components/ui/popover.tsx
- added: components/recovery-dashboard/components/ui/progress.tsx
- added: components/recovery-dashboard/components/ui/radio-group.tsx
- added: components/recovery-dashboard/components/ui/resizable.tsx
- added: components/recovery-dashboard/components/ui/scroll-area.tsx
- added: components/recovery-dashboard/components/ui/select.tsx
- added: components/recovery-dashboard/components/ui/separator.tsx
- added: components/recovery-dashboard/components/ui/sheet.tsx
- added: components/recovery-dashboard/components/ui/sidebar.tsx
- added: components/recovery-dashboard/components/ui/skeleton.tsx
- added: components/recovery-dashboard/components/ui/slider.tsx
- added: components/recovery-dashboard/components/ui/sonner.tsx
- added: components/recovery-dashboard/components/ui/spinner.tsx
- added: components/recovery-dashboard/components/ui/switch.tsx
- added: components/recovery-dashboard/components/ui/table.tsx
- added: components/recovery-dashboard/components/ui/tabs.tsx
- added: components/recovery-dashboard/components/ui/textarea.tsx
- added: components/recovery-dashboard/components/ui/toast.tsx
- added: components/recovery-dashboard/components/ui/toaster.tsx
- added: components/recovery-dashboard/components/ui/toggle-group.tsx
- added: components/recovery-dashboard/components/ui/toggle.tsx
- added: components/recovery-dashboard/components/ui/tooltip.tsx
- added: components/recovery-dashboard/components/ui/use-mobile.tsx
- added: components/recovery-dashboard/components/ui/use-toast.ts
- added: components/recovery-dashboard/components.json
- added: components/recovery-dashboard/hooks/use-mobile.ts
- added: components/recovery-dashboard/hooks/use-toast.ts
- added: components/recovery-dashboard/lib/utils.ts
- added: components/recovery-dashboard/next-env.d.ts
- added: components/recovery-dashboard/next.config.mjs
- added: components/recovery-dashboard/package.json
- added: components/recovery-dashboard/pnpm-lock.yaml.bak
- added: components/recovery-dashboard/postcss.config.mjs
- added: components/recovery-dashboard/public/apple-icon.png
- added: components/recovery-dashboard/public/icon-dark-32x32.png
- added: components/recovery-dashboard/public/icon-light-32x32.png
- added: components/recovery-dashboard/public/icon.svg
- added: components/recovery-dashboard/public/placeholder-logo.png
- added: components/recovery-dashboard/public/placeholder-logo.svg
- added: components/recovery-dashboard/public/placeholder-user.jpg
- added: components/recovery-dashboard/public/placeholder.jpg
- added: components/recovery-dashboard/public/placeholder.svg
- added: components/recovery-dashboard/styles/globals.css
- added: components/recovery-dashboard/tsconfig.json
- updated: lib/constants.ts
- updated: lib/firebase/client.ts
- updated: lib/services/recovery-service.ts
- updated: hooks/use-auth.ts
