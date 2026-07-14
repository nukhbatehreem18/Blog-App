# Blog Website with JWT Authentication

Full-stack blog app: Node.js/Express + MongoDB backend, React (Vite) frontend.

## Features
- User registration & login (bcrypt password hashing)
- JWT authentication
- Create, read, update, delete blog posts
- Protected routes (only logged-in users can create/edit/delete; users can only edit/delete their own posts)

## Project Structure
```
blog-app/
  backend/     -> Express API (Auth + Posts)
  frontend/    -> React app (Vite)
```

---

## 1. Backend Setup (local)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Get a free MongoDB URI from https://www.mongodb.com/cloud/atlas (create a free cluster, add a database user, whitelist `0.0.0.0/0` for access, then copy the connection string).

Run it:
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Frontend Setup (local)

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Run it:
```bash
npm run dev
```
Frontend runs at `http://localhost:5173`.

---

## 3. Deployment (Free hosting)

### Backend -> Render.com
1. Push the `backend` folder to a GitHub repo.
2. Go to https://render.com -> New -> Web Service -> connect your repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables (MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN, CLIENT_URL) in Render's dashboard.
6. Deploy. You'll get a URL like `https://your-app.onrender.com`.

### Frontend -> Vercel
1. Push the `frontend` folder to a GitHub repo (or same repo, different subfolder).
2. Go to https://vercel.com -> New Project -> import your repo.
3. Set Root Directory to `frontend` (if monorepo).
4. Add environment variable: `VITE_API_URL=https://your-app.onrender.com/api`
5. Deploy. You'll get a URL like `https://your-blog.vercel.app`.

### Final step
Update backend's `CLIENT_URL` env var on Render to your Vercel URL, so CORS allows it. Redeploy backend.

---

## API Endpoints

| Method | Route              | Protected | Description          |
|--------|---------------------|-----------|-----------------------|
| POST   | /api/auth/register  | No        | Register new user     |
| POST   | /api/auth/login     | No        | Login, returns JWT     |
| GET    | /api/posts          | No        | List all posts        |
| GET    | /api/posts/:id      | No        | Get single post       |
| POST   | /api/posts          | Yes       | Create post            |
| PUT    | /api/posts/:id      | Yes       | Update own post       |
| DELETE | /api/posts/:id      | Yes       | Delete own post       |

JWT is sent as: `Authorization: Bearer <token>`
