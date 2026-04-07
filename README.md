# Full-Stack React + Node + SQLite App

A complete Full-Stack web application featuring a modern React frontend (Vite + TailwindCSS) and a Node.js/Express backend using SQLite for instant, zero-setup data persistence.

## Features

- **Authentication System**: Register, Login, Logout with JWT.
- **Dashboard**: View your statistics (Total, Active, Pending, Completed items).
- **CRUD Operations**: Create, read, update, and delete dashboard items. 
- **Premium UI**: Clean, modern dark aesthetic utilizing TailwindCSS.
- **Zero Database Setup**: Uses SQLite which automatically generates a local DB file!

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)

## Setup Instructions

### 1. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

Start the backend development server:

```bash
npm run dev
# or
node server.js
```

> **Note:** The server will run on `http://localhost:5000`. On first run, it will automatically create a `database.sqlite` file in the root of the project and initialize the required tables. No manual database setup is necessary!

### 2. Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

> **Note:** The frontend will usually run on `http://localhost:5173`. Open this URL in your browser to access the application.
