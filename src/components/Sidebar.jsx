import { Link } from "react-router-dom";

export default function Sidebar({
  lessons,
  completed
}) {
  return (
    <aside className="
      w-72
      bg-slate-900
      text-white
      min-h-screen
      p-4
    ">
      <h1 className="text-xl font-bold mb-6">
        React Pro
      </h1>

      {lessons.map((lesson) => (
        <Link
          key={lesson.id}
          to={`/lesson/${lesson.id}`}
          className="
            block
            py-2
          "
        >
          {completed.includes(lesson.id)
            ? "✅"
            : "○"}
          {" "}
          {lesson.title}
        </Link>
      ))}
    </aside>
  );
}