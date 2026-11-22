# Chatter Frontend

Chatter is a responsive React chat application frontend built with Vite,
Tailwind CSS, React Router, and the Context API.

## Features

- Register with username, email, and password
- Log in with a username or email and password
- Protected dashboard and profile routes
- Conversation list with user status and chat previews
- Responsive message view for desktop and mobile
- Send mock messages, search users, and open profile settings
- Edit optional profile photo, username, and bio
- Mock API and in-browser session persistence

## Folder Structure

```text
client/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AuthLayout.jsx
│   │   ├── Avatar.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── Icons.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ChatContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── RegisterPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── claude.md
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Routes

| Route | Page | Access |
| --- | --- | --- |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/dashboard` | Chat dashboard | Protected |
| `/profile` | Profile editor | Protected |

## State Architecture

The app separates state and request concerns so Redux Toolkit can replace the
current providers later:

- `AuthContext` owns authentication state and profile updates.
- `ChatContext` owns users, conversations, selected conversations, and sending.
- `services/api.js` is the API boundary for future real HTTP calls.
- `data/mockData.js` provides temporary seed data.
- `ProtectedRoute` redirects unauthenticated users to `/login`.

The current user is stored in `localStorage` under `chat-current-user`.
This is UI/demo persistence only and must not be used for real credentials or
authentication in production.

## Future Backend and Redux Migration

- Replace methods in `src/services/api.js` with real HTTP or SDK calls.
- Move auth actions and state into an auth Redux Toolkit slice.
- Move user/chat actions and state into separate users and chats slices.
- Keep page components focused on UI and dispatch/thunk or RTK Query calls.
- Add loading and error states for every network operation.
- Never store passwords or tokens in application state without secure handling.

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```