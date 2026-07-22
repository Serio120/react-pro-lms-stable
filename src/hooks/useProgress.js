import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

export function useProgress() {
  const [completed, setCompleted] =
    useState([]);

  useEffect(() => {
    const saved =
      storage.get("react-pro-progress") || [];

    setCompleted(saved);
  }, []);

  const completeLesson = (id) => {
    const updated = [...completed, id];

    setCompleted(updated);

    storage.set(
      "react-pro-progress",
      updated
    );
  };

  return {
    completed,
    completeLesson
  };
}