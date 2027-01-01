# Employee Management System

A full-stack Employee Management System built using React, Vite, Node.js, Express.js, and MongoDB.

## Overview

The Employee Management System provides a centralized platform for managing employee information.

It consists of two main parts:

- **Frontend:** React-based user interface.
- **Backend:** Node.js and Express.js REST API connected to MongoDB.

Both the Employee Portal and Admin Portal use the same backend and database to maintain consistent employee records.

## Tech Stack

**Frontend**
- React
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
Empolyee/
├── README.md
├── .gitignore
└── vite-project/
    ├── README.md
    ├── src/
    ├── public/
    └── employee-backend-2/
        ├── README.md
        ├── server.js
        └── package.json
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Tehseenmulla/Empolyee.git
cd Empolyee
```

### 2. Setup Frontend

```bash
cd vite-project
npm install
npm run dev
```

### 3. Setup Backend

Open a new terminal:

```bash
cd Empolyee/vite-project/employee-backend-2
npm install
```

Create a `.env` file and configure your MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Features

- Employee data management
- Admin and Employee portals
- MongoDB database integration
- REST API integration
- Shared employee records

## Documentation

- [Frontend Documentation](vite-project/README.md)
- [Backend Documentation](vite-project/employee-backend-2/README.md)

## Author

**Tehseen Mulla**

- GitHub: [Tehseenmulla](https://github.com/Tehseenmulla)