# CareerTrack – Job & Internship Application Manager

A full-stack MERN application that helps users organize, manage, and track their job and internship applications in one place.

## 🌐 Live Demo

**Live Application:** https://career-track-ukuh.vercel.app/

**GitHub Repository:** https://github.com/sarika-1206/CareerTrack

## ✨ Features

- **User Authentication:** Secure registration and login using JWT authentication and password hashing.
- **Dashboard Analytics:** View total applications, interviews, rejections, and offers.
- **Application Management:** Add, view, edit, and delete job or internship applications.
- **Application Status Tracking:** Track applications through Applied, Shortlisted, Interview, Selected, and Rejected statuses.
- **Search and Filtering:** Easily find applications using search and status filters.
- **Interview Scheduling:** Record interview dates and view upcoming interviews.
- **Profile Management:** Access your profile and manage your account.
- **Responsive Design:** User-friendly interface across different screen sizes.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

**Database**
- MongoDB Atlas
- Mongoose

**Tools & Deployment**
- Git and GitHub
- Vercel
- Jest
- Supertest

## 📂 Project Structure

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

## ⚙️ Installation and Setup

### 1. Clone the repository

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

## 🧪 Backend Testing

The backend includes automated API tests using Jest and Supertest.

Run:

```bash
cd backend
npm test
```

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Environment variables are used for sensitive configuration.
- Environment files are excluded from Git using `.gitignore`.

## 🚀 Deployment

- Frontend: Vercel
- Backend: Vercel
- Database: MongoDB Atlas

## 👩‍💻 Developer

**Sarika G**

GitHub: https://github.com/sarika-1206

LinkedIn: https://www.linkedin.com/in/sarika-g-891027382

---

*CareerTrack – Organize your applications. Track your progress. Stay career-ready.*
