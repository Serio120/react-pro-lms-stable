import { useState } from "react";

export default function Quiz({
  question
}) {
  const [selected, setSelected] =
    useState(null);

  const [result, setResult] =
    useState(null);

  const validate = () => {
    setResult(
      selected === question.correct
    );
  };

  return (
    <div className="
      mt-8
      bg-white
      p-4
      rounded
    ">
      <h3>
        {question.question}
      </h3>

      {question.answers.map(
        (answer, index) => (
          <label
            key={index}
            className="block"
          >
            <input
              type="radio"
              checked={
                selected === index
              }
              onChange={() =>
                setSelected(index)
              }
            />

            {answer}
          </label>
        )
      )}

      <button
        onClick={validate}
        className="
          bg-blue-600
          text-white
          px-4
          py-2
          mt-3
        "
      >
        Comprobar
      </button>

      {result === true && (
        <p>
          ✅ Correcto
        </p>
      )}

      {result === false && (
        <p>
          ❌ Incorrecto
        </p>
      )}
    </div>
  );
}