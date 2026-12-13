# CareerTrack – Job & Internship Application Manager

A full-stack MERN application that helps users organize, manage, and track their job and internship applications in one place.

## Live Demo

- **Live Application:** https://career-track-ukuh.vercel.app/
- **GitHub Repository:** https://github.com/sarika-1206/CareerTrack

## Features

- **User Authentication:** Secure registration and login using JWT authentication and password hashing.
- **Dashboard Analytics:** View total applications, interviews, rejections, and offers.
- **Application Management:** Add, view, edit, and delete job or internship applications.
- **Application Status Tracking:** Track applications through Applied, Shortlisted, Interview, Selected, and Rejected statuses.
- **Search and Filtering:** Easily find applications using search and status filters.
- **Interview Scheduling:** Record interview dates and view upcoming interviews.
- **Profile Management:** Access your profile and manage your account.
- **Responsive Design:** User-friendly interface across different screen sizes.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Tools & Deployment
- Git and GitHub
- Vercel
- Jest
- Supertest

## Project Structure

```text
CareerTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── index.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sarika-1206/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd CareerTrack/frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Backend Testing

The backend includes automated API tests using Jest and Supertest.

Run the following commands:

```bash
cd backend
npm test
```

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Environment variables are used for sensitive configuration.
- Environment files are excluded using the `.gitignore` file.

## Deployment

- **Frontend:** Vercel
- **Backend:** Vercel
- **Database:** MongoDB Atlas

## Application Screenshots

### Login Page

<img width="1916" height="867" alt="Login Page" src="https://github.com/user-attachments/assets/adeb7ecb-90c6-4946-a66d-634d1483fc28" />

### Dashboard Page

<img width="1917" height="766" alt="Dashboard Page" src="https://github.com/user-attachments/assets/bbe08a6f-4a30-4537-b9eb-564a5fe7dc80" />

### Add New Application

<img width="1917" height="867" alt="Add New Application" src="https://github.com/user-attachments/assets/14aaee59-9b7d-421d-8d0c-3541ed2a6942" />

### Application Management

<img width="1917" height="428" alt="Application Management" src="https://github.com/user-attachments/assets/6164a2dd-9584-4a65-b33e-cbde67c90c1b" />

## AI-Assisted Development (Code0)

During the development of CareerTrack, I used the Code0 VS Code Extension to review my code, identify potential improvements, and understand software development best practices.

### Activity 1: Project Architecture and Code Quality Review

- **Task:** Used Code0 to review the CareerTrack MERN application structure, code organization, validation, error handling, security, and testing.
- **How Code0 helped:** Identified existing good practices and suggested improvements, including centralized error handling, stronger input validation, restricted CORS, and additional automated tests.
- **Independent Verification:** Reviewed the suggested areas against the existing source code and confirmed the application's core functionality through manual testing.
- **Outcome:** Gained a clearer understanding of software quality, maintainability, and security improvements.

### Activity 2: Authentication and Security Review

- **Task:** Used Code0 to review user registration, login, password hashing, JWT generation and verification, and authorization.
- **How Code0 helped:** Identified security improvement opportunities, including JWT storage, password-strength requirements, CORS restrictions, and login rate limiting.
- **Independent Verification:** Checked the existing bcrypt implementation, JWT verification middleware, protected routes, and user-specific application access.
- **Outcome:** Improved my understanding of authentication security and identified defensive improvements for the application.

### Activity 3: API Validation and Error Handling Review

- **Task:** Used Code0 to inspect backend API routes and controllers, focusing on registration, login, application CRUD operations, input validation, and error handling.
- **How Code0 helped:** Identified edge cases involving invalid input types, partial date updates, duplicate registrations, JWT user ID validation, and inconsistent error responses.
- **Independent Verification:** Reviewed the identified controller and middleware sections and compared the suggestions with the existing API implementation.
- **Outcome:** Identified improvements to make API behavior more consistent, reliable, and maintainable.

### Activity 4: Automated Testing and Test Coverage Review

- **Task:** Used Code0 to review the existing Jest and Supertest backend test suite.
- **How Code0 helped:** Identified existing test coverage and missing scenarios involving authentication, duplicate registration, password hashing, user ownership isolation, invalid inputs, and database errors.
- **Independent Verification:** Compared the reported test gaps with the existing test file and confirmed the previously passing backend test suite.
- **Outcome:** Developed a clearer understanding of test coverage and identified additional test cases needed to improve application reliability.

### Activity 5: React Frontend Code Quality and UI Review

- **Task:** Used Code0 to review React components, state management, API integration, form validation, loading states, responsive design, and accessibility.
- **How Code0 helped:** Suggested improvements such as centralized authentication handling, reusable form components, mutation loading states, accessible input labels, better error messages, and responsive layouts.
- **Independent Verification:** Reviewed the reported frontend files and compared the suggestions with the existing implementation.
- **Outcome:** Identified opportunities to improve frontend maintainability, usability, performance, and accessibility.

### Overall Experience

Code0 helped me review my application from different perspectives, identify areas for improvement, and better understand professional software development practices. I independently reviewed its suggestions and verified the application's functionality.

## Developer

**Sarika G**

- **GitHub:** https://github.com/sarika-1206
- **LinkedIn:** https://www.linkedin.com/in/sarika-g-891027382

---

**CareerTrack – Organize your applications. Track your progress. Stay career-ready.**
