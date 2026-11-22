# Chatter

A responsive chat application frontend built with React, Vite, Tailwind CSS,
React Router, and Context API.

## Pages

- `/register` - username, email, and password registration
- `/login` - username-or-email and password login
- `/dashboard` - searchable user list and mock conversation view
- `/profile` - profile photo, username, and bio editor

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- React Router DOM
- Context API

## Getting Started

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

## Development Notes

Authentication and chat behavior currently use mock data and browser
`localStorage`. API requests are isolated in `src/services/api.js`, while
authentication and chat state are isolated in `src/context`.

See [claude.md](./claude.md) for the architecture, folder structure, routes,
and Redux Toolkit migration plan.
