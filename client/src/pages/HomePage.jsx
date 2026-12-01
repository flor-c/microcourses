import { useState } from "react";
import courses from "../data/courses";
import CourseCard from "../components/CourseCard";

function HomePage() {
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(term) ||
      course.category.toLowerCase().includes(term)
  );

  return (
    <div className="all-courses">
      <h1>All Courses</h1>

      <label htmlFor="course-search" className="search-label">
        Search courses
      </label>
      <input
        id="course-search"
        type="search"
        className="search-input"
        placeholder="Search by title or category"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredCourses.length === 0 ? (
        <p className="no-results">No courses match "{search}".</p>
      ) : (
        <div className="course-list">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;