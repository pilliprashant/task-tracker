# Task Tracker - MERN Stack

A full-stack Task Tracker web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). The application allows users to create, manage, update, and delete tasks with a clean and responsive user interface.

## 🚀 Live Demo

- Frontend: https://your-frontend-url.vercel.app
- Backend API: https://your-backend-url.onrender.com

## 📂 GitHub Repository

https://github.com/pilliprashant/task-tracker

---

## ✨ Features

- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks
- Filter tasks by status (All, Pending, Completed)
- Dynamic statistics dashboard
- Responsive design for desktop and mobile
- Form validation
- Real-time UI updates without page refresh
- MongoDB database integration
- RESTful APIs

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Tailwind CSS
- Axios
- Vite

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

## 📸 Screenshots

### Dashboard

(Add screenshot here)

### Create Task

(Add screenshot here)

### Edit Task

(Add screenshot here)

---

## 📁 Project Structure

```text
task-tracker
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   └── App.jsx
│   └── package.json
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   └── index.js
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Clone the repository

```bash
git clone https://github.com/pilliprashant/task-tracker.git
cd task-tracker
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/tasks
```

---

## 📡 API Endpoints

### Get All Tasks

```http
GET /api/tasks
```

### Create Task

```http
POST /api/tasks
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

## 👨‍💻 Author

**Prashant Pilli**

- GitHub: https://github.com/pilliprashant
- LinkedIn: https://www.linkedin.com/in/prasanth-pilli-877a80286

---

## 📄 License

This project is built for educational purposes and internship evaluation.
