import CourseList from "../components/CourseList";
import courses from "../data/courses";

function Home() {
  return (
    <div>
      <h2>Courses</h2>
      <CourseList courses={courses} />
    </div>
  );
}

export default Home;
