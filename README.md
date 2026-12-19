# Smart Waste Management System

## Project Description

The Smart Waste Management System is a web-based application developed using the MERN Stack. It helps users report garbage collection problems and track their report status. Admins can view all garbage reports and update their status.

## Features

### User Features
- User Registration
- User Login
- Report Garbage
- View My Reports
- Track Report Status
- Logout

### Admin Features
- Admin Login
- View All Garbage Reports
- Update Report Status
- Delete Garbage Reports

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Bootstrap

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT
- bcrypt

### API Testing
- Postman

## Project Folder Structure

- client/
  - public/
  - src/
    - components/
    - assets/
  - package.json
  - package-lock.json

- server/
  - server/
    - config/
    - controllers/
    - middleware/
    - models/
    - routes/
    - server.js
  - package.json
  - package-lock.json

## Installation and Setup

### 1. Clone Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

### 2. Frontend Setup

cd client
npm install
npm run dev

### 3. Backend Setup

cd server
npm install
npm start

## Environment Variables

Create a .env file inside the backend folder.

PORT=
MONGO_URI=
JWT_SECRET=

Do not upload the .env file to GitHub.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| POST | /api/auth/register | User Registration |
| POST | /api/auth/login | User Login |

### Reports

| Method | Endpoint | Description |
| POST | /api/reports | Create Report |
| GET | /api/reports/my | View My Reports |
| DELETE | /api/reports/:id | Delete Report |

### Admin

| Method | Endpoint | Description |
| GET | /api/admin/reports | View All Reports |
| PUT | /api/admin/reports/:id | Update Report Status |

## Test Login Credentials

### User
Email: YOUR_USER_EMAIL
Password: YOUR_USER_PASSWORD

### Admin
Email: YOUR_ADMIN_EMAIL
Password: YOUR_ADMIN_PASSWORD

## Project Type

Individual Project

## Project Name

Smart Waste Management System
