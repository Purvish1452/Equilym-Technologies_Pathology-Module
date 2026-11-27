# 🧪 Pathology Management System

A simple full-stack Pathology Management System built with:
- **Backend**: Java 21 + Spring Boot 3 + Spring Data JPA
- **Frontend**: Angular 17
- **Database**: MySQL

---

## 📁 Project Structure

```
Java site/
├── pathology-backend/      ← Spring Boot REST API
├── pathology-frontend/     ← Angular Frontend
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

| Tool | Version |
|------|---------|
| Java | 21+ |
| Maven | 3.6+ |
| Node.js | 18+ |
| npm | 9+ |
| Angular CLI | 17+ |
| MySQL | 8+ |

---

## 🗄️ Step 1: Setup MySQL Database

1. Open MySQL Workbench or MySQL command line.
2. The database will be **created automatically** when you start the backend (using `createDatabaseIfNotExist=true`).
3. Default database name: `pathology_db`

> ⚠️ **Update credentials if needed**: Open `pathology-backend/src/main/resources/application.properties` and update:
> ```properties
> spring.datasource.username=root
> spring.datasource.password=root
> ```

---

## 🚀 Step 2: Run the Backend

```bash
# Navigate to backend folder
cd pathology-backend

# Build and run using Maven
mvn spring-boot:run
```

The backend starts at: **http://localhost:8080**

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
# Navigate to frontend folder
cd pathology-frontend

# Install dependencies (first time only)
npm install

# Start the development server
ng serve
# OR
npm start
```

The frontend opens at: **http://localhost:4200**

> If `ng` command is not found, install Angular CLI globally:
> ```bash
> npm install -g @angular/cli@17
> ```

---

## 🔄 Workflow

```
1. Test Master  → Add a pathology test (e.g., Blood Glucose, CBC)
2. Test Orders  → Create a patient order and select the test
3. Result Entry → Enter test result for the order
4. Mark Done    → Mark result as "Completed"
5. View Report  → See all completed results
```

---

## 📌 Modules

### 1. Test Master (`/tests`)
- Add a new test with name, code, sample type, normal range, and price
- View all tests in a table
- Search tests by name

### 2. Test Orders (`/orders`)
- Create patient order with name and phone
- Select from available tests
- Order number is **auto-generated** (e.g., `PATH-20241127-5432`)
- View today's orders

### 3. Result Entry (`/results`)
- Select a patient order from dropdown
- Enter the test result and technician notes
- Mark results as **Completed**
- View all results / view only completed results

---

## 🛠️ Common Issues

| Issue | Fix |
|-------|-----|
| `Communications link failure` | Make sure MySQL server is running |
| `Access denied for user 'root'` | Check password in `application.properties` |
| `ng: command not found` | Run `npm install -g @angular/cli@17` |
| CORS error in browser | Backend is running and `@CrossOrigin` is set for `localhost:4200` |
| Port 8080 in use | Change `server.port` in `application.properties` |

---

## 👨‍💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.2 |
| ORM | Spring Data JPA / Hibernate |
| Database | MySQL 8 |
| Frontend | Angular 17 |
| HTTP | Angular HttpClient |
| Styling | Vanilla CSS |
