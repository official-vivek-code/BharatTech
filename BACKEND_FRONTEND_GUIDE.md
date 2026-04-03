# Backend & Frontend Integration Guide

This guide explains the new backend API structure for courses and how it's connected to the frontend.

## 🎯 What's New

### Backend (Node.js + Express)
- **Course Model**: MongoDB schema for course data
- **Course Controller**: CRUD operations for courses
- **Course Routes**: API endpoints for consuming course data
- **Seed Script**: Helper to populate database with sample courses

### Frontend (React)
- **Updated API Service**: Connected to real backend endpoints
- **CourseDetails Page**: Fetches individual course data
- **CourseCard Component**: Uses MongoDB `_id` for course routing

---

## 🚀 Getting Started

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bharattech
NODE_ENV=development
```

#### Database Options:
- **Local MongoDB**: Install MongoDB locally and run `mongod`
- **MongoDB Atlas**: Use cloud MongoDB with connection string
- **Docker**: `docker run -d -p 27017:27017 --name mongodb mongo`

Start the server:
```bash
npm run dev
```

### 2. Seed Sample Data

Run the seed script to populate the database with sample courses:
```bash
node seed.js
```

Output:
```
✅ Successfully seeded 6 sample courses!

Sample courses created:
- Communication Skills Level 1 (ID: 507f1f77bcf86cd799439011)
- Digital Literacy for Independence (ID: 507f1f77bcf86cd799439012)
...
```

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd voko
npm install
```

Create a `.env.local` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

---

## 📡 API Endpoints

All endpoints are prefixed with `/api/courses`

### GET Endpoints (Public)
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get specific course by ID
- `GET /api/courses/category/:category` - Get courses by category

### POST/PUT/DELETE Endpoints (Admin)
- `POST /api/courses` - Create a new course
- `PUT /api/courses/:id` - Update a course
- `DELETE /api/courses/:id` - Delete a course

---

## 📚 Course Data Structure

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  duration: String,
  level: "Beginner" | "Intermediate" | "Advanced",
  instructor: String,
  price: Number,
  category: "Communication" | "Digital Literacy" | "Vocational Training" | "Other",
  students: Number,
  rating: Number (0-5),
  image: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔧 Usage Examples

### Fetch All Courses (Frontend)
```javascript
import { getCourses } from '../services/api';

const courses = await getCourses();
console.log(courses); // Array of course objects
```

### Fetch Single Course
```javascript
import { getCourseById } from '../services/api';

const course = await getCourseById('507f1f77bcf86cd799439011');
console.log(course.title); // "Communication Skills Level 1"
```

### Filter by Category
```javascript
import { getCoursesByCategory } from '../services/api';

const courses = await getCoursesByCategory('Communication');
```

### Create Course (Admin)
```javascript
import { createCourse } from '../services/api';

const newCourse = await createCourse({
  title: "Advanced Python",
  description: "Learn Python programming",
  duration: "8 Weeks",
  level: "Advanced",
  category: "Programming"
});
```

---

## 🧪 Testing the API

### Using cURL
```bash
# Get all courses
curl http://localhost:5000/api/courses

# Get a specific course
curl http://localhost:5000/api/courses/507f1f77bcf86cd799439011

# Filter by category
curl "http://localhost:5000/api/courses/category/Communication"

# Create a course
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Course",
    "description": "Course description",
    "duration": "4 Weeks",
    "category": "Other"
  }'
```

### Using Postman
1. Import the API endpoints
2. Set base URL: `http://localhost:5000/api`
3. Test each endpoint

---

## 📁 File Structure

```
backend/
├── src/
│   ├── models/
│   │   ├── user.model.js
│   │   └── course.model.js    ✨ NEW
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── course.controller.js ✨ NEW
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── course.routes.js   ✨ NEW
│   └── app.js                 (Updated)
└── seed.js                    ✨ NEW

voko/
├── src/
│   ├── services/
│   │   └── api.js             (Updated)
│   ├── components/
│   │   └── CourseCard.jsx     (Updated)
│   └── pages/
│       ├── Courses.jsx        (Works with new API)
│       └── CourseDetails.jsx  (Updated)
```

---

## 🐛 Troubleshooting

### Frontend can't connect to backend
- Check if backend is running on `http://localhost:5000`
- Verify `VITE_API_URL` in `.env.local`
- Check CORS settings in backend `app.js`

### Database connection errors
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify MongoDB is accessible at the specified URI

### "Course not found" error
- Run `node seed.js` to populate database
- Check if course ID is valid and exists

### Fallback to mock data
- If API fails, the frontend automatically uses mock data
- Check browser console for API errors

---

## 🔜 Next Steps

1. Add authentication middleware to admin endpoints
2. Add file upload for course images
3. Add lessons and quiz functionality to courses
4. Implement course enrollment system
5. Add user progress tracking
6. Deploy to production

---

## 📞 Support

For issues or questions, check:
- Backend logs in terminal
- Browser console (frontend)
- MongoDB Compass (database)
