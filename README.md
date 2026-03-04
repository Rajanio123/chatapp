# Vite LocalStorage Chat

Simple real-time chat app using Vite + React. No backend — messages are stored in `localStorage` and synchronized across tabs/windows using `BroadcastChannel` (with a `localStorage` fallback).

Quick start

```bash
npm install
npm run dev
```

Features
- Simple local authentication stored in `localStorage` (register/login/logout).
- Messages persist in `localStorage`.
- Real-time sync across tabs via `BroadcastChannel`.
- Clear chat button to wipe local messages.

Notes
- This is a demo app: storing credentials in `localStorage` is not secure for production. Passwords are lightly encoded for example purposes only.
