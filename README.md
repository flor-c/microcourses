# MicroCourses

A full-stack MERN web app for browsing online courses, built for the TAFE NSW Back-End Web Development micro-credential.

Users can see all the courses, search by title or category, open a course to see its modules, and enrol. The data comes from a Node.js and Express API connected to a MongoDB Atlas database.

## Tech stack

| Part | Technology |
|---|---|
| Front end | React (Vite), React Router, CSS (mobile-first, Grid and Flexbox) |
| Back end | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |

## Features

- **Home page:** a responsive grid of course cards with image, title, short description, hours and a link to the details. Includes search by title or category.
- **Course page:** full description, instructor, category, list of modules and an enrol button.
- **Error handling:** loading messages, "course not found" for invalid links, and a clear message if the server is down.
- **Caching:** the API keeps a copy of course data in memory for 60 seconds (see below).

## API endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/courses` | Returns all courses |
| GET | `/courses/:id` | Returns one course (400 if the id is invalid, 404 if not found) |
| POST | `/courses` | Adds a new course (400 if required fields are missing) |
| GET | `/health` | Returns `{"status":"ok"}`, used for load balancer health checks |

## Project structure

```
microcourses/
  client/                  React front end
    src/
      api/courses.js       All calls to the API
      components/          CourseCard, ModuleList, Button, Header
      pages/               HomePage, CourseDetailPage, NotFoundPage
      App.jsx              Routes
  server/                  Express API
    config/db.js           MongoDB connection
    models/Course.js       Course schema
    routes/courseRoutes.js The three endpoints
    data/courses.js        Sample course data
    cache.js               In-memory cache
    seed.js                Loads the sample courses into MongoDB
    server.js              Starts the server
```

## Running it locally

You need **Node.js 20.19+ or 22.12+** and a free **MongoDB Atlas** account.

### 1. Get the code

```bash
git clone https://github.com/flor-c/microcourses.git
cd microcourses
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a file called `.env` inside `server/` with your own Atlas connection string:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<your-cluster>.mongodb.net/microcourses
PORT=5000
```

In Atlas, make sure your IP address is allowed under **Network Access**.

Load the sample courses, then start the server:

```bash
node seed.js
npm run dev
```

The API runs at http://localhost:5000. Check http://localhost:5000/health shows `{"status":"ok"}`.

### 3. Start the front end

Open a **second terminal**:

```bash
cd client
npm install
npm run dev
```

Open the link it shows (usually http://localhost:5173). Both servers must be running at the same time.

## Caching

The API caches course data in memory (`server/cache.js`):

- The first request reads from MongoDB and saves a copy for **60 seconds**. Requests in those 60 seconds get the copy.
- Adding a course with `POST /courses` **clears the cache**, so the new course appears straight away.
- Each response has an `X-Cache` header (`HIT` or `MISS`), and the server terminal logs the time of each request.

In my test, a request from MongoDB took 56.8 ms and a request from the cache took 1.6 to 4.3 ms.

In production I would use **Redis**, a shared cache that all servers can use, together with pagination and database indexes.

## Load balancing (plan)

I would run several copies of the Express server behind a load balancer such as **Nginx**. It would share requests between them using **round robin**, and check the `/health` route to stop sending requests to a server that is down. Auto-scaling would add or remove copies depending on CPU and memory use.

## High availability (plan)

- **App:** several server copies in different availability zones, restarted automatically if they crash (PM2 or Docker).
- **Database:** a MongoDB **replica set** (three copies of the data) with automatic failover, plus Atlas backups to recover from mistakes.

The full explanation is in my project reflection document.

## Project stages

Each component is saved as a Git tag:

| Tag | Stage |
|---|---|
| `component-1` | React front end with mock data |
| `component-2` | Express API with MongoDB |
| `component-3` | Front end connected to the API |

The `main` branch has the finished app, including caching.

## Notes

- I used **Vite** instead of Create React App, because Create React App is no longer maintained.
- I used Claude (Anthropic) as a tutor and coding assistant during this project. Details are in the reflection document.

## Author

Florencia Cief · [florcief.com](https://florcief.com) · [GitHub](https://github.com/flor-c) · [LinkedIn](https://linkedin.com/in/flor-cief)
