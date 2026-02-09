import React, { useState } from 'react';
import './App.css';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Results from './components/Results';

/**
 * Composant principal de l'application QuizApp
 * Gère les états: 'welcome', 'quiz', 'results'
 */
function App() {
  const [appState, setAppState] = useState('welcome'); // welcome, quiz, results
  const [quizResult, setQuizResult] = useState(null);

  /**
   * Démarre le quiz
   */
  const startQuiz = () => {
    setAppState('quiz');
    setQuizResult(null);
  };

  /**
   * Affiche les résultats du quiz
   */
  const showResults = (result) => {
    setQuizResult(result);
    setAppState('results');
  };

  /**
   * Redémarre le quiz
   */
  const restartQuiz = () => {
    setAppState('welcome');
    setQuizResult(null);
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>QuizApp</h1>
          <p>Testez vos connaissances techniques</p>
        </div>

        {appState === 'welcome' && <Welcome onStart={startQuiz} />}
        {appState === 'quiz' && <Quiz onComplete={showResults} />}
        {appState === 'results' && <Results result={quizResult} onRestart={restartQuiz} />}
      </div>
    </div>
  );
}

export default App;
