import React, { useState, useEffect } from "react";
import axios from "axios";
import Question from "./Question";

const API_BASE_URL = "http://localhost:8080/api/quiz";

/**
 * Composant Quiz - Gère le déroulement du quiz
 */
function Quiz({ onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  /**
   * Charge les questions au montage du composant
   */
  useEffect(() => {
    fetchQuestions();
  }, []);

  /**
   * Récupère les questions depuis l'API
   */
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_BASE_URL);
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError(
        "Erreur lors du chargement des questions. Vérifiez que le backend est lancés.",
      );
      setLoading(false);
      console.error("Erreur:", err);
    }
  };

  /**
   * Gère la sélection d'une réponse
   */
  const handleAnswerSelect = (questionId, answerId) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: answerId,
    });
  };

  /**
   * Navigation vers la question précédente
   */
  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  /**
   * Navigation vers la question suivante
   */
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  /**
   * Soumet le quiz et calcule le score
   */
  const handleSubmit = async () => {
    // Vérifier que toutes les questions ont une réponse
    const unansweredQuestions = questions.filter((q) => !userAnswers[q.id]);
    if (unansweredQuestions.length > 0) {
      alert(
        `Veuillez répondre à toutes les questions. ${unansweredQuestions.length} question(s) non répondue(s).`,
      );
      return;
    }

    try {
      setSubmitting(true);

      // Préparer les données à envoyer
      const submission = {
        answers: Object.entries(userAnswers).map(([questionId, answerId]) => ({
          questionId: parseInt(questionId),
          answerId: answerId,
        })),
      };

      // Envoyer au backend
      const response = await axios.post(`${API_BASE_URL}/submit`, submission);

      // Afficher les résultats
      onComplete(response.data);
    } catch (err) {
      alert("Erreur lors de la soumission du quiz. Veuillez réessayer.");
      console.error("Erreur:", err);
      setSubmitting(false);
    }
  };

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Chargement des questions...</p>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
      </div>
    );
  }

  // Vérifier qu'il y a des questions
  if (questions.length === 0) {
    return (
      <div className="error">
        <p>Aucune question disponible.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnsweredCurrent = userAnswers[currentQuestion.id] !== undefined;
  const allAnswered =
    questions.length > 0 &&
    questions.every((q) => userAnswers[q.id] !== undefined);

  return (
    <div className="quiz-content">
      {/* Barre de progression */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Informations sur la question */}
      <div className="question-info">
        <span className="question-number">
          Question {currentQuestionIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Question actuelle */}
      <Question
        question={currentQuestion}
        selectedAnswer={userAnswers[currentQuestion.id]}
        onAnswerSelect={handleAnswerSelect}
      />

      {/* Navigation */}
      <div className="navigation">
        <button
          className="btn-nav"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          ← Précédent
        </button>

        {isLastQuestion ? (
          <button
            className="btn-submit"
            onClick={handleSubmit}
            disabled={!allAnswered || !hasAnsweredCurrent || submitting}
            title={
              !allAnswered
                ? "Veuillez répondre à toutes les questions"
                : undefined
            }
          >
            {submitting ? "Envoi..." : "Terminer et voir les résultats"}
          </button>
        ) : (
          <button
            className="btn-nav"
            onClick={handleNext}
            disabled={!hasAnsweredCurrent}
            title={
              !hasAnsweredCurrent
                ? "Veuillez sélectionner une réponse"
                : undefined
            }
          >
            Suivant →
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
