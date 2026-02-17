import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import questions from "./Questions";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const answers = state?.answers || {};

  let score = 0;
  questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) {
      score++;
    }
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Result</h1>
      <h2>Your Score: {score} / {questions.length}</h2>

      {questions.map((q, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <p><strong>{q.question}</strong></p>
          <p>Your Answer: {answers[index] || "Not Answered"}</p>
          <p>Correct Answer: {q.correctAnswer}</p>
        </div>
      ))}

      <button onClick={() => navigate("/")}>Restart Quiz</button>
    </div>
  );
}
