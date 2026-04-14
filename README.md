# Indian Stock Market Portfolio Tracker

A production-ready full-stack MERN web application allowing users to simulate portfolio holdings based on Indian Stocks, complete with separated User and Administrative dashboards, integrated authentication, and visual data representations.

## Tech Stack
- **Frontend Engine**: Vite + React
- **Styling**: Tailwind CSS
- **Icons & Charts**: Lucide-React, Chart.js, React-Chartjs-2
- **Backend Environment**: Node.js & Express
- **Database Architecture**: MongoDB (Mongoose)
- **Security & Auth**: BcryptJS, JSON Web Tokens (Cookies)

## Installation Guide

### Prerequisites
Make sure you have installed on your local machine:
- **Node.js** (v16.14 or later)
- **MongoDB Server** (Running locally at `mongodb://127.0.0.1:27017` or change the `.env` variables to connect to an Atlas cluster.)

### Environment Variables
By default, the backend comes generated with an included `.env` locally for immediate development usage:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio-tracker
JWT_SECRET=supersecretportfoliojwtkey_12345
NODE_ENV=development
```

### Initial Setup Scripts

From the root project folder `C:\Users\Lenovo\OneDrive\Documents\Project`:

**1. Install all system dependencies (Frontend & Backend via Concurrently):**
```bash
npm install
npm run startup
```

**2. Seed Initial Stock Data (Optional):**
To quickly interact with the app, generate initial market stocks:
```bash
cd backend
node seed.js
cd ..
```

---

## How to Run The Server Locally

The project utilizes `concurrently` locally attached directly to the global `package.json` for streamlined development execution.

To run **both** the backend and the frontend simultaneously, simply run this inside the root directory:
```bash
npm run dev
```

Alternatively, to run them manually across isolated terminal windows:

**Backend Shell**:
```bash
cd backend
npm run dev
```
(Server boots to `http://localhost:5000`)

**Frontend Shell**:
```bash
cd frontend
npm run dev
```
(Client boots to `http://localhost:5173`)


## API Documentation

The RESTful API runs via `http://localhost:5000/api`:
- **Auth Routes (`/auth`)**: `/register` (POST), `/login` (POST), `/logout` (GET), `/me` (GET)
- **Stock Routes (`/stocks`)**: `/` (GET), `/:id` (GET). Admin ONLY: `/` (POST), `/:id` (PUT), `/:id` (DELETE).
- **Portfolio Routes (`/portfolio`)**: Protected HTTP-cookie routes enabling `/` (GET/POST) and item removals via `/:id` (DELETE).
- **Admin Routes (`/admin`)**: Restricted Role-Based endpoints hitting `/analytics` (GET) and `/users` (GET/DELETE).
