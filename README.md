# Insiderjobs: Full-Stack Job Portal

A MERN stack job portal where recruiters post jobs and job seekers apply.

**Live demo:** https://job-portal-qryp.vercel.app/

## Features
- Recruiter sign up and login, with company logo upload
- Recruiter dashboard: add jobs, manage jobs, and show or hide a job
- Job seeker login with Clerk
- Browse all visible jobs and view job details
- Apply for a job and view the list of applied jobs
- Clerk webhooks keep users in sync with MongoDB

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Quill
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** Clerk for job seekers, JWT for recruiters
- **Storage:** Cloudinary for images
- **Monitoring:** Sentry
- **Deployment:** Vercel

## Run Locally
1. Clone the repo.
2. Create `server/.env` and `client/.env` using the `.env.example` files.
3. Start the backend:
   cd server
   npm install
   node server.js
4. Start the frontend:
   cd client
   npm install
   npm run dev

## Screenshots
![Home page](screenshots/home.png)

![Job details](screenshots/job-page.png)

![Recruiter dashboard](screenshots/dashboard.png)

## Credits
Built by Aditi Mandal, following the GreatStack tutorial "Build Full Stack Job Portal App with React JS, Express JS, Node JS, Clerk Auth and Sentry", with my own changes to the code.