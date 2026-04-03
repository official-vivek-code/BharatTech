# 🚀 Quick Start Guide - Backend & Frontend Setup

## ⚡ 5-Minute Setup

### Step 1: Backend Environment (Terminal 1)
```bash
cd backend
npm install
```

Create `.env` file in `backend/` folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bharattech
NODE_ENV=development
```

### Step 2: Start MongoDB
**Option A - Local MongoDB:**
```bash
mongod
```

**Option B - Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### Step 3: Start Backend
```bash
npm run dev
```
✅ Backend running at: `http://localhost:5000`

### Step 4: Seed Database
```bash
npm run seed
```
✅ 6 sample courses added to database

---

### Step 5: Frontend Environment (Terminal 2)
```bash
cd voko
npm install
```

Create `.env.local` file in `voko/` folder:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 6: Start Frontend
```bash
npm run dev
```
✅ Frontend running at: `http://localhost:5173` (or 5174/5175)

---

## ✅ Verify Everything Works

1. Open frontend in browser: `http://localhost:5173`
2. Click "Courses" navigation
3. Should see 6 courses from database
4. Click "Start Audio Session" on any course
5. Should load course details from API

---

## 🧪 Test API Directly

```bash
# Get all courses
curl http://localhost:5000/api/courses

# Get single course (replace ID with one from seed output)
curl http://localhost:5000/api/courses/[COURSE_ID]

# Filter by category
curl http://localhost:5000/api/courses/category/Communication
```

---

## 📚 Full Documentation

See `BACKEND_FRONTEND_GUIDE.md` for:
- Detailed API documentation
- Usage examples
- Troubleshooting
- Next steps & features

---

## ❌ Issues?

**Backend won't start:**
- Check MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Check PORT 5000 is available

**Frontend shows mock data:**
- Check `VITE_API_URL` in `.env.local`
- Check backend is running (http://localhost:5000)
- Check browser console for errors

**"Course not found" errors:**
- Run `npm run seed` in backend folder
- Restart frontend after seeding

---

Enjoy! 🎉
