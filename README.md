# TaskFlow - Task Management Dashboard

A full-stack Task Management application built with React.js and Node.js/Express.js featuring JWT authentication, CRUD operations, dark mode, pagination, search, and responsive design.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router, Axios       |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB with Mongoose ODM           |
| Auth       | JWT (JSON Web Tokens), bcryptjs     |
| Styling    | Custom CSS with CSS Variables       |
| Docs       | Swagger UI                          |
| Testing    | Jest, Supertest                     |

---

## Features

### Core
- User Registration & Login with JWT
- Create, Read, Update, Delete tasks
- Mark tasks as Completed/Pending (toggle)
- Filter tasks by status (All / Pending / Completed)
- Search tasks by title/description
- Pagination support

### Bonus
- Dark/Light mode toggle
- Role-based access (user/admin roles)
- Swagger API documentation
- Unit tests with Jest
- Responsive UI (mobile + desktop)

---

## Folder Structure

```
TaskManagementDashboard/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # MongoDB connection
│   │   │   └── swagger.js         # Swagger configuration
│   │   ├── controllers/
│   │   │   ├── authController.js  # Auth logic (signup, login)
│   │   │   └── taskController.js  # Task CRUD logic
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT verification & role check
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   └── Task.js            # Task schema
│   │   ├── routes/
│   │   │   ├── auth.js            # Auth routes
│   │   │   └── tasks.js           # Task routes
│   │   └── server.js              # Express app entry point
│   ├── tests/
│   │   └── auth.test.js           # Auth API tests
│   ├── .env                       # Environment variables
│   └── package.json
├── Frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js          # Navigation bar
│   │   │   ├── TaskCard.js        # Task display card
│   │   │   ├── TaskForm.js        # Create/Edit task modal
│   │   │   └── ProtectedRoute.js  # Route guard
│   │   ├── context/
│   │   │   ├── AuthContext.js     # Authentication state
│   │   │   └── ThemeContext.js    # Dark mode state
│   │   ├── pages/
│   │   │   ├── Login.js           # Login page
│   │   │   ├── Signup.js          # Registration page
│   │   │   └── Dashboard.js       # Main task dashboard
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.js                 # Root component with routing
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Global styles
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd Backend
npm install
```

Configure `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

Start the server:
```bash
npm run dev
```

Backend runs at `http://localhost:5000`

### Frontend Setup

```bash
cd Frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`

---

## API Documentation

### Base URL: `http://localhost:5000/api`

Swagger UI available at: `http://localhost:5000/api/docs`

### Auth Endpoints

| Method | Endpoint       | Description       | Auth |
|--------|---------------|-------------------|------|
| POST   | /auth/signup  | Register user     | No   |
| POST   | /auth/login   | Login user        | No   |
| GET    | /auth/me      | Get current user  | Yes  |

### Task Endpoints (All Protected)

| Method | Endpoint          | Description         |
|--------|------------------|---------------------|
| GET    | /tasks           | Get all tasks       |
| GET    | /tasks/:id       | Get single task     |
| POST   | /tasks           | Create task         |
| PUT    | /tasks/:id       | Update task         |
| PATCH  | /tasks/:id/toggle| Toggle task status  |
| DELETE | /tasks/:id       | Delete task         |

### Query Parameters (GET /tasks)

| Param  | Type   | Description                    |
|--------|--------|--------------------------------|
| status | string | Filter: all, pending, completed|
| search | string | Full-text search               |
| page   | number | Page number (default: 1)       |
| limit  | number | Items per page (default: 10)   |
| sortBy | string | Sort field (default: createdAt)|
| order  | string | asc or desc (default: desc)    |

### Request/Response Examples

**Signup:**
```json
POST /api/auth/signup
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: { "token": "jwt...", "user": { "id", "name", "email", "role" } }
```

**Create Task:**
```json
POST /api/tasks
Headers: { "Authorization": "Bearer <token>" }
{
  "title": "Complete project",
  "description": "Finish the task management app",
  "priority": "high",
  "dueDate": "2024-12-31"
}

Response: { "_id", "title", "description", "status", "priority", "dueDate", "user", "createdAt" }
```

---

## Running Tests

```bash
cd Backend
npm test
```

---

## Assumptions

1. Each user can only see and manage their own tasks (data isolation).
2. JWT tokens expire after 7 days.
3. Passwords are hashed with bcrypt (10 salt rounds).
4. Task search uses MongoDB full-text index on title and description.
5. The admin role exists in the schema for future role-based features but basic CRUD is user-scoped.
6. Frontend stores JWT in localStorage (suitable for this scope; HttpOnly cookies recommended for production).
7. MongoDB is used as the database for its flexibility with document-based task data.

---

## Design Decisions

- **Context API** over Redux for state management — sufficient for this app's complexity.
- **CSS Variables** for theming — enables dark mode without a CSS-in-JS library.
- **Functional components + hooks** throughout — modern React patterns.
- **Express-validator** for input validation — consistent server-side validation.
- **Mongoose indexes** on user+status and text search — optimized query performance.
- **Axios interceptors** — centralized auth token injection and 401 handling.

---

## License

MIT
