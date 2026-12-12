## AI Resume Analyzer
# ResumeIQ – AI Resume Analyzer 🚀

An AI-powered resume analysis platform designed to help students and job seekers improve their resumes, evaluate their skills, and become more prepared for job opportunities.

ResumeIQ uses Artificial Intelligence to analyze resumes, provide meaningful feedback, identify strengths and weaknesses, and help users improve their resumes.

---

## 📌 About the Project

ResumeIQ is a MERN-stack web application that simplifies resume evaluation using AI.

Users can upload their PDF resumes and receive AI-generated analysis, including resume scoring, ATS-related feedback, strengths, weaknesses, and improvement suggestions.

The goal is to help students and job seekers understand how their resumes can be improved and make better career decisions.

## ✨ Key Features

### Authentication
- User registration and login.
- Secure authentication.
- Individual user accounts.

### Resume Management
- Upload PDF resumes.
- Cloud-based resume storage using Cloudinary.
- View previously uploaded resumes.
- Delete uploaded resumes.

### AI Resume Analysis
- AI-powered resume analysis using Google Gemini.
- Overall resume scoring out of 100.
- ATS-related evaluation.
- Identification of resume strengths and weaknesses.
- Skill gap identification.
- Personalized improvement suggestions.

### User Profile
- User profile management.
- Account information.

*Feature availability depends on the current implementation and frontend integration progress.*

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Frontend Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| AI Integration | Google Gemini |
| Cloud Storage | Cloudinary |
| API Communication | Axios |
| API Testing | API Tester |

---

## 📂 Project Structure

```text
ResumeIQ/
│
├── api-tester/              # Backend API testing
│
├── client/                  # React frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/                  # Express backend
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── uploads/
│   │   └── server.js
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Application Workflow

1. User registers or logs into ResumeIQ.
2. User uploads a PDF resume.
3. Backend processes the uploaded resume.
4. Resume PDF is stored in Cloudinary.
5. Resume content is extracted for analysis.
6. Extracted content is sent to Google Gemini.
7. Gemini generates structured resume analysis and feedback.
8. Analysis results are stored in MongoDB.
9. Users can access their resume analysis and manage uploaded resumes.

---

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd ResumeIQ
```

### 2. Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Configure your backend environment variables using the required values from your backend configuration.

Typical services required:

- MongoDB connection.
- Cloudinary credentials.
- Google Gemini API key.
- Authentication configuration.

Create your `.env` file using the variable names expected by the backend source code.

Start the backend using the appropriate script defined in `server/package.json`.

### 3. Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a frontend environment file:

```env
VITE_API_URL=YOUR_BACKEND_API_URL
```

Use the actual API base URL expected by the frontend configuration.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔐 Environment Variables

ResumeIQ uses separate environment configurations for its frontend and backend.

**Backend**

The backend requires configuration for:

- MongoDB.
- Cloudinary.
- Google Gemini.
- Authentication.

Refer to the backend configuration and `.env.example` for exact variable names.

**Frontend**

The frontend uses Vite environment variables for backend API communication.

Never expose API secrets, database credentials, or private tokens in frontend environment variables.

Never commit actual `.env` files to GitHub.

---

## 📸 Screenshots

Screenshots of the application will be added as frontend development progresses.

| Page | Preview |
|---|---|
| Login | Coming Soon |
| Registration | Coming Soon |
| Dashboard | Coming Soon |
| Resume Upload | Coming Soon |
| AI Analysis | Coming Soon |
| User Profile | Coming Soon |

---

## 🔮 Future Enhancements

Potential future improvements include:

- More detailed ATS compatibility analysis.
- Job description and resume matching.
- Skill gap recommendations.
- Resume improvement guidance.
- Enhanced analytics dashboard.
- Additional resume insights and reporting.

---

## 🎯 Project Goals

ResumeIQ aims to:

- Make resume evaluation more accessible.
- Help students understand their resume quality.
- Provide actionable AI-powered feedback.
- Help job seekers identify areas for improvement.
- Simplify the resume analysis process.

---

## 👨‍💻 Author

**Developer:** Your Name

**GitHub:** [Your GitHub Profile](YOUR_GITHUB_PROFILE_URL)

---

## 📄 License

A license has not yet been specified for this project.

---

⭐ If you find ResumeIQ interesting, consider giving the repository a star!

**ResumeIQ – Analyze. Improve. Get Hired.**