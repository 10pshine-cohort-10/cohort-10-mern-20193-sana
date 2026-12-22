# cohort-10-mern-20193-sana
Cohort 10 — MERN (NodeJS+ReactJS) assignment for Sana Azeem

## Project setup

Prerequisites: Node.js 24 and npm, plus a MongoDB Atlas deployment or local MongoDB.
The backend and frontend are separate npm packages. From the repository root:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` locally and set `MONGODB_URI` to your Atlas connection string,
including the database name. Configure Atlas database access and network access for
your machine. Do not share or commit your URI or `.env` file.
By default, the backend uses system DNS. If your network requires other DNS
resolvers, set the optional `DNS_SERVERS` variable to comma-separated resolver
IP addresses in `backend/.env`; this changes DNS resolution for the Node process.

```powershell
npm run dev
```

In another terminal, from the repository root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal. The development server proxies `/api`
to the backend; adjust `VITE_API_PROXY_TARGET` if necessary. Set `CLIENT_ORIGIN`
in the backend `.env` to the frontend's actual origin. The backend waits for a
MongoDB connection before listening. `GET /api/health` returns the API health
envelope; it is not an ongoing database readiness check.

Run `npm test` and `npm run build` in each package. Tests do not connect to MongoDB.
