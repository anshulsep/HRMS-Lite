# HRMS Lite

A lightweight Human Resource Management System for managing employee records and tracking daily attendance.

## Tech Stack

| Layer     | Technology                        |
| --------- | --------------------------------- |
| Frontend  | React 18, Vite, Tailwind CSS, Axios, React Router |
| Backend   | Python 3.12, FastAPI, Pydantic v2, Motor (async MongoDB) |
| Database  | MongoDB Atlas                     |
| Hosting   | Frontend on Vercel, Backend on Render |

## Features

- **Employee Management** &mdash; Add, list, and delete employees
- **Attendance Tracking** &mdash; Mark daily attendance (Present / Absent), view and filter records per employee
- **Dashboard** &mdash; Total employees, present today, absent today
- Date-range filtering on attendance records
- Present-day count per employee

## Project Structure

```
HRMS/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── routes/
│   │       ├── __init__.py
│   │       ├── attendance.py
│   │       ├── dashboard.py
│   │       └── employees.py
│   ├── Dockerfile
│   ├── render.yaml
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Alert.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Spinner.jsx
│   │   ├── pages/
│   │   │   ├── Attendance.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Employees.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── vercel.json
│   └── .env.example
└── README.md
```

## Local Setup

### Prerequisites

- Python 3.12+
- Node.js 18+
- MongoDB (local or Atlas connection string)

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # Edit .env with your MongoDB URL
uvicorn app.main:app --reload
```

The API runs at `http://localhost:8000`. Interactive docs at `/docs`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env        # Edit VITE_API_URL if needed
npm run dev
```

The app runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint                    | Description                     |
| ------ | --------------------------- | ------------------------------- |
| GET    | `/api/health`               | Health check                    |
| GET    | `/api/dashboard`            | Dashboard summary               |
| POST   | `/api/employees`            | Create employee                 |
| GET    | `/api/employees`            | List all employees              |
| DELETE | `/api/employees/{id}`       | Delete employee + attendance    |
| POST   | `/api/attendance`           | Mark / update attendance        |
| GET    | `/api/attendance/{id}`      | Get attendance (optional date filters) |

## Environment Variables

### Backend (`.env`)

| Variable       | Description                          |
| -------------- | ------------------------------------ |
| `MONGODB_URL`  | MongoDB connection string            |
| `DATABASE_NAME`| Database name (default: `hrms_lite`) |
| `CORS_ORIGINS` | Comma-separated allowed origins      |

### Frontend (`.env`)

| Variable       | Description                  |
| -------------- | ---------------------------- |
| `VITE_API_URL` | Backend API base URL         |

## Deployment

### Backend (Render)

1. Push `backend/` to a GitHub repo
2. Create a new **Web Service** on Render
3. Set root directory to `backend`
4. Build command: `pip install -r requirements.txt`
5. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables: `MONGODB_URL`, `DATABASE_NAME`, `CORS_ORIGINS`

### Frontend (Vercel)

1. Push `frontend/` to a GitHub repo (or monorepo with root directory set)
2. Import project on Vercel
3. Framework preset: Vite
4. Root directory: `frontend`
5. Add environment variable: `VITE_API_URL` pointing to your Render backend URL

### MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user and whitelist `0.0.0.0/0` for Render access
3. Copy the connection string into `MONGODB_URL`

## Assumptions & Limitations

- Single admin user; no authentication
- No leave management, payroll, or role-based access
- Attendance allows one record per employee per date (updates on conflict)
- Employee IDs are alphanumeric with hyphens, max 20 characters
- Deleting an employee cascades to their attendance records
