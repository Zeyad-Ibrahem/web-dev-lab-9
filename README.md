# Web Dev Lab 9 — Course Management API

**Student:** Zeyad Magdy Mostafa · **ID:** 18P4163

Express and Mongoose backend for courses. Routes are separated with Express Router and use MongoDB for persistent storage.

## Setup

1. Run `pnpm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to a local MongoDB or MongoDB Atlas connection string.
3. Run `pnpm start`.
4. Run `pnpm test` to check schema validation and all CRUD routes. The route test uses an in-memory model; a live MongoDB connection is required for the running API.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/courses` | List courses; optional `?category=` filter |
| POST | `/api/courses` | Create a course |
| GET | `/api/courses/:id` | Get one course |
| PUT / PATCH | `/api/courses/:id` | Update a course (PUT requires all core fields) |
| DELETE | `/api/courses/:id` | Delete a course |

Course fields: `title`, `description`, `instructorName`, `price`, `category`, and `enrolledStudents` (default `0`).

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/courses -ContentType 'application/json' -Body '{"title":"Web Development","description":"Build websites","instructorName":"Zeyad Magdy Mostafa","price":100,"category":"Technology"}'
```
