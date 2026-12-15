Student Management System

A monorepo with an Express API in `backend/` and a Next.js app in `frontend/`. The API manages student records with **Node.js, Express.js, and MongoDB**. The frontend is **Next.js, React, and Redux Toolkit**, and it does not call the API.
This project demonstrates secure authentication, role-based authorization, scalable REST API design, and clean MVC architecture.

It is designed to reflect real-world backend development practices used in modern web applications.


# 🚀 Features

* 🔐 JWT-based authentication for secure login
* 👥 Role-based access control (Admin, Teacher, Student)
* 🧾 Complete CRUD operations for student management
* 🛡 Input validation and secure request handling
* ⚙️ Middleware for authentication, validation, and centralized error handling
* 🗂 MVC architecture for clean and maintainable code structure
* 📄 Pagination for efficient data retrieval
* 🧪 API testing performed using Postman
* 🌐 Backend deployed for live API access


# 🛠 Tech Stack

**Backend:** Node.js, Express.js
**Frontend:** Next.js, React, Redux Toolkit
**Database:** MongoDB, Mongoose
**Authentication:** JWT, bcrypt
**Testing:** Postman
**Architecture:** npm workspaces, MVC API

---

# 🌍 Live Demo

```bash
API Base URL: https://your-live-link.com
API Docs: https://your-live-link.com/api-docs
```

*(Replace with your actual deployed link)*

---

# 📂 Project Structure

backend/             # Express API (unchanged application code)
 ├── controller/
 ├── model/
 ├── router/
 ├── middleware/
 ├── utils/
 └── app.js
frontend/            # Next.js app
 ├── app/
 └── store/

---

# 📬 Sample API Endpoints

### 🔐 Authentication

```
POST   /api/auth/login
POST   /api/auth/register
```

### 🎓 Students

```
POST   /api/students
GET    /api/students?page=1&limit=10
GET    /api/students/:id
PUT    /api/students/:id
DELETE /api/students/:id
```

---

# ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/student-management-backend.git
cd student-management-backend
```

### 2️⃣ Install dependencies

From the repository root. This installs both workspaces.

```bash
npm install
```

### 3️⃣ Create the backend environment file

Put this in `backend/.env`. The API reads `MONGO_URL`.

```
PORT=3000
MONGO_URL=your_mongodb_connection
JWT_SECRET=your_secret_key
```

### 4️⃣ Run the apps

Backend stays on port 3000. The Next.js app uses port 3001.

```bash
npm run dev
```

Run one workspace at a time:

```bash
npm run dev:backend
npm run dev:frontend
```

---

# 🧪 Testing APIs

You can test all endpoints using **Postman**.

Import the included Postman collection:

```
/docs/postman_collection.json
```

---

# 🎯 What This Project Demonstrates

* Secure backend authentication flow
* Role-based authorization implementation
* MongoDB schema design & validation
* Pagination and structured API responses
* Middleware-driven request handling
* Clean, scalable backend architecture
* Deployment-ready Node.js application

---

# 📌 Future Improvements (Optional)

* Email verification system
* Password reset flow
* File upload for student documents
* Activity logs for admin actions
* Redis caching for performance

---

👨‍💻 Author
Abhishek Bhargava
Backend Developer (Node.js)

hat you want next 🙂
