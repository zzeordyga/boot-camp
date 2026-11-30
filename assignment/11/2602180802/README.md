# Case 11 — Task Management App (Next.js)

Aplikasi manajemen tugas: Next.js (App Router) + TypeScript, Context API, custom hook `useLocalStorage`,
Firebase Firestore (real-time `onSnapshot`), dan unit test Jest + Testing Library.

## Fitur → Requirement
| Requirement | Implementasi |
|---|---|
| Custom hook `useLocalStorage` | `src/hooks/useLocalStorage.ts` (dipakai untuk sort order, theme, language) |
| Context API (theme & language) | `src/context/SettingsContext.tsx` + `src/lib/i18n.ts` |
| Firestore CRUD + `onSnapshot` | `src/services/tasks.ts`, `src/hooks/useTasks.ts` |
| Unit test (utility + component) | `src/__tests__/taskUtils.test.ts`, `src/__tests__/TaskItem.test.tsx` (+ `useLocalStorage.test.tsx`) |
| Responsive design | `src/app/globals.css` (mobile-first, breakpoint 640px) |

## Menjalankan
```bash
npm install
cp .env.example .env.local   # isi config Firebase
npm run dev                  # http://localhost:3000
npm test                     # jalankan unit test
```

## Setup Firebase
1. Firebase Console → buat project → **Build → Firestore Database** → Create database.
2. Project settings → **Your apps → Web (</>)** → salin config ke `.env.local`.
3. Tab **Rules** → tempel isi `firestore.rules` → Publish.

## Screenshot
_(tambahkan screenshot desktop & mobile, light & dark di sini)_
