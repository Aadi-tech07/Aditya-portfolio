# Aditya Raj — Developer Portfolio

Full Stack / MERN Stack Developer portfolio built with React, Vite, Framer Motion, Lenis smooth scroll, Three.js, and an Express + MongoDB backend.

## Features

- **Interactive 3D Hero**: Lazy-loaded Three.js wireframe geometry & particle field reacting to pointer movement, staggered split-text reveal, role typewriter, and resume download (`/Aadi_Resume_01.pdf`).
- **Motion System**: Lenis smooth scroll, scroll-linked progress bar, magnetic buttons, custom dot-and-ring cursor (`link`, `text`, `view` states, disabled on touch devices), page-load preloader, and full `prefers-reduced-motion` support.
- **Projects & Filtering**: Category filters (`All`, `Full Stack`, `AI`, `Frontend`, `Backend`) with Framer Motion layout transitions, 3D tilt cards, status badges, and show-3-then-"View All" toggle.
- **Blog & Research**: Two-tab section (`Blog` + `Papers & Reading`). Blog posts open at `/blog/:slug` with reading progress, Table of Contents, and code-highlighted Markdown (fetched from MongoDB with local fallback). Papers are loaded from `/public/data/papers.json`.
- **Contact Form**: Express + MongoDB endpoint with client/server validation, rate limiting, honeypot spam protection, and spring success animation.

---

## Run Locally

### 1. Frontend
```bash
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`.

### 2. Backend (Express + MongoDB)
```bash
cd server
cp .env.example .env   # add your MongoDB Atlas URI
npm install
npm run seed           # optional: seeds the 4 starter blog posts into MongoDB
npm run dev
```
The API runs on `http://localhost:5000`.

---

## Deploy

### 1. MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render, or Render's outbound IPs).
3. Copy the connection string into `MONGODB_URI`.

### 2. Backend on Render
1. Create a new **Web Service** on [Render](https://render.com) pointing to the `server` root directory.
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Environment Variables:
   - `MONGODB_URI` = your Atlas connection string
   - `PORT` = `5000` (or Render's default)
5. Run `npm run seed` once locally (pointing to your Atlas `MONGODB_URI`) to populate the `posts` collection.

### 3. Frontend on Vercel
1. Import the `portfolio` directory in [Vercel](https://vercel.com).
2. Framework Preset: **Vite** (`npm run build`, output `dist`).
3. Add Environment Variable:
   - `VITE_API_URL` = your deployed Render backend URL (e.g. `https://aditya-portfolio-api.onrender.com`).
4. Add a `vercel.json` rewrite if needed for `/blog/:slug` SPA routing:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
