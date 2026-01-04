# Category Management Dashboard

This is a full-stack e-commerce platform for managing product categories. It includes features for user authentication and category management.

## Tech Stack

- **Frontend:** React.js, Vite, React Router, Axios
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)

## Features

- User signup and login with JWT-based authentication
- Protected dashboard for authenticated users
- View a grid of product categories
- Add new categories with a name, item count, and image URL
- Clean and professional UI

## How to Run Locally

### Prerequisites

- Node.js and npm installed
- MongoDB database (local or cloud)

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `config.js` file in the `backend` directory with the following content, replacing the placeholder values with your MongoDB connection string and a secret key for JWT:
    ```javascript
    module.exports = {
      MONGO_URI: "your_mongodb_connection_string",
      JWT_SECRET: "your_jwt_secret",
    };
    ```
4.  Start the backend server:
    ```bash
    npm run dev
    ```
    The server will be running on `http://localhost:5000`.

### Frontend Setup

1.  Navigate to the `category-dashboard` directory:
    ```bash
    cd category-dashboard
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend development server:
    ```bash
    npm run dev
    ```
    The application will be running on `http://localhost:5173`.

## Screenshots

### Login Page
![Login Page](https://i.imgur.com/7gY1Y3r.png)

### Signup Page
![Signup Page](https://i.imgur.com/2X3Q2Bw.png)

### Dashboard
![Dashboard](https://i.imgur.com/mE8A8Y5.png)

### Add Category Modal
![Add Category Modal](https://i.imgur.com/O4pT9Oa.png)