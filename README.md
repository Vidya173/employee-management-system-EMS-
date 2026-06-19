# Employee Management System

Full-stack EMS built with **React + Vite** (frontend) and **Node.js + Express + SQLite** (backend, SQL).

## Features

**Core**
- Add / Edit / Delete / View employee details
- Search employees (name, email, department, designation)
- Employee Status: Active / Inactive / On Leave

**Advanced**
- Login & Authentication (Admin and Employee roles, JWT)
- Dashboard with stats — Total, Active, Inactive, On Leave, New Joiners (last 30 days)
- CSV Export (admin only)
- Pagination (10 per page)
- Sorting (Name, Department, Salary, Join Date — asc/desc)

## Setup

You need **Node.js 18+** installed.

### 1. Backend

```bash
cd backend
npm install
npm start
```

Backend runs on **http://localhost:5000**. A SQLite database `employee.db` is created automatically with seed data.

### 2. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**. API requests are proxied to the backend.

## Demo Accounts

| Role     | Username | Password      |
|----------|----------|---------------|
| Admin    | `admin`  | `admin123`    |
| Employee | `aarav`  | `employee123` |

- **Admin** can add, edit, delete, and export employees.
- **Employee** can only view their own details and the dashboard.

## Project Structure

```
employee mgmt/
├── backend/
│   ├── server.js          # Express app
│   ├── db.js              # SQLite schema + seed data
│   ├── routes/
│   │   ├── auth.js        # /api/auth/login, /me
│   │   └── employees.js   # CRUD, stats, export
│   └── middleware/auth.js # JWT verification
└── frontend/
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── api.js              # API client
        ├── context/AuthContext.jsx
        ├── components/         # Navbar, Pagination, ProtectedRoute
        └── pages/              # Login, Dashboard, Employees, EmployeeForm, EmployeeDetails
```

## API Endpoints

| Method | Path                       | Auth          | Purpose                       |
|--------|----------------------------|---------------|-------------------------------|
| POST   | `/api/auth/login`          | Public        | Log in, returns JWT           |
| GET    | `/api/employees/stats`     | Any user      | Dashboard counts              |
| GET    | `/api/employees`           | Any user      | List (search/sort/paginate)   |
| GET    | `/api/employees/:id`       | Owner/admin   | One employee                  |
| POST   | `/api/employees`           | Admin         | Create                        |
| PUT    | `/api/employees/:id`       | Admin         | Update                        |
| DELETE | `/api/employees/:id`       | Admin         | Delete                        |
| GET    | `/api/employees/export`    | Admin         | CSV download                  |
