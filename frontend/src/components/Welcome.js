import React from "react";

/**
 * Composant Welcome - Page d'accueil du quiz
 */
function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <h2>Bienvenue au Quiz Technique !</h2>
      <p>
        Vous allez répondre à une série de questions sur différents sujets
        techniques
        <br />
        incluant ReactJS, Java, Spring Boot, SQL et bien plus encore.
        <br />
        <br />
        Bonne chance !
      </p>
      <button className="btn-start" onClick={onStart}>
        Démarrer le Quiz
      </button>
    </div>
  );
}

export default Welcome;
