# Contact Form Project
Full Stack Contact Form Project - By Revathi
## output example ##
<img width="929" height="912" alt="Screenshot 2025-09-10 185920" src="https://github.com/user-attachments/assets/de9d0668-2182-455f-8162-d0456cc70c05" />

📁 Project Structure:
---------------------
- client/   → React frontend
- server/   → Node.js backend with MongoDB

This project allows users to submit a contact form and save the data to MongoDB.

🔹 How to Run the Project (Step-by-Step)
1️⃣ FRONTEND (React)
---------------------
1. Open a terminal
2. Go to the client folder:
   cd client
3. Install frontend packages:
   npm install
4. Install react-icons (for form icons):
   npm install react-icons
5. Start the React app:
   npm start
The React app will open in your browser at:
→ http://localhost:3000 (or 3001 if the port is busy)

2️⃣ BACKEND (Node.js + Express + MongoDB)
-----------------------------------------
1. Open another terminal
2. Go to the server folder:
   cd server
3. Install backend packages:
   npm install
4. Start the backend server:
   node server.js

It will run on:
→ http://localhost:3000 (or as defined in your .env)

⚠️ Important:
-------------
- MongoDB must be running locally (on port 27017)
- If not installed, install MongoDB Community Edition
- Make sure the `.env` file exists in the server folder with:

   MONGO_URI=mongodb://127.0.0.1:27017/contactFormDB
   PORT=3000

✅ Notes:
---------
- `node_modules` folders are removed to reduce ZIP size.
- Run `npm install` in both folders (client & server) to restore dependencies.
- This form includes icon styling, input validation, and success alerts.

