# SpendWise – Expense Tracker

A full-stack Expense Tracker application built using the MERN stack (MongoDB, Express.js, React.js and Node.js).

## 1. Project Overview

SpendWise is a personal expense management application that helps users record, view and manage their daily expenses.

The application provides a dashboard to monitor spending, view total expenses, calculate average expenses and understand spending across different categories.

It uses MongoDB Atlas to store expense records so that data remains available even after refreshing or reopening the application.

## 2. Features and Functionality

- Add new expenses with a title, amount and category.
- View all saved expenses.
- Delete existing expenses.
- Display total expenses.
- Display the total number of transactions.
- Calculate the average expense.
- View expenses grouped by category.
- Store expense records permanently in MongoDB Atlas.
- Retrieve saved expenses when the application loads.
- Validate expense details before submission.
- REST API support for creating, retrieving, updating and deleting expenses.

## 3. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API | REST API, Fetch API |
| Development Tools | Visual Studio Code, Git, GitHub |
| AI Development Tool | Code0 VS Code Extension |

## 4. Application Architecture

SpendWise follows a client-server architecture.

1. **Frontend:** The React application provides the user interface and allows users to add, view and delete expenses.
2. **Backend:** The Express.js server receives API requests from the frontend and processes them.
3. **Database:** MongoDB Atlas stores expense records, while Mongoose manages the database schema and operations.

### Application Flow

```text
       User
        |
        v
 React Frontend
        |
        | HTTP Requests
        v
 Express.js REST API
        |
        v
 Mongoose
        |
        v
 MongoDB Atlas
        |
        v
 Stored Expense Data
        |
        v
 React Dashboard
```

## 5. Project Structure

```text
expense-tracker/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm installed.
- MongoDB Atlas account.
- Visual Studio Code.
- Git.

### Step 1: Clone the repository

```bash
git clone https://github.com/abdulmuqit2003/expense-tracker.git
cd expense-tracker
```

### Step 2: Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### Step 3: Start the backend server

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### Step 4: Install and start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Make sure the backend is running before using the application.

## 7. API Endpoints

Base URL:

`http://127.0.0.1:5000/api/expenses`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all expenses |
| POST | `/` | Create a new expense |
| PUT | `/:id` | Update an existing expense |
| DELETE | `/:id` | Delete an expense |

### Example POST Request

```json
{
  "title": "Groceries",
  "amount": 1200,
  "category": "Food"
}
```

### Supported Categories

- Food
- Travel
- Shopping
- Bills
- Other

## 8. Database Design

The application uses MongoDB Atlas for persistent data storage.

- Database: `expenseTracker`
- Collection: `expenses`

Each expense document contains:

| Field | Description |
|---|---|
| `_id` | Unique expense identifier |
| `title` | Expense title |
| `amount` | Expense amount |
| `category` | Expense category |
| `date` | Expense date |
| `createdAt` | Record creation timestamp |
| `updatedAt` | Record update timestamp |

Mongoose is used to define the Expense schema and interact with MongoDB.

## 9. Testing and Validation

The backend API was manually tested to verify the main CRUD operations.

- **POST:** Verified that new expense records are saved in MongoDB Atlas.
- **GET:** Verified that saved expense records can be retrieved.
- **PUT:** Verified that an existing expense can be updated.
- **DELETE:** Verified that an expense can be deleted.
- **Frontend Integration:** Verified that expenses added through the React application are stored in MongoDB Atlas and retrieved when the application loads.

## 10. Screenshots and Demonstration

Screenshots of the application and testing process are included below.

Add the following images to a folder named `screenshots` in the root directory:

### Application Dashboard

<img width="571" height="646" alt="Screenshot 2026-12-13 063619" src="https://github.com/user-attachments/assets/7be97271-ef08-4fba-ba8d-199fe55da6e1" />


### MongoDB Atlas Database
<img width="1343" height="609" alt="Screenshot 2026-12-13 063905" src="https://github.com/user-attachments/assets/0a13ba9f-ddc9-4c01-95ff-afa1e6a08ab9" />



### API Testing
<img width="904" height="650" alt="Screenshot 2026-12-13 064639" src="https://github.com/user-attachments/assets/bf57a53b-102b-4d3d-a754-0bb14c7adac0" />



### Code0 AI Assistance
<img width="810" height="256" alt="image" src="https://github.com/user-attachments/assets/e1e7b87e-501e-4676-9809-3891296cf120" />
<img width="825" height="453" alt="image" src="https://github.com/user-attachments/assets/538b4a65-55d0-4ed9-9bd0-f8d80a826b49" />
<img width="825" height="453" alt="image" src="https://github.com/user-attachments/assets/c8267ff8-c463-49f9-b8fe-b9c1e5d21ba2" />

<img width="811" height="447" alt="image" src="https://github.com/user-attachments/assets/db30312e-d164-4714-9f5e-445e74c385fd" />






## 11. AI Development Experience – Code0

I used the Code0 VS Code Extension as an AI development assistant during the development of SpendWise.

Code0 helped me understand the existing project structure, review the frontend implementation and identify areas that could be improved.

I used AI assistance as a supporting tool, while reviewing and testing the implementation to understand how the application works.

### Specific Tasks Performed Using Code0

1. **Frontend Code Analysis:** Used Code0 to analyse the React frontend, understand the component structure, state management and expense-related operations.
2. **Backend Code Review:** The backend contract matches the existing expense fields. I’ll keep the same component and layout, add API-only state handling, and expose the category totals within the existing dashboard without changing backend code.
3. **API Testing Suggestions:** Live GET/POST/DELETE and persistence were not verified: the approved command list allows only build and lint, not starting the backend or making HTTP requests.
4. **Validation and Error Handling Review:** The API must be running and connected to MongoDB for frontend requests to succeed;
Browser/CORS requests require the backend's existing CORS middleware.

The AI suggestions were treated as guidance. I reviewed the implementation and manually tested the application's functionality.


## 12. Conclusion

SpendWise demonstrates the development of a full-stack web application using React.js, Node.js, Express.js and MongoDB Atlas.

The project helped me understand frontend and backend integration, REST API development, database operations, CRUD functionality and the use of AI-assisted development tools.

---

**GitHub Repository:**  
https://github.com/abdulmuqit2003/expense-tracker
