Zuvomo MERN Authentication System

A complete MERN stack authentication system with JWT, Google & LinkedIn login, OTP-based password reset, profile management, and professional UI/UX.

🔑 Features

Signup & Login with form validation

JWT Authentication (protected routes)

Forgot Password with OTP (email verification)

Change Password (with old password validation)

Google Login (OAuth 2.0)

LinkedIn Login (OAuth 2.0)

Profile Management (DOB, phone, country → state → city, profile image, interests)

Responsive UI with Tailwind/MUI

Toast notifications for success/error

MongoDB Atlas for cloud database

🛠 Tech Stack

Frontend: React.js, React Router, Tailwind/MUI, Axios, React-Toastify, React-Select

Backend: Node.js, Express.js, JWT, Bcrypt, Passport (Google & LinkedIn OAuth), Nodemailer

Database: MongoDB (Atlas)

⚙️ Setup Instructions
1️⃣ Clone Repository
git clone https://github.com/your-username/your-repo-link.git
cd your-repo-link

2️⃣ Backend Setup
cd server
npm install


Create a .env file inside server/:

PORT=5000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret_key

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# LinkedIn OAuth
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Mail (for OTP reset)
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password


Start server:

npm run dev

3️⃣ Frontend Setup
cd client
npm install
npm start


The app should now be running on http://localhost:3000
.
