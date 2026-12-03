import { useEffect, useState } from "react";
import { getCourses } from "../api/courses";
import CourseCard from "../components/CourseCard";

function HomePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const term = search.trim().toLowerCase();
  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(term) ||
      course.category.toLowerCase().includes(term)
  );

  if (loading) {
    return <p className="status-message">Loading courses...</p>;
  }

  if (error) {
    return (
      <p className="status-message error">
        Could not load courses: {error}. Please try again later.
      </p>
    );
  }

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
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;