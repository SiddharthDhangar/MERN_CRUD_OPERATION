# 🚀 MERN Stack User Management System

A full-stack User Management Application built using the MERN Stack (MongoDB, Express.js, React, Node.js). This project demonstrates complete CRUD operations with optimized state management, reusable components, and real-time UI updates similar to real-world admin dashboards.

---

## 🔥 Features

- Create new users
- View all users in a structured table
- Update user details (partial update supported)
- Delete users
- Real-time search & filtering
- Reusable form for Add & Update
- Scrollable table UI
- Toast notifications for actions
- Global state management using Context API + useReducer
- Responsive UI using Tailwind CSS

---

## 🧠 Core Concepts Implemented

- Context API for global state
- useReducer for centralized state logic
- Controlled components for form handling
- Conditional rendering (single form for Add & Update)
- REST API integration using Axios
- Immutable state updates
- Separation of frontend and backend

---

## 🛠️ Tech Stack

Frontend:
- React.js
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

Backend:
- Node.js
- Express.js
- MongoDB (Mongoose)

---

## 🔗 API Endpoints

- GET → http://localhost:8000/api/users
- POST → http://localhost:8000/api/user
- PUT → http://localhost:8000/api/update/user/:id
- DELETE → http://localhost:8000/api/delete/user/:id

---

## 📁 Project Structure
```
MERN_STACK/
 ├── client/
 │   ├── public/
 │   ├── src/
 │   │   ├── components/
 │   │   │    ├── Form.jsx
 │   │   │    └── User.jsx
 │   │   ├── context/
 │   │   │    └── UserContext.jsx
 │   │   ├── reducer/
 │   │   │    └── Reducer.jsx
 │   │   ├── App.jsx
 │   │   ├── main.jsx
 │   │   └── index.css
 │   ├── .env
 │   └── package.json
 │
 ├── server/
 │   ├── controller/
 │   │    └── userController.js
 │   ├── model/
 │   │    └── userModel.js
 │   ├── routes/
 │   │    └── userRoute.js
 │   ├── db.js
 │   ├── server.js
 │   ├── .env
 │   └── package.json
 │
 ├── .gitignore
 └── README.md
```
---
## 🗃️ Database Schema
```
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
  name: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
},
{ timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
```

----

## 🔄 Application Flow

1. User enters data in the React form
2. Data is stored in local state
3. Axios sends request to backend
4. Express handles request via routes
5. Controller processes CRUD logic
6. Mongoose interacts with MongoDB
7. Data is stored/updated/deleted
8. Response sent back to frontend
9. useReducer updates global state
10. UI re-renders instantly

---

## 🧩 Functionalities

Add User:
- Form input → POST API → MongoDB → UI update

Update User:
- Same form reused → conditional logic → PUT API

Delete User:
- DELETE API → remove from DB → update state

View Users:
- GET API → display in table

---

## 🔍 Search & Filter

users.filter(user =>
  user.name.toLowerCase().includes(search.toLowerCase())
);

---

## ⚙️ Setup Instructions

Clone:
git clone https://github.com/SiddharthDhangar/MERN_CRUD_OPERATION
cd MERN_STACK

Backend:
cd server
npm install
npm start

Frontend:
cd client
npm install
npm run dev

---

## 🔐 Environment Variables

Create .env inside server:
PORT=8000
MONGO_URI=your_mongodb_connection_string

---

## 🎯 Real-World Use Case

This project simulates a real-world Admin/User Management System used in employee management systems, CRM tools, admin dashboards, and user data management platforms.

---


## ⭐ Support

If you like this project, give it a star ⭐ on GitHub.
