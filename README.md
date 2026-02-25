# Employee Management System

A full-stack, modern Employee Management application featuring a seamless dark mode UI, smooth animations, and a powerful Express.js backend connected to a MySQL database.

## 🚀 Features

- **Beautiful Modern UI**: Built with React, featuring glassmorphism effects, rich hover animations, and a responsive dark theme.
- **Robust Backend**: Node.js and Express.js REST API providing fast, reliable data operations.
- **Data Persistence**: MySQL database integration to persist all employee records safely.
- **Auto-Initialization**: Database tables are automatically ensured/created when the server starts.
- **Full CRUD Support**: Add, view, edit, and safely delete your employee records seamlessly.
- **Interactive Notifications**: Beautiful toast notifications for system events (success/error states).

## 🧰 Tech Stack

### Frontend
- **React 19** with **Vite** (Blazing fast build tool)
- Vanilla CSS (Rich animations & premium glassmorphism layout)
- `axios` for HTTP requests
- `lucide-react` for beautiful iconography
- `react-hot-toast` for fluid notifications

### Backend
- **Node.js** & **Express** framework
- **MySQL2** (with promise support)
- `dotenv` for environment variable management
- `cors` for safe cross-origin requests
- `nodemon` for hot-reloading in development

---

## 🛠️ Installation & Setup

Before you start, ensure you have **Node.js** and **MySQL** (e.g., via XAMPP) installed on your system. 

### 1. Database Setup
1. Open XAMPP (or your MySQL environment) and start the **MySQL** service.
2. Open phpMyAdmin (or any MySQL client) and create a new database explicitly named:
   ```sql
   CREATE DATABASE employee_db;
   ```
   *(Note: The actual `employees` table will be created automatically by the backend upon starting!)*

### 2. Backend Setup
1. Open up a terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables. Open the `.env` file in the `Backend` folder and adjust the values if needed:
   ```env
   PORT=5008
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=employee_db
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *(The terminal should output `Server running on port 5008` and `Database table 'employees' ensured.`)*

### 3. Frontend Setup
1. Open a **new, separate terminal** and navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install the necessary UI dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Click the local URL provided (usually `http://localhost:5173`) to view the application in your browser!

---

## 📂 Project Structure

```text
Employee Management System/
│
├── Backend/                    # Express REST API
│   ├── controllers/            # Logic for endpoint routes
│   ├── Database/               # Database connection & pooling
│   ├── models/                 # Abstracted DB operations
│   ├── routes/                 # Express route definitions
│   ├── app.js                  # Main Express application entry
│   ├── package.json            # Backend dependencies
│   └── .env                    # Secret environment credentials
│
└── Frontend/                   # React + Vite Application
    ├── src/
    │   ├── assets/             # Images & static files
    │   ├── App.jsx             # Main dashboard UI logic
    │   ├── App.css             # Rich styling, animations & Layout
    │   ├── main.jsx            # React injection entry point
    │   └── index.css           # Global typography resets
    └── package.json            # Frontend dependencies
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to modify the system or incorporate additional fields into the Employee records inside `Backend/Database/db.js` and `Frontend/src/App.jsx`.
