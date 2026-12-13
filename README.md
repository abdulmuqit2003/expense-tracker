# SpendWise – Expense Tracker

A full-stack Expense Tracker application built using the MERN stack (MongoDB, Express.js, React.js and Node.js).

## 1. Project Overview

SpendWise is a personal expense management application that allows users to record, view and manage their daily expenses. It provides a dashboard to monitor spending and view expense summaries by category.

The application uses MongoDB Atlas to store expense records permanently.

## 2. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Fetch API

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

## 3. Features

- Add new expenses with title, amount and category.
- View all saved expenses.
- Delete existing expenses.
- Display total expenses.
- Display transaction count.
- Calculate average expense.
- Display expenses grouped by category.
- Store expense records in MongoDB Atlas.
- Validate expense details before submission.
- Retrieve saved expenses from the database when the application loads.

## 4. Project Structure

```text
expense-tracker/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone or download the project

Open the project directory in Visual Studio Code.

### Step 2: Configure the backend

Open the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Do not share or commit your credentials.

### Step 3: Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Step 4: Configure and start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal, usually:

`http://localhost:5173`

## 6. API Endpoints

Base URL: `http://localhost:5000/api/expenses`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Retrieve all expenses |
| POST | / | Create a new expense |
| PUT | /:id | Update an expense |
| DELETE | /:id | Delete an expense |

### Example expense

```json
{
  "title": "Groceries",
  "amount": 1200,
  "category": "Food"
}
```

Supported categories:
- Food
- Travel
- Shopping
- Bills
- Other

## 7. Database

MongoDB Atlas is used for persistent data storage.

Database: `expenseTracker`

Collection: `expenses`

Each expense document contains:
- `_id`
- `title`
- `amount`
- `category`
- `date`
- `createdAt`
- `updatedAt`

## 8. Testing

The backend API was tested for the following operations:

- Creating an expense using POST.
- Retrieving expenses using GET.
- Updating an expense using PUT.
- Deleting an expense using DELETE.

Frontend integration was also tested to verify that changes made through the application are reflected in MongoDB Atlas.

## 9. Future Enhancements

- Edit expense functionality in the frontend.
- Expense filtering by date and category.
- Monthly expense reports.
- User authentication.
- Data visualization and charts.

## 10. Conclusion

SpendWise demonstrates a full-stack web application with a React frontend, Express and Node.js backend, REST API integration and MongoDB Atlas database connectivity.