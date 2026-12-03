import { Link } from "react-router-dom";
import Button from "./Button";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} />
      <h2>{course.title}</h2>
      <p>{course.shortDescription}</p>
      <p className="course-category">{course.category}</p>
      <p>{course.duration} hours · {course.instructor}</p>
      <Button to={`/courses/${course._id}`}>View details</Button>
    </div>
  );
}

export default CourseCard;