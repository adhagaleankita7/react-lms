import { useParams } from "react-router-dom";
import courses from "../data/courses";

function LessonView() {
  const { courseId, lessonId } = useParams();

  const course = courses.find((c) => c.id == courseId);
  const lesson = course?.lessons.find((l) => l.id == lessonId);

  if (!lesson) return <h2>Lesson not found</h2>;

  return (
    <div>
      <h2>{lesson.title}</h2>
      <p>{lesson.content}</p>
    </div>
  );
}

export default LessonView;
