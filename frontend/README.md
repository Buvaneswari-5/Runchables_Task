RUNCHABLES REACT REDIS TASK

Project Overview:

This is a full-stack web application developed as part of the Runchables Final Practical Assessment.  
The project demonstrates modern web development practices using React, MongoDB, and Redis, focusing on clean UI design, proper data flow, and performance optimization through caching.

The application allows users to create messages, store them in a database, cache the data using Redis, and manage cached data independently.

TECHNOLOGY STACK :

Frontend :
React – Component-based UI development
Vite – Fast build tool and development server
React Router DOM – Client-side routing
Axios – HTTP client for API communication
Tailwind CSS – Utility-first CSS framework

Backend :
Node.js – JavaScript runtime
Express.js – Web framework
MongoDB – NoSQL database for persistent storage
Mongoose – MongoDB object modeling
Redis – In-memory caching system
CORS – Cross-origin resource sharing

FEATURES IMPLEMENTED:

Core Functionality :
Message creation with subject and content
Persistent data storage using MongoDB
Database message listing
Push database data to Redis cache
View Redis cached data separately
Clear Redis cache from UI
Clean and professional UI design

Technical Features :
RESTful API architecture
Error handling and validation
Loading states for better UX
Responsive design
Seamless navigation between pages

PROJECT STRUCTURE :

    runchables-react-redis-task/
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   │   └── Navbar.jsx
    │   │   ├── pages/
    │   │   │   ├── CreateMessage.jsx
    │   │   │   ├── DatabaseMessages.jsx
    │   │   │   └── RedisMessages.jsx
    │   │   ├── api/
    │   │   │   └── axios.js
    │   │   ├── App.jsx
    │   │   ├── main.jsx
    │   │   └── index.css
    │   ├── package.json
    │   └── vite.config.js
    └── backend/
    ├── src/
    │   ├── config/
    │   │   ├── db.js
    │   │   └── redis.js
    │   ├── controllers/
    │   │   └── messageController.js
    │   ├── models/
    │   │   └── Message.js
    │   ├── routes/
    │   │   └── messageRoutes.js
    │   └── server.js
    ├── .env
    └── package.json

GETTING STARTED

Prerequisites :
Node.js (v18 or higher)
MongoDB (running locally)
Redis (running locally)
npm package manager

INSTALLATION & SETUP

Clone the Repository:
git clone <repository-url>
cd runchables-react-redis-task

Backend Setup:
cd backend
npm install

Frontend Setup:
cd frontend
npm install

ENVIRONMENT CONFIGURATION :

Create a `.env` file inside the `backend` directory:
.env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/runchables
REDIS_URL=redis://127.0.0.1:6379

RUNNING THE APPLICAION

Start Backend Server:
cd backend
npm run dev

Expected Output:
Server running on port 5000
MongoDB Connected Successfully
Redis Connected Successfully

Start Frontend Server:
cd frontend
npm run dev

Expected Output:
VITE v7.x ready
➜ Local: http://localhost:5173/

Application Access:
Frontend: [http://localhost:5173](http://localhost:5173)
Backend API: [http://localhost:5000](http://localhost:5000)

User Workflow:
Create a message → Stored in MongoDB
View database messages
Push messages to Redis cache
View Redis cached messages
Clear Redis cache

API Endpoints:

    | Method | Endpoint              | Description              |
    | ------ | --------------------- | ------------------------ |
    | POST   | `/api/messages`       | Save message to database |
    | GET    | `/api/messages`       | Fetch database messages  |
    | POST   | `/api/push-to-redis`  | Push data to Redis       |
    | GET    | `/api/redis/messages` | Fetch Redis cached data  |
    | DELETE | `/api/redis/clear`    | Clear Redis cache        |

UI Features:
Gradient headers for page identification
Card-based layout
Hover and transition effects
Loading indicators
Fully responsive design
Clean typography and spacing

Assessment Criteria Coverage:
Code Quality
UI/UX Clarity
Responsiveness
Performance with Redis caching
Clear documentation

Developed by : Buvaneswari B
Purpose : Runchables Web Designer – Final Practical Assessment
Date : February 2026
