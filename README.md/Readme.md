# MERN MySQL Auth CRUD Project 🚀

## 📌 Project Description

This is a full-stack authentication and CRUD application built using Node.js, Express.js, MySQL, and React.js. It includes user authentication with JWT and a dashboard for managing items.

---

## 🛠 Tech Stack

### Backend:

* Node.js
* Express.js
* MySQL
* mysql2
* bcryptjs
* jsonwebtoken
* dotenv

### Frontend:

* React.js
* Tailwind CSS
* Axios

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
```

Run server:

```bash
npm run dev
```

---

## 🗄 Database Setup

Import `database.sql` in phpMyAdmin or run:

```bash
mysql -u root -p < database.sql
```

---

## 🔗 API Endpoints

### Auth:

* POST /api/auth/register
* POST /api/auth/login

### Items:

* GET /api/items
* POST /api/items
* PUT /api/items/:id
* DELETE /api/items/:id

---

## 📸 Screenshots

* Login Page
* Register Page
* Dashboard
* CRUD Operations
* MySQL Database

---

## 🚀 How to Run

1. Start XAMPP (MySQL + Apache)
2. Run backend
3. Run frontend
4. Test APIs using Postman

---

## 🔐 Security Features

* Password hashing (bcrypt)
* JWT Authentication
* Protected routes
* SQL Injection prevention

---

## 👩‍💻 Author

Keerthana Y N
keerthiyngowda@gmail.com

