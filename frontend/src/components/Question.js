import React from "react";

/**
 * Composant Question - Affiche une question et ses réponses
 */
function Question({ question, selectedAnswer, onAnswerSelect }) {
  return (
    <div className="question">
      <h3 className="question-text">{question.questionText}</h3>

      <ul className="answers-list">
        {question.answers.map((answer) => (
          <li
            key={answer.id}
            className={`answer-option ${selectedAnswer === answer.id ? "selected" : ""}`}
            onClick={() => onAnswerSelect(question.id, answer.id)}
          >
            <input
              type="radio"
              id={`answer-${answer.id}`}
              name={`question-${question.id}`}
              checked={selectedAnswer === answer.id}
              onChange={() => onAnswerSelect(question.id, answer.id)}
            />
            <label htmlFor={`answer-${answer.id}`}>{answer.answerText}</label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;
