# Astryns Keyauth — Setup Guide

Follow these steps to deploy a working instance on **GitHub** and **Vercel** with a free **Neon** PostgreSQL database.

---

## Part 1: Create a GitHub repository

### Option A — This folder as its own repo (recommended)

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `Astryns-Keyauth` (or any name you like)
3. Set visibility to **Public** or **Private**
4. Do **not** add a README, `.gitignore`, or license (we already have them)
5. Click **Create repository**

6. In PowerShell, from the `AstrynsKeyauth` folder:

```powershell
cd C:\Users\UserMaddox\Projects\Astryns-Keyauth\AstrynsKeyauth
git init
git add .
git commit -m "Initial commit: Astryns Keyauth"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Astryns-Keyauth.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Option B — Subfolder in an existing monorepo

If you keep this inside a larger repo, set **Root Directory** to `AstrynsKeyauth` when importing to Vercel (Part 3, step 4).

---

## Part 2: Create a free PostgreSQL database (Neon)

1. Go to [neon.tech](https://neon.tech) and sign up (GitHub login works)
2. Click **New Project**
3. Name it `astryns-keyauth`, pick a region close to you
4. On the project dashboard, find **Connection string** → **Pooled connection**
5. Copy the string. It looks like:

```
postgresql://neondb_owner:xxxxx@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

6. Keep this tab open — you will paste it into Vercel next.

---

## Part 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New…** → **Project**
3. **Import** your `Astryns-Keyauth` repository
4. Configure the project:

| Setting | Value |
|---------|--------|
| **Framework Preset** | Other |
| **Root Directory** | `.` (or `AstrynsKeyauth` if monorepo) |
| **Build Command** | `npm run build` |
| **Output Directory** | leave empty |
| **Install Command** | `npm install` |

5. Expand **Environment Variables** and add:

| Name | Value |
|------|--------|
| `DATABASE_URL` | Your Neon pooled connection string from Part 2 |
| `APP_URL` | Leave blank for now — you will update after first deploy |

6. Click **Deploy**
7. Wait for the build to finish. Copy your live URL, e.g. `https://astryns-keyauth.vercel.app`

8. Go to **Project Settings** → **Environment Variables** → edit `APP_URL`:
   - Set it to your Vercel URL (no trailing slash): `https://astryns-keyauth.vercel.app`
   - Save and **Redeploy** (Deployments → ⋮ → Redeploy)

---

## Part 4: Initialize the database

Vercel does not run migrations automatically. Run this **once** from your PC:

```powershell
cd C:\Users\UserMaddox\Projects\Astryns-Keyauth\AstrynsKeyauth
npm install
```

Create a `.env` file with the same `DATABASE_URL` you used on Vercel:

```powershell
copy .env.example .env
# Edit .env and paste your Neon DATABASE_URL
```

Push the schema to Neon:

```powershell
npm run setup
```

You should see: `Your database is now in sync with your Prisma schema.`

---

## Part 5: Verify it works

1. Open your Vercel URL in a **new incognito/private window**
2. You should briefly see “Setting up your application…” then land on the **Dashboard**
3. Go to **Licenses** → **Generate Keys** → create 1 key
4. Test the API in a browser or terminal:

```powershell
# Replace with your values from the dashboard Settings tab
curl "https://YOUR-APP.vercel.app/api/1.3/?type=init&name=YOUR_APP_NAME&ownerid=YOUR_OWNER_ID&ver=1.0"
```

Expected response:

```json
{"success":true,"message":"Initialized","sessionid":"..."}
```

5. Health check:

```powershell
curl "https://YOUR-APP.vercel.app/health"
```

Expected: `{"status":"ok","service":"Astryns Keyauth"}`

---

## Part 6: Connect your client app

From the dashboard **Integration** tab, copy:

- **App name**
- **Owner ID**
- **API URL**: `https://YOUR-APP.vercel.app/api/1.3/`

Use these in any KeyAuth 1.3 client library, pointing `url` to your hosted API instead of keyauth.win.

Example Python flow:

1. `type=init` with name + ownerid → get `sessionid`
2. `type=license` with key + sessionid + hwid → authenticate user

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| “Failed to create application” on first load | Run `npm run setup` locally with the same `DATABASE_URL` as Vercel |
| Dashboard loads but stats fail | Clear site data / use incognito; credentials are stored in `localStorage` |
| Prisma errors on Vercel build | Ensure `DATABASE_URL` is set for **Production**, **Preview**, and **Development** |
| Lost credentials | Dashboard → Settings → **New Application** (creates a fresh app in this browser) |

---

## Local development

```powershell
cd AstrynKeyauth
npm install
copy .env.example .env
# Set DATABASE_URL in .env
npm run setup
npm run dev
```

Open `http://localhost:3000`.

---

## Updating after changes

```powershell
git add .
git commit -m "Your change description"
git push
```

Vercel redeploys automatically on every push to `main`.
