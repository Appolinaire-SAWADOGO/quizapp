import React from 'react';

/**
 * Composant Results - Affiche les résultats du quiz
 */
function Results({ result, onRestart }) {
  if (!result) {
    return <div className="error">Erreur: Aucun résultat disponible.</div>;
  }

  const { score, totalQuestions, percentage } = result;

  /**
   * Détermine le message en fonction du score
   */
  const getMessage = () => {
    if (percentage >= 90) {
      return "🎉 Excellent ! Vous maîtrisez parfaitement ces concepts !";
    } else if (percentage >= 70) {
      return "👏 Très bien ! Vous avez de solides connaissances.";
    } else if (percentage >= 50) {
      return "👍 Pas mal ! Continuez à vous améliorer.";
    } else {
      return "💪 Ne vous découragez pas ! La pratique mène à la perfection.";
    }
  };

  return (
    <div className="results">
      <h2>Résultats du Quiz</h2>
      
      <div className="score-display">
        <div className="score-number">
          {score} / {totalQuestions}
        </div>
        <div className="score-text">
          Réponses correctes
        </div>
        <div className="percentage">
          {percentage.toFixed(1)}%
        </div>
      </div>

      <p className="message">{getMessage()}</p>

      <button className="btn-restart" onClick={onRestart}>
        Recommencer le Quiz
      </button>
    </div>
  );
}

export default Results;
