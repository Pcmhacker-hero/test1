# Finance Portfolio Tracker (CRUD Application)

A full-stack Finance Portfolio Tracker web application built with **NestJS**, **PostgreSQL**, **TypeORM**, **Next.js 14**, **Tailwind CSS**, and **Docker**. Allows users to manage investment holdings, calculate portfolio profitability metrics in real time, and visualize asset distributions.

---

## 🌟 Key Features

- **JWT Authentication**: User Registration (`/auth/register`) and Secure Login (`/auth/login`) using Bcrypt password hashing and Passport JWT strategies.
- **Investment Management (CRUD)**: Create, view, search, filter, update, and delete investment holdings with strict DTO validation.
- **Real-Time Portfolio Summary**: Calculates total invested amount, current portfolio valuation, net profit/loss ($), and ROI percentage (%).
- **Interactive Visualizations**: Asset allocation donut charts and growth comparison bar charts powered by Recharts.
- **Pagination, Search & Filtering**: Client & Server-side filtering by asset type (Mutual Funds, Stocks, Crypto, Real Estate, etc.) and search by holding name.
- **API Documentation**: Automated Swagger OpenAPI documentation live at `/api/docs`.
- **Docker Ready**: One-command local setup using `docker-compose up`.
- **Unit Testing Suite**: Jest unit test suite covering Auth, Investment CRUD, and Portfolio metric logic.

---

## 🛠️ Technology Stack

| Domain | Technology |
| :--- | :--- |
| **Backend API** | NestJS, TypeScript, TypeORM, Passport JWT, Bcrypt |
| **Frontend Web App** | Next.js 14 (App Router), React 18, Tailwind CSS, Lucide Icons, Recharts |
| **Database** | PostgreSQL |
| **Containerization** | Docker, Docker Compose |
| **API Docs & Testing** | Swagger OpenAPI, Postman, Jest |

---

## 🗄️ Database Schema & Entities

### 1. `users` Table
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key | Unique user identifier |
| `name` | VARCHAR(255) | NOT NULL | User full name |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | User email address |
| `password` | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| `created_at` | TIMESTAMP | DEFAULT now() | Account creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT now() | Last update timestamp |

### 2. `investments` Table
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key | Unique investment identifier |
| `user_id` | UUID | Foreign Key (users.id) | Belongs to user (CASCADE delete) |
| `investment_name` | VARCHAR(255) | NOT NULL | Name of holding (e.g., HDFC Flexi Cap) |
| `investment_type` | VARCHAR(100) | NOT NULL | Category (Stock, Mutual Fund, Crypto, etc.) |
| `invested_amount` | NUMERIC(12,2) | NOT NULL | Initial capital invested |
| `current_value` | NUMERIC(12,2) | NOT NULL | Current market valuation |
| `purchase_date` | DATE | NOT NULL | Acquisition date (YYYY-MM-DD) |
| `created_at` | TIMESTAMP | DEFAULT now() | Record creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT now() | Record update timestamp |

---

## 🚀 Environment Variables

### Backend (`backend/.env`)
```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=finance_portfolio
JWT_SECRET=super-secret-jwt-key-finance-portfolio-2026
JWT_EXPIRES_IN=7d
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 🐳 Quick Start with Docker (Recommended)

Run the entire stack (PostgreSQL, NestJS Backend, Next.js Frontend) using a single command:

```bash
docker-compose up --build
```

- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:3001`
- **Swagger API Documentation**: `http://localhost:3001/api/docs`

---

## 💻 Manual Local Setup Instructions

### 1. Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL running locally or in Docker

### 2. Backend Setup
```bash
cd backend
npm install
npm run start:dev
```
The NestJS server will start on `http://localhost:3001`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The Next.js web application will start on `http://localhost:3000`.

---

## 🧪 Running Unit Tests

To execute the NestJS backend unit tests:

```bash
cd backend
npm test
```

---

## 📡 API Endpoints Summary

### Authentication
- `POST /auth/register` - Register a new user account
- `POST /auth/login` - Authenticate user & return JWT Bearer token

### Investments (Protected by JWT)
- `POST /investments` - Create a new investment holding
- `GET /investments` - Retrieve user's investments (supports `search`, `type`, `page`, `limit`)
- `GET /investments/:id` - Get specific investment by ID
- `PUT /investments/:id` - Update an existing investment
- `DELETE /investments/:id` - Delete an investment holding

### Portfolio Summary (Protected by JWT)
- `GET /portfolio/summary` - Returns `{ totalInvested, currentValue, profit, profitPercentage, categoryBreakdown }`

---

## 📄 Postman Collection

A complete Postman collection is included in the project root: [`postman_collection.json`](file:///Users/prakash/Documents/idk%20project/postman_collection.json).

Import it into Postman to test all API endpoints. The registration and login endpoints automatically store the JWT Bearer token into collection variables for seamless authorization testing.
