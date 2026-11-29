# MicroCourses

A full-stack MERN web application for browsing online courses, built as the assessment project for the TAFE NSW Back-End Web Development micro-credential.

> **Status: in progress.** The React front end is complete and runs on local mock data. The Node.js/Express API and MongoDB database are being built next.

## What it does

MicroCourses is a fictional learning platform with a diverse catalogue, from sourdough baking and conversational Spanish to personal finance and web development.

- **Home page:** a responsive grid of course cards showing an image, title, short description and hours to complete
- **Course detail page:** full description, list of modules with durations, and an enrol button
- **Not found handling:** unknown URLs and invalid course ids show a friendly message with a link back home

## Tech stack

| Layer | Technology | Status |
|---|---|---|
| Front end | React (Vite), React Router | Done |
| Styling | CSS (mobile-first, Grid and Flexbox) | Done |
| Back end | Node.js, Express | In progress |
| Database | MongoDB, Mongoose | In progress |

## Key decisions

- **Data shape designed first.** The mock data in `client/src/data/courses.js` matches the planned MongoDB documents, with modules embedded in each course. Switching to the real API only changes where the data comes from, not the components.
- **Reusable components.** `CourseCard`, `ModuleList`, `Button` and `Header` are each used independently of the page they sit in. `Button` renders as a link or a button depending on its props.
- **Mobile-first CSS.** Base styles target phones (one column), and `min-width` media queries add two columns on tablet and three on desktop.
- **Vite instead of Create React App.** Create React App is deprecated, so the project uses Vite with the educator's approval.

## Project structure

```
microcourses/
  client/                 React front end
    src/
      components/         CourseCard, ModuleList, Button, Header
      pages/              HomePage, CourseDetailPage, NotFoundPage
      data/courses.js     Mock course data (to be replaced by the API)
      App.jsx             Routes
  server/                 Express API (coming next)
```

## Running it locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/flor-c/microcourses.git
cd microcourses/client
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

## What's next

1. Express API with endpoints to list courses, get one course and add a course
2. MongoDB Atlas database with a Mongoose schema
3. Connect the React front end to the API, with loading and error states
4. Caching to speed up repeated course requests
5. Documented load balancing and high availability strategy

## Author

Florencia Cief · [florcief.com](https://florcief.com) · [GitHub](https://github.com/flor-c) · [LinkedIn](https://linkedin.com/in/flor-cief)
