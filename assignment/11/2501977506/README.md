# TaskList: Task Management Website (Next.js + Firebase)

Take-home case 11. Create, update, complete and delete tasks with real-time sync through Firestore.

## Requirements coverage

| Requirement | Where |
| --- | --- |
| Custom hook `useLocalStorage` (persists sort order, theme, language) | `src/hooks/useLocalStorage.js` |
| Context API for global settings (theme, language) | `src/context/SettingsContext.jsx` |
| Firestore CRUD on `tasks` with real-time `onSnapshot` | `src/hooks/useTasks.js` |
| Unit test: utility function | `src/lib/__tests__/taskUtils.test.js` |
| Unit test: React component | `src/components/__tests__/TaskItem.test.jsx` |
| Responsive layout (desktop and mobile) | `src/app/globals.css` |

## Setup

1. `npm install`
2. Create a Firebase project, add a **Web app**, and create a **Firestore database** (test mode is fine for development).
3. `cp .env.local.example .env.local` and fill in the values from your Firebase web app config.
4. `npm run dev` and open http://localhost:3000
5. `npm test` to run the unit tests.

`firestore.rules` contains permissive development rules. Add Firebase Auth and restrict access before real use.

## Task document shape

```
tasks/{id}: { title, description, priority: "high"|"medium"|"low",
              status: "todo"|"done", dueDate: "YYYY-MM-DD" | "", createdAt: Timestamp }
```
