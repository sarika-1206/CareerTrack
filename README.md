# CareerTrack – Job & Internship Application Manager

CareerTrack is a MERN stack web application that helps users manage and track their job and internship applications in one place.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Add new job and internship applications
- View all applications
- Edit application details
- Delete applications
- Search applications by company or job role
- Filter applications by status
- Dashboard with application statistics
- User profile page
- Input validation and error handling

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- React Router
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Testing**
- Jest
- Supertest

## Project Structure

```text
CareerTrack/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── index.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd CareerTrack/frontend
npm install
npm run dev
```

Open the frontend URL displayed in your terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/applications` | Get applications |
| POST | `/api/applications` | Add application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

Application endpoints require JWT authentication.

## Running Backend Tests

Navigate to the backend folder:

```bash
cd backend
npm test
```

Run tests with coverage:

```bash
npx jest --coverage --runInBand
```

The project currently includes 18 passing backend tests.

## Security

- Passwords are hashed before storage.
- JWT authentication protects application routes.
- Application records are associated with their respective users.
- Environment variables are used for sensitive configuration.
- Input validation is implemented for application data.

## Future Improvements

- Deployment with a public URL
- Email notifications
- Advanced application analytics
- Resume management
- Interview scheduling

## Author

Developed as part of a Software Developer Internship practical assessment.