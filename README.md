# DBMS Lab — Assignment 1
## Student Record Management System

A full-stack application: **React** frontend + **Express** backend + **SQL Server** database.
All SQL queries run live against SQL Server through a REST API.

---

## Project Structure

```
dbms-lab-project/
├── docs/
│   └── DBMS_Lab_Assignment1.docx     ← Assignment document
├── sql/
│   ├── schema.sql                     ← CREATE TABLE + INSERT sample data
│   └── queries.sql                    ← All 13 SQL queries reference
├── server/                            ← Node.js / Express backend
│   ├── index.js                       ← Server entry point
│   ├── db.js                          ← SQL Server connection pool (mssql)
│   ├── .env                           ← DB credentials (edit this first)
│   ├── package.json
│   └── routes/
│       └── students.js                ← All API endpoints
└── frontend/                          ← React / Vite frontend
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── App.jsx / App.css / main.jsx
        ├── data/
        │   └── api.js                 ← Centralised fetch utility
        └── components/
            ├── Navbar.jsx
            ├── InsertForm.jsx
            ├── UpdateForm.jsx
            └── QueryPanel.jsx
```

---

## Setup Instructions

### Step 1 — SQL Server

1. Open **SQL Server Management Studio (SSMS)**
2. Click **New Query** and open `sql/schema.sql`
3. Press **F5** to execute
4. Verify: `StudentDB` → `dbo.Students` should have 12 rows

### Step 2 — Configure the Backend

1. Open `server/.env` and set your SQL Server credentials:
   ```
   DB_SERVER=localhost
   DB_USER=sa
   DB_PASSWORD=YourPasswordHere
   DB_NAME=StudentDB
   ```
   > Using **Windows Authentication**? Set `DB_WINDOWS_AUTH=true` and leave user/password blank.

2. Install and start the server:
   ```bash
   cd server
   npm install
   npm run dev        # uses nodemon for auto-reload
   # or: npm start
   ```
   Server runs at **http://localhost:5000**

### Step 3 — Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open your browser at **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint                        | Description                      |
|--------|--------------------------------|----------------------------------|
| GET    | `/api/health`                  | DB connection health check       |
| GET    | `/api/students`                | Get all students                 |
| GET    | `/api/students/:id`            | Get one student by StudentID     |
| POST   | `/api/students`                | Insert new student               |
| PUT    | `/api/students/:id`            | Update student (PK immutable)    |
| GET    | `/api/students/queries/:id`    | Run a named query (q1–q6, aq1–aq7)|

---

Made with ♥ by Muhammad Hunain
