# Book Tracker – Springboard Capstone

A full-stack Springboard Software Engineering Capstone project that allows users to search books via the Open Library API, save favorites, view a favorites list, and remove favorites. Favorites are persisted in MongoDB.

---

## Tech Stack

Frontend:
- React (Create React App)

Backend:
- Node.js
- Express
- MongoDB (Mongoose)

External API:
- Open Library Search API

---

## Current Features

- Search books by keyword (title/author/phrase)
- Display multiple search results
- Save books to Favorites (MongoDB)
- View Favorites list
- Remove Favorites

---

## Notes for Reviewers

A Login/Signup modal is included as demo-only UI to communicate planned extensibility.  
Authentication is not enforced in the current scope. Core functionality is fully usable without login.

---

## Project Structure

Capstone-Project/
- client/  (React frontend)
- server/  (Express + Mongo backend)
  - controllers/
  - models/
  - routes/
  - app.js
  - server.js
- README.md

---

## Environment Variables

Create this file:

server/.env

Add these lines:

MONGO_URI=mongodb://127.0.0.1:27017/booktracker  
PORT=3001

(If using MongoDB Atlas, replace MONGO_URI with your Atlas connection string.)

---

## Install (One Time)

From the project root:

npm install  
npm run install:all

---

## Run Both Client + Server (One Command)

From the project root:

npm run dev

Frontend: http://localhost:3000  
Backend: http://localhost:3001

---

## API Endpoints

- GET /api/books/search?q=keyword
- GET /api/books/favorites
- POST /api/books/save
- DELETE /api/books/:id

---

## Troubleshooting

If .gitignore didn’t remove files you already committed:

git rm -r --cached node_modules  
git rm -r --cached client/node_modules  
git rm -r --cached server/node_modules  
git rm --cached server/.env  
git commit -m "Fix gitignore + remove tracked local files"  
git push
