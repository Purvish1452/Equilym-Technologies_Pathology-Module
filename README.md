# 🧪 Pathology Management System

A simple full-stack Pathology Management System built with:
- **Backend**: Java 21 + Spring Boot 3 + Spring Data JPA
- **Frontend**: Angular 17
- **Database**: PostgreSQL

---

## 📸 Screenshots

### 1. Test Master – Add, List & Search Tests
![Test Master](screenshots/test-master.png)

### 2. Test Orders – Create Patient Orders
![Test Orders](screenshots/test-orders.png)

### 3. Result Entry – Enter Test Results
![Result Entry](screenshots/result-entry.png)

### 4. All Results – View & Mark as Completed
![All Results](screenshots/all-results.png)

### 5. Completed Results
![Completed Results](screenshots/all-results-completed.png)

### 6. Database Tables (PostgreSQL)
![Database Tables](screenshots/db-tables.png)

---

## 📁 Project Structure

```
Java site/
├── pathology-backend/      ← Spring Boot REST API
├── pathology-frontend/     ← Angular Frontend
├── screenshots/            ← App Screenshots
└── README.md
```

---

## ⚙️ Prerequisites

| Tool | Version |
|------|---------|
| Java | 21+ |
| Maven | 3.6+ |
| Node.js | 18+ |
| Angular CLI | 17+ |
| PostgreSQL | 13+ |

---

## 🗄️ Step 1: Setup Database

```sql
-- Run once in psql or pgAdmin
CREATE DATABASE pathology_db;
```

> Update credentials in `pathology-backend/src/main/resources/application.properties`:
> ```properties
> spring.datasource.username=postgres
> spring.datasource.password=postgres
> ```

---

## 🚀 Step 2: Run the Backend

```bash
cd pathology-backend
mvn spring-boot:run
```

✅ Backend starts at: **http://localhost:8080**

> All database tables (`tests`, `test_orders`, `test_results`) are created automatically.

### REST API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/tests | Add a test |
| GET | /api/tests | Get all tests |
| GET | /api/tests/search?name=X | Search tests by name |
| POST | /api/orders | Create an order |
| GET | /api/orders/today | Get today's orders |
| GET | /api/orders | Get all orders |
| POST | /api/results | Save a result |
| PUT | /api/results/{id}/complete | Mark result as completed |
| GET | /api/results/completed | Get completed results |
| GET | /api/results | Get all results |

---

## 🌐 Step 3: Run the Frontend

```bash
cd pathology-frontend
npm install
npx ng serve --open
```

✅ Frontend opens at: **http://localhost:4200**

---

## 🔄 Workflow

```
1. Test Master  → Add a pathology test (e.g., Blood Glucose)
2. Test Orders  → Create a patient order and select the test
3. Result Entry → Enter test result for the order
4. Mark Done    → Click ✔ Complete to mark as Completed
5. View Report  → See all completed results
```

---

## 📌 Modules

### 1. Test Master (`/tests`)
- Add a new test with name, code, sample type, normal range, and price
- View all tests in a table
- Search tests by name

### 2. Test Orders (`/orders`)
- Create patient order with name and phone number
- Select from available tests
- Order number is **auto-generated** (e.g., `PATH-20261127-6875`)
- View today's orders

### 3. Result Entry (`/results`)
- Select a patient order from dropdown
- Enter the test result and technician notes
- Mark results as **Completed**
- View all results / only completed results

---

## 🛠️ Common Issues

| Issue | Fix |
|-------|-----|
| `Communications link failure` | Make sure PostgreSQL is running |
| `Access denied` | Check password in `application.properties` |
| `ng: command not found` | Run `npm install -g @angular/cli@17` |
| CORS error | Make sure backend is running on port 8080 |

---

## 👨‍💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.2 |
| ORM | Spring Data JPA / Hibernate |
| Database | PostgreSQL |
| Frontend | Angular 17 |
| HTTP Client | Angular HttpClient |
| Styling | Vanilla CSS |
