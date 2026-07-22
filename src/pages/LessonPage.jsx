import React from "react";
import Layout from "../components/Layout";
import Quiz from "../components/Quiz";

import lesson from "../content/module-01/lesson-01";

export default function LessonPage() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">
        {lesson.title}
      </h1>

      <h2 className="text-xl font-semibold mb-2">
        Objetivos
      </h2>

      <ul className="list-disc pl-6 mb-6">
        {lesson.objectives.map((objective) => (
          <li key={objective}>
            {objective}
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-2">
        Teoría
      </h2>

      <p className="mb-6">
        {lesson.theory}
      </p>

      <Quiz question={lesson.quiz} />
    </Layout>
  );
}