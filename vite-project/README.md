# Employee Management System – Backend

## Overview

This is the backend of the Employee Management System. It uses Node.js, Express.js, and MongoDB to manage employee records.

The Employee Portal and Admin Portal use the same backend and database. Therefore, employee data and the Total Employees count remain synchronized across both portals.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express.js REST API

## Project Setup

### 1. Navigate to the Backend Folder

```bash
cd employee-backend-2
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend root directory and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Keep your `.env` file private. Do not upload it to GitHub.

### 4. Start MongoDB

If you are using a local MongoDB installation, make sure MongoDB is running.

If you are using MongoDB Atlas, configure your Atlas connection string in the `.env` file.

### 5. Run the Backend Server

```bash
npm run dev
```

The backend server should start on port 5000 after a successful database connection.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |

## API Testing

You can test the API using Postman.

### Add a New Employee

**POST** `http://localhost:5000/api/employees`

Example JSON request:

```json
{
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "phone": "9876543210",
  "department": "HR",
  "position": "HR Executive"
}
```

### Get All Employees

**GET** `http://localhost:5000/api/employees`

This endpoint returns the employee records stored in MongoDB.

## Frontend Integration

Both the Employee Portal and Admin Portal connect to the same backend API:

```text
http://localhost:5000/api/employees
```

This ensures that employee information is shared between both portals.

## Key Features

- Centralized employee data management.
- RESTful API for employee operations.
- MongoDB database integration.
- Create, read, update, and delete employee records.
- Shared employee records between Admin and Employee portals.

## Future Improvements

- Add employee authentication and authorization.
- Improve API validation and error handling.
- Add pagination and search functionality.
- Improve security and access control.