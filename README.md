# Daily Focus Planner (MVP)

A paper/e-ink styled productivity app built with Next.js, React, TypeScript, Tailwind, shadcn-style UI primitives, Firebase Auth, and Cloud Firestore helpers.

## Implemented MVP capabilities

- **Day View**
  - Quick capture with lightweight natural language parsing (`today`, `tomorrow`, `45m`, `p1`, `#tag`, `@project`)
  - Inbox and Today-Unscheduled panels
  - Drag task cards into the day agenda to create time blocks
  - Resize blocks in 15-minute increments
  - Active-task controls, focus timer controls, and day-close entry point
- **Week View**
  - Planning-only weekly board
  - Drag tasks across days
  - Daily workload totals
- **Focus Mode**
  - 25/5 Pomodoro, 50/10 Pomodoro, and free focus mode
  - Pause and complete session
  - Enforces exactly one active task before starting timer
- **Workflows**
  - Day Open modal with carried-over tasks and planned minutes
  - Day Close modal with per-task summary, totals, and CSV export
  - Inactivity detection + classification prompt

## Folder structure

- `app/(planner)/page.tsx` — Day view.
- `app/(planner)/week/page.tsx` — Week planning-only view.
- `app/focus/page.tsx` — Focus mode page.
- `components/planner/*` — Planner and focus UI components.
- `components/modals/*` — Day open/close and inactivity workflows.
- `components/ui/*` — shadcn-inspired base components.
- `lib/firebase/*` — Firebase Auth/Firestore integration.
- `lib/schema/*` — Firestore collection constants and types.
- `lib/store/usePlannerStore.ts` — active task + timer + planner state.
- `lib/utils/*` — quick-capture parsing, inactivity hook, CSV export.

## Firestore collections

- `users`
- `tasks`
- `focusSessions`
- `activityLogs`
- `dailySummaries`
- `dailyTaskSnapshots`

## Run

```bash
npm install
npm run dev
```

Set Firebase env vars in `.env.local`:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
