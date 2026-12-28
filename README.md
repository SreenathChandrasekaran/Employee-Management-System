# Employee Management System – MERN Stack

A full-stack Employee Management System built using React.js, Node.js, Express.js, and MongoDB. This application provides secure authentication and CRUD (Create, Read, Update, Delete) operations for managing employees and departments.

## 🚀 Features

### Frontend
- User Registration and Login
- JWT-based authentication
- Protected routes
- Dashboard
- Employee Management
- Add, View, Edit, and Delete Employees
- Department Management
- Toast notifications
- Responsive user interface

### Backend
- RESTful API development using Express.js
- User authentication using JWT
- Password hashing
- Employee CRUD APIs
- Department CRUD APIs
- HR management APIs
- MongoDB database integration
- Environment variable configuration
- Swagger API documentation

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios (if used for API requests)
- React Toastify
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose (if used)
- JSON Web Token (JWT)
- bcrypt / bcryptjs (if used)
- CORS
- dotenv
- Swagger UI Express

## 📁 Project Structure

```text
MERN-STACK/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Departments.jsx
│   │   │   └── EditEmployee.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── swagger.js
│   ├── routes/
│   │   ├── hr.js
│   │   ├── employee.js
│   │   └── department.js
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SreenathChandrasekaran/CRUD-Application.git
```

### 2. Navigate to the Project Folder

```bash
cd CRUD-Application
```

### 3. Setup Frontend

```bash
cd client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 4. Setup Backend

Open another terminal:

```bash
cd server
npm install
```

Start the backend server:

```bash
npm run dev
```

Or:

```bash
npm start
```

Backend runs at:

```text
http://localhost:5000
```

## 🔐 Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a strong JWT secret.

**Important:** Never upload your actual `.env` file to GitHub.

## 📚 API Documentation

Swagger UI is integrated for API documentation and testing.

After starting the backend, open:

```text
http://localhost:5000/api-docs
```

You can explore and test the available API endpoints through Swagger UI.

## 🔗 API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/hr/register` | User registration |
| POST | `/api/hr/login` | User login |
| GET | `/api/employees` | Get employees |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/departments` | Get departments |
| POST | `/api/departments` | Add department |
| PUT | `/api/departments/:id` | Update department |
| DELETE | `/api/departments/:id` | Delete department |

*Note: These are typical endpoint examples.

## 🔒 Authentication

- Users can register and log in.
- JWT tokens are generated after successful authentication.
- Tokens are stored in the frontend for authenticated sessions.
- Protected routes restrict access to unauthenticated users.
- Backend middleware should verify tokens before allowing access to protected API endpoints.

## 🌐 Future Improvements

- Role-based access control
- Employee search and filtering
- Pagination
- Profile management
- Improved dashboard analytics
- Deployment to cloud hosting platforms

## 👨‍💻 Author

**Srinath C.**

- GitHub: https://github.com/SreenathChandrasekaran

##
This project is created for learning and development purposes.
