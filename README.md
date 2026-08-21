# Task Management System / Task Tracker Web Application

A production-quality, responsive, and secure **Task Management System** built with Node.js, Express, MongoDB, Mongoose, JWT authentication, React 18, Vite, Tailwind CSS, Recharts, and Lucide React icons.

---

## 🌟 Key Features

### 🔐 Authentication & Security
- **User Registration**: Create accounts with name, email validation, and strong password checks.
- **JWT Authentication**: Secure Bearer token authentication for API requests.
- **Password Hashing**: Passwords are encrypted using `bcryptjs` with salt rounds. Passwords are never returned in API payloads.
- **Multi-Tenant User Isolation**: Strict database-level and API controller-level check ensuring users can only read, update, or delete their own tasks.

### 📋 Task Management (CRUD)
- **Task Creation**: Add tasks with title, description, status (`Todo`, `In Progress`, `Done`), priority (`Low`, `Medium`, `High`), and optional due dates.
- **Status & Priority Badges**: Visual color-coded indicators.
- **Task Actions**: Mark complete/todo with one click, edit inline via modal, and delete with confirmation dialogs.

### 🔍 Advanced Querying
- **Title Search**: Case-insensitive title search.
- **Status Filtering**: Filter by `Todo`, `In Progress`, `Done`, or `All`.
- **Priority Filtering**: Filter by `Low`, `Medium`, `High`, or `All`.
- **Backend Sorting**: Sort by `dueDate`, `priority`, or `createdAt` in ascending/descending order.
- **Backend Pagination**: Scalable paginated task retrieval (`page`, `limit`) returning total counts and total pages.

### 📊 SaaS Dashboard & Analytics
- **Stat Cards**: Real-time stats for Total Tasks, Completed, Pending, and Completion Rate (%).
- **Interactive Recharts**:
  - Donut/Pie Chart for Task Status distribution (`Todo`, `In Progress`, `Done`).
  - Bar Chart for Task Priority distribution (`Low`, `Medium`, `High`).
- **Recent Tasks**: Summary list of recently added items.

### 🎨 UI / UX
- **Responsive Layout**: Sidebar drawer adapts seamlessly to mobile, tablet, and desktop viewports.
- **Dark Mode**: Built-in toggle with local storage persistence and system preference fallback.
- **Loading & Empty States**: Skeleton card loaders, error banners, and empty state illustrations.

---

## 🛠️ Mandatory Tech Stack

### Frontend
- **Core**: React 18 + Vite (JavaScript)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios with JWT Request & 401 Interceptors
- **Data Visualization**: Recharts
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose ODM
- **Security**: JWT (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`
- **Environment**: `dotenv`

---

## 📁 Project Structure

```text
task-management-system/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Navbar, Sidebar, TaskCard, TaskForm, Pagination, StatCard, etc.
│   │   ├── pages/            # Login, Register, Dashboard, Tasks
│   │   ├── layouts/          # Layout, ProtectedRoute
│   │   ├── services/         # api.js, authService.js, taskService.js
│   │   ├── context/          # AuthContext.jsx, ThemeContext.jsx
│   │   ├── hooks/            # useAuth, useTheme
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── config/           # db.js (Mongoose MongoDB connection)
│   │   ├── controllers/      # authController, taskController, analyticsController
│   │   ├── middleware/       # authMiddleware, errorMiddleware
│   │   ├── models/           # User.js, Task.js
│   │   ├── routes/           # healthRoutes, authRoutes, taskRoutes
│   │   ├── utils/            # generateToken.js
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── README.md
├── .gitignore
└── package.json
```

---

## 🗄️ Database Schemas & Optimization

### User Collection
```javascript
{
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 200 },
  description: { type: String, trim: true, default: '' },
  status: { type: String, enum: ['Todo', 'In Progress', 'Done'], default: 'Todo', index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium', index: true },
  dueDate: { type: Date, default: null, index: true },
  createdAt: Date,
  updatedAt: Date
}
```

#### MongoDB Indexes
- `User.email` (Unique index)
- `Task.userId` (Single field index for user scoping)
- Compound indexes: `{ userId: 1, status: 1 }`, `{ userId: 1, priority: 1 }`, `{ userId: 1, dueDate: 1 }`
- Text index: `{ userId: 1, title: 'text' }`

---

## 🚀 Environment Setup

### Backend `.env` (`backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=super_secret_jwt_key_change_in_production_12345
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend `.env` (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 💻 Running the Application

### 1. Install Dependencies
```bash
# From root directory
npm run install:all
```

### 2. Run Backend & Frontend Concurrently
```bash
# From root directory
npm run dev
```

Alternatively, run them separately:
```bash
# Backend (Port 5000)
npm run dev:backend

# Frontend (Port 5173)
npm run dev:frontend
```

---

## 📡 API Documentation & Postman Guide

### Health Endpoint
`GET /api/health`
**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

### Authentication Endpoints

#### 1. Register User
`POST /api/auth/register`
**Request Body**:
```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "Password123"
}
```
**Response (201 Created)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1Ni...",
  "user": {
    "_id": "664b1f2e8f1a2c0012a4b8c9",
    "name": "Alex Morgan",
    "email": "alex@example.com",
    "role": "user",
    "createdAt": "2026-08-21T09:35:48.230Z"
  }
}
```

#### 2. Login User
`POST /api/auth/login`
**Request Body**:
```json
{
  "email": "alex@example.com",
  "password": "Password123"
}
```
**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1Ni...",
  "user": {
    "_id": "664b1f2e8f1a2c0012a4b8c9",
    "name": "Alex Morgan",
    "email": "alex@example.com",
    "role": "user"
  }
}
```

---

### Task Endpoints (Requires `Authorization: Bearer <token>`)

#### 1. Create Task
`POST /api/tasks`
**Request Body**:
```json
{
  "title": "Complete System Architecture Doc",
  "description": "Write technical specifications and API contracts",
  "status": "Todo",
  "priority": "High",
  "dueDate": "2026-09-15"
}
```
**Response (201 Created)**:
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "_id": "664b2a3f8f1a2c0012a4b8d1",
    "userId": "664b1f2e8f1a2c0012a4b8c9",
    "title": "Complete System Architecture Doc",
    "description": "Write technical specifications and API contracts",
    "status": "Todo",
    "priority": "High",
    "dueDate": "2026-09-15T00:00:00.000Z",
    "createdAt": "2026-08-21T09:35:48.637Z"
  }
}
```

#### 2. Get Tasks (Search, Filter, Sort, Paginate)
`GET /api/tasks?search=Architecture&status=Todo&priority=High&sortBy=dueDate&order=asc&page=1&limit=10`
**Response (200 OK)**:
```json
{
  "success": true,
  "tasks": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalTasks": 1,
    "totalPages": 1
  }
}
```

#### 3. Update Task
`PUT /api/tasks/:id`
**Request Body**:
```json
{
  "status": "Done"
}
```
**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": { ... }
}
```

#### 4. Delete Task
`DELETE /api/tasks/:id`
**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

#### 5. Analytics Metrics
`GET /api/tasks/analytics`
**Response (200 OK)**:
```json
{
  "success": true,
  "totalTasks": 20,
  "completedTasks": 12,
  "pendingTasks": 8,
  "completionPercentage": 60,
  "todoTasks": 5,
  "inProgressTasks": 3,
  "highPriorityTasks": 4,
  "mediumPriorityTasks": 10,
  "lowPriorityTasks": 6
}
```

---

## 🧪 Automated Testing Verification

The project includes an automated end-to-end integration suite testing user registration, password hashing, JWT authorization, task CRUD, search, filter, pagination, analytics calculation, and multi-tenant security isolation (verifying User B gets HTTP 403 Forbidden when trying to access User A's task).

Run verification:
```bash
node scratch/test_e2e.js
```
