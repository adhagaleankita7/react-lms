import { Link } from "react-router-dom";

function LessonList({ lessons, courseId }) {
  return (
    <ul>
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          <Link to={`/course/${courseId}/lesson/${lesson.id}`}>
            {lesson.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default LessonList;
