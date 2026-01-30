import { useState } from 'react';
import './App.css'; 

function Quiz({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswerClick = (isCorrect) => {
    if (isCorrect) setScore(score + 1);
    
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="quiz-container">
      {showScore ? (
        <div className="score-section">
          <h2>Has acertado {score} de {questions.length}</h2>
          <button onClick={() => window.location.reload()}>Jugar de nuevo</button>
        </div>
      ) : (
        <>
          <div className="question-section">
            <h3>Pregunta {currentQuestion + 1}/{questions.length}</h3>
            <p>{questions[currentQuestion].question}</p>
          </div>
          <div className="answer-section">
            {questions[currentQuestion].answers.map((answer, index) => (
              <button key={index} onClick={() => handleAnswerClick(answer.isCorrect)}>
                {answer.text}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Quiz;
