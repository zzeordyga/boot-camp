# AccessHub — Firebase Authentication and Authorization

## Student Information

- Name: Terrence Reinhardt Kanter
- NIM: 2602182581
- Assignment: Case 10

## Project Description

AccessHub is a web application demonstrating authentication, role-based authorization, form validation, and protected routes using Next.js and Firebase.

## Features

- User registration and login
- Firebase Authentication
- Role-based access control
- Protected user profile
- Administrator dashboard
- Firestore Security Rules
- HTML5 and JavaScript validation
- Persistent authentication sessions
- Logout functionality
- Responsive interface

## Technologies

- Next.js
- React
- JavaScript
- Firebase Authentication
- Cloud Firestore
- Context API
- CSS
- Lucide React

## Application Routes

| Route | Access |
|---|---|
| / | Public |
| /login | Public |
| /register | Public |
| /user/profile | Authenticated users |
| /admin/dashboard | Administrators only |
| /unauthorized | Public |

## Installation

1. Run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Configure the Firebase environment variables.
4. Enable Email/Password authentication.
5. Create a Firestore database.
6. Publish the provided Firestore Security Rules.
7. Run `npm run dev`.
8. Open http://localhost:3000.

## Administrator Setup

Register an account and change its role from user to admin in the corresponding Firestore document using Firebase Console.

## Security

All registered users receive the user role by default. Regular users cannot access other users' data or modify their own roles. Administrator access is enforced through protected routes and Firestore Security Rules.

## Developer

Terrence Reinhardt Kanter — 2602182581
