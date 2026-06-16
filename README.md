# Astryns Keyauth

A self-hosted **KeyAuth-compatible** licensing and authentication system. Open the site and you are instantly assigned a random application — no signup, no buttons.

## Features

- **Auto-assigned apps** — first visit creates a random app (e.g. `Astryns-Nova-Auth-X7K2`)
- **KeyAuth 1.3 API** — `init`, `login`, `register`, `license`, `upgrade`, variables, chat
- **Seller API** — create licenses, manage users, blacklists, variables
- **HTML dashboard** — manage everything in the browser
- **PostgreSQL** — persistent storage via Prisma

## Quick local test

```bash
cd AstrynKeyauth
npm install
cp .env.example .env
# Edit .env with your DATABASE_URL from https://neon.tech
npm run setup
npm run dev
```

Open `http://localhost:3000` — you will be redirected to the dashboard with your new app.

## Deploy

See **[SETUP.md](./SETUP.md)** for step-by-step GitHub + Neon + Vercel instructions.

## Project layout

```
AstrynsKeyauth/
├── public/          HTML dashboard & docs
├── lib/             API handlers
├── prisma/          Database schema
├── server.js        Express server
└── vercel.json      Vercel config
```

## License

MIT
