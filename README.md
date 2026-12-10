# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Google sign-up

Google sign-up requires a Google OAuth 2.0 Web application client ID. Copy `.env.example` to `.env`, set `VITE_GOOGLE_CLIENT_ID` to your client ID, and add the app's origin (for local development, `http://localhost:5173`) to **Authorized JavaScript origins** in the Google Cloud Console. Restart the Vite server after changing `.env`.

The client ID is public configuration, not a client secret. Google sign-up also requires the API configured by `VITE_API_URL` to support `POST /auth/signup/google`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
