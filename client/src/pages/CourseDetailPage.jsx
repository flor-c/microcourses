import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCourse } from "../api/courses";
import ModuleList from "../components/ModuleList";
import Button from "../components/Button";

function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    getCourse(id)
      .then((data) => setCourse(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading course...</p>;
  }

  if (error) {
    const notFound = error.status === 404 || error.status === 400;

    return (
      <div className="course-detail">
        <h1>{notFound ? "Course not found" : "Something went wrong"}</h1>
        {!notFound && <p>Could not load this course: {error.message}</p>}
        <Link to="/">Back to all courses</Link>
      </div>
    );
  }

  return (
    <div className="course-detail">
      <Link to="/" className="back-link">
        ← Back to all courses
      </Link>
      <img src={course.image} alt={course.title} />
      <h1>{course.title}</h1>
      <p className="course-meta">
        {course.category} · {course.duration} hours · Taught by {course.instructor}
      </p>
      <p>{course.description}</p>

      <h2>What you'll learn</h2>
      <ModuleList modules={course.modules} />

      <Button onClick={() => setEnrolled(true)} disabled={enrolled}>
        {enrolled ? "Enrolled" : "Enrol now"}
      </Button>
      {enrolled && (
        <p className="enrol-message">You're enrolled in {course.title}!</p>
      )}
    </div>
  );
}

export default CourseDetailPage;