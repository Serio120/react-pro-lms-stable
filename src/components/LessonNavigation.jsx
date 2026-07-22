import { Link } from "react-router-dom";

export default function LessonNavigation({
  previous,
  next
}) {
  return (
    <div className="
      flex
      justify-between
      mt-10
    ">
      {previous ? (
        <Link
          to={`/lesson/${previous}`}
        >
          ← Anterior
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          to={`/lesson/${next}`}
        >
          Siguiente →
        </Link>
      )}
    </div>
  );
}