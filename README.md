# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Deploying the FIEM website live

This project contains a Vite React frontend and an Express/MongoDB backend under `server/`.

### Frontend deployment

1. Build the frontend:
   ```bash
   npm install
   npm run build
   ```
2. Set the API endpoint before build if you deploy the backend separately:
   ```bash
   export VITE_API_URL=https://your-backend-domain.com
   npm run build
   ```

### Backend deployment

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Add environment variables in production (do not commit `.env`):
   ```env
   MONGO_URI=your_mongo_uri
   PORT=5176
   ```
3. Start the backend:
   ```bash
   npm start
   ```

### Recommended hosting options

- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Render, Railway, Fly.io, or a VPS

### Note

Do not commit `server/.env` to Git. Keep credentials private and use environment variables in production.
