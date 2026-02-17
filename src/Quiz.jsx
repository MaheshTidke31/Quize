import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "./Questions";
import "./Quiz.css";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const handleOptionChange = (option) => {
    setAnswers({ ...answers, [current]: option });
  };

  const handleSubmit = () => {
    navigate("/result", { state: { answers } });
  };

  return (
    <div className="quiz-container">
      <h2>
        Question {current + 1} / {questions.length}
      </h2>

      <h3>{questions[current].question}</h3>

      {questions[current].options.map((option, index) => (
        <label key={index} className="option">
          <input
            type="radio"
            name={`question-${current}`}
            checked={answers[current] === option}
            onChange={() => handleOptionChange(option)}
          />
          {option}
        </label>
      ))}

      <div className="buttons">
        <button
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          Previous
        </button>

        {current < questions.length - 1 ? (
          <button onClick={() => setCurrent(current + 1)}>Next</button>
        ) : (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
}
