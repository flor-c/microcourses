import courses from "../data/courses";
import CourseCard from "../components/CourseCard";

function HomePage() {
  return (
    <div className="all-courses">
      <h1>All Courses</h1>
      <div className="course-list">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;