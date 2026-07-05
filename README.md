# Vue Auth App

A small Vue 3 project with a sign up / sign in flow and a profile page.

## What's inside

- **Sign up** (`/signup`) — username, company name, password, and a canvas-drawn captcha check.
- **Sign in** (`/signin`) — username + password.
- **Profile** (`/profile`) — shown after login, displays the username and company name captured at sign up. Route is protected: signed-out users are redirected to `/signin`.

Auth state is intentionally simple: accounts and the current session are stored in the browser's `localStorage` (via `src/store/auth.js`). There's no backend — this is meant as a front-end starting point you can wire up to a real API later (swap the functions in `src/store/auth.js` for HTTP calls).

## Project structure

```
src/
  assets/main.css       design tokens + base styles
  components/
    Captcha.vue          canvas captcha widget
  store/
    auth.js              sign up / sign in / sign out logic
  router/
    index.js             routes + auth guard
  views/
    SignIn.vue
    SignUp.vue
    Profile.vue
  App.vue
  main.js
```

## Setup

This project uses [Vite](https://vitejs.dev) (the tool `vue create`/Vue CLI itself now recommends) rather than the older webpack-based Vue CLI, since Vue CLI is in maintenance mode. The dev workflow is the same either way.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Notes / next steps

- Passwords are stored in plain text in `localStorage` for demo purposes only — do **not** use this as-is in production. Replace `src/store/auth.js` with real API calls and never store raw passwords client-side.
- The captcha is a simple canvas-rendered code (client-side only), useful for basic bot friction in a demo. For production, use a real captcha service (e.g. hCaptcha, reCAPTCHA) validated server-side.
- Colors, type, and layout tokens live at the top of `src/assets/main.css` if you want to restyle.
