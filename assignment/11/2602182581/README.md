# TaskFlow — Task Management Application

A responsive task management application built with Next.js and Firebase Firestore for Front-End Development Bootcamp Assignment 11.

## Student Information

- Name: Terrence Reinhardt Kanter
- NIM: 2602182581
- Assignment: Case 11 — Task Management App with Next.js

## Features

- Create, read, update, and delete tasks.
- Mark tasks as completed or pending.
- Real-time task synchronization using Firestore onSnapshot.
- Custom useLocalStorage hook for persistent user preferences.
- Context API for global theme and language settings.
- Light and dark mode.
- English and Indonesian language support.
- Sort tasks by newest, oldest, or alphabetical order.
- Task statistics dashboard.
- Responsive desktop and mobile design.
- Anonymous Firebase Authentication.
- Unit testing with Jest and React Testing Library.

## Technologies

- Next.js
- React
- JavaScript
- Firebase Firestore
- Firebase Authentication
- Context API
- Jest
- React Testing Library
- Lucide React
- CSS

## Installation

1. Navigate to the assignment project directory.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure the Firebase environment variables.
5. Enable Firestore and Anonymous Authentication.
6. Configure Firestore Security Rules.
7. Run `npm run dev`.
8. Open http://localhost:3000.

## Testing

Run all unit tests:

`npm test`

Generate a coverage report:

`npm run test:coverage`

The tests cover task sorting, task statistics, component rendering, task completion, editing, and deletion.

## Production Build

Run:

`npm run build`

Start the production application:

`npm run start`