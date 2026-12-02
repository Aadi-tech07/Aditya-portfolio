# Contact Form Backend Setup

When someone submits your contact form, the data needs somewhere to
land — that's what this `server/` folder is for. It's a small Express
API with one main job: save each submitted message into a MongoDB
database.

## 1. Create a free MongoDB database (MongoDB Atlas)

1. Go to https://www.mongodb.com/cloud/atlas/register and create a
   free account.
2. Create a new **free (M0) cluster** — takes a couple minutes to spin up.
3. Under **Database Access**, create a database user (username +
   password) — save these, you'll need them.
4. Under **Network Access**, click **Add IP Address** → **Allow
   Access From Anywhere** (0.0.0.0/0). Fine for a personal project;
   tighten later if you want.
5. Click **Connect** on your cluster → **Drivers** → copy the
   connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with the ones from step 3.
   Add a database name before the `?`, e.g. `.../portfolio?retryWrites=...`

## 2. Configure the server

```bash
cd server
cp .env.example .env
```

Open `.env` and paste your connection string as `MONGODB_URI`.

## 3. Run it locally

```bash
npm install
npm start
```

You should see `Connected to MongoDB` and `Server running on
http://localhost:5000`. Visit `http://localhost:5000/api/health` in
your browser — it should show `{"status":"ok"}`.

## 4. Point the frontend at it

In the main project folder (not `server/`):

```bash
cp .env.example .env
```

Make sure `.env` has:
```
VITE_API_URL=http://localhost:5000
```

Restart `npm run dev` in the main project after adding this. Now
submitting the contact form will POST to your local server and save
into MongoDB.

## 5. Check it worked

Visit `http://localhost:5000/api/contact` in your browser after
submitting the form — you'll see the saved messages as JSON.
(This route has no auth, so remove it or password-protect it before
you consider this production-ready.)

## 6. Deploying so the live site can reach it

`localhost:5000` only works on your own machine. To make the contact
form work on your deployed site (Vercel/Netlify/etc.), deploy the
`server/` folder somewhere that stays running, for example:

- **Render** (render.com) — free tier, connects directly to a GitHub
  repo, auto-detects Node and runs `npm start`.
- **Railway** (railway.app) — similar, also has a free trial tier.

Either way: push `server/` to GitHub (as its own repo, or a
subfolder), connect it on Render/Railway, add `MONGODB_URI` as an
environment variable in their dashboard (not committed to git), and
they'll give you a public URL like `https://your-app.onrender.com`.

Then update `VITE_API_URL` in the main project's `.env` (and in your
Vercel/Netlify project's environment variables) to that URL, and
redeploy the frontend.

## Troubleshooting "error sending message"

The form now shows the actual reason it failed. Match it here:

**"Can't reach http://localhost:5000 — is the backend running?"**
Nothing is listening at that address. Either:
- You haven't run `npm start` inside `server/` yet, or it crashed —
  check the terminal running it for errors.
- You're testing the *deployed* site, which can't see `localhost` at
  all — `localhost` only exists on your own machine. Deploy the
  server (step 6 above) and point `VITE_API_URL` at that public URL.

**"MONGODB_URI is missing" / server won't start**
`server/.env` doesn't exist yet, or is empty. Run
`cp .env.example .env` inside `server/` and paste your real
connection string in.

**"MongoDB connection error: ..." in the server terminal**
Almost always one of:
- Wrong username/password in the connection string.
- Your IP isn't allowed — in Atlas, go to Network Access and confirm
  0.0.0.0/0 (or your current IP) is listed.
- A special character in your password (like `@` or `#`) needs to be
  URL-encoded in the connection string.

**Form says "Server responded with 400" / "Name, email, and message
are required."**
The form is reaching the server fine — this just means one of the
required fields was empty when it submitted. Not a setup problem.

**Nothing happens at all when you click Send**
Open your browser's DevTools → Console tab and look for a red error —
paste that into your next message here and it'll be much faster to
pin down.

**Changed `.env` but nothing changed**
Vite only reads `.env` at startup. Stop `npm run dev` (Ctrl+C) and
start it again after editing `.env`.
