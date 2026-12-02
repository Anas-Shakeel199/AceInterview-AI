# AceInterview-AI 🚀

**AI-Powered Mock Interview Preparation Platform**

AceInterview-AI is an intelligent interview preparation platform that helps users practice job interviews through AI-generated questions, interactive mock interviews, and personalized performance feedback.

The platform evaluates interview performance and generates a comprehensive final report covering confidence, communication, and technical skills.

## 🌐 Live Demo

- **Frontend:** https://ace-interview-ai-client.vercel.app/
- **Backend API:** https://ace-interview-ai-server.vercel.app/

## Screenshots

### Landing Page
![Landing Page](client/public/screenshots/landing%20page.png)

### Dashboard
![Dashboard](client/public/screenshots/Dashboard.png)

### Interview Screen
![Interview Screen](client/public/screenshots/Interview%20screen.png)

### Final AI Interview Report
![Final AI Interview Report](client/public/screenshots/Final%20AI%20interview%20report.png)

## ✨ Features

### Authentication & User Management
- User registration and login
- Secure JWT-based authentication
- Access and refresh token management
- HTTP-only authentication cookies
- Google authentication
- User profile management
- Forgot password and password reset functionality

### AI-Powered Interviews
- AI-generated interview questions
- Interactive mock interview sessions
- Answer submission and interview progression
- AI-powered answer evaluation
- Personalized interview feedback
- Comprehensive final interview report

### Performance Analysis
- Confidence score
- Communication score
- Technical score
- Personalized improvement suggestions
- Overall interview performance evaluation

### Dashboard
- Interview management
- View previous interviews
- Access interview reports
- Track interview performance

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Vite
- React Router
- Axios
- Tailwind CSS
- Firebase Authentication
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Zod Validation
- bcrypt
- Firebase Admin SDK

### AI & Integrations
- Google Gemini API
- Groq API
- Cloudinary
- Resend

### Deployment & Tools
- Vercel
- MongoDB Atlas
- Git & GitHub
- Postman
- VS Code

## 🏗️ Project Structure

```text
AceInterview-AI/
│
├── client/                 # React frontend
│
├── server/                 # Node.js / Express backend
│
├── README.md
└── .gitignore
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Anas-Shakeel199/AceInterview-AI.git

cd AceInterview-AI
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

Start the frontend:

```bash
npm run dev
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret

JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

GEMINI_API_KEY=your_gemini_api_key
GROQ_MODEL=your_groq_model

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RESEND_API_KEY=your_resend_api_key
```

Configure the required Firebase Admin credentials for Google authentication according to your local environment.

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

The frontend will run at:

```text
http://localhost:5173
```

## 🔐 Environment Variables

The application requires external service credentials for:

- MongoDB Atlas — Database connection
- Firebase — Google authentication
- Gemini / Groq — AI functionality
- Cloudinary — Media management
- Resend — Email delivery
- JWT — Secure authentication

**Important:** Never commit `.