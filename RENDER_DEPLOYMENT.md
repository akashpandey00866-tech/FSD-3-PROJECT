# Render Deployment Guide

## Backend Service (`student-backend`)

### Service Configuration
- **Type**: Web Service
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Node Version**: 18+ (specify in package.json engines or Render settings)

### Environment Variables
| Key | Value | Notes |
|-----|-------|-------|
| `MONGO_URI` | `mongodb+srv://<username>:<password>@cluster0.mongodb.net/studentdb?retryWrites=true&w=majority` | Use your MongoDB Atlas connection string |
| `PORT` | `10000` | Render assigns port via `process.env.PORT` |
| `CLIENT_URL` | `https://student-frontend.onrender.com` | Frontend URL for CORS |
| `NODE_ENV` | `production` | Optional but recommended |

### Health Check
- Endpoint: `GET /`
- Expected: `{ "success": true, "message": "Student API is running" }`

---

## Frontend Service (`student-frontend`)

### Service Configuration
- **Type**: Static Site
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`

### Environment Variables
| Key | Value | Notes |
|-----|-------|-------|
| `VITE_API_BASE_URL` | `https://student-backend.onrender.com/api` | Backend API URL |

### Vite Config for Production
The `vite.config.js` already uses `@tailwindcss/vite` plugin which works for production builds.

### SPA Routing
Add a `_redirects` file in `public/` folder for React Router:
```
/*    /index.html   200
```

---

## Deployment Steps

### 1. MongoDB Atlas Setup
1. Create a MongoDB Atlas cluster
2. Create a database user with read/write permissions
3. Whitelist `0.0.0.0/0` (or Render's IP ranges) in Network Access
4. Get the connection string and replace `<username>` and `<password>`

### 2. Deploy Backend
1. Connect GitHub repo to Render
2. Create new Web Service → select repo → `backend` folder
3. Set build/start commands as above
4. Add environment variables
5. Deploy

### 3. Deploy Frontend
1. Create new Static Site → select repo → `frontend` folder
2. Set build command and publish directory as above
3. Add `VITE_API_BASE_URL` environment variable
4. Deploy

### 4. Update CORS
After frontend deploys, copy its URL (e.g., `https://student-frontend-xyz.onrender.com`) and update backend's `CLIENT_URL` environment variable. Redeploy backend.

---

## Local Development vs Production

| Aspect | Local | Render Production |
|--------|-------|-------------------|
| Backend Port | 5000 | 10000 (auto-assigned) |
| Frontend Port | 5173 | N/A (static files) |
| MongoDB | Local/Atlas | Atlas only |
| CORS Origin | http://localhost:5173 | https://student-frontend.onrender.com |
| API Base | http://localhost:5000/api | https://student-backend.onrender.com/api |

---

## Troubleshooting

### Backend Issues
- **MongoDB connection fails**: Check `MONGO_URI` format, network access in Atlas, and user permissions
- **CORS errors**: Ensure `CLIENT_URL` matches frontend URL exactly (including protocol)
- **Port binding**: Use `0.0.0.0` as host in `app.listen()` (already configured)

### Frontend Issues
- **API calls fail**: Verify `VITE_API_BASE_URL` includes `/api` suffix
- **404 on refresh**: Ensure `_redirects` file is in `public/` and deployed
- **Tailwind not working**: Check `@tailwindcss/vite` plugin in `vite.config.js`

### Build Failures
- Clear cache: Delete `node_modules` and `package-lock.json`, re-run `npm install`
- Node version mismatch: Specify `"engines": { "node": ">=18" }` in `package.json`