import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  {
    id: 1,
    question: "During an earthquake, if you are indoors, you should:",
    options: [
      "Run outside immediately",
      "Drop to the floor, take cover under a sturdy desk, and hold on",
      "Stand in a doorway",
      "Get in an elevator to evacuate quickly"
    ],
    answer: 1
  },
  {
    id: 2,
    question: "What does the acronym RACE stand for in a fire emergency?",
    options: [
      "Run, Alert, Contain, Escape",
      "Rescue, Alarm, Contain, Extinguish/Evacuate",
      "Remain, Alert, Call, Extinguish",
      "React, Assess, Call, Escape"
    ],
    answer: 1
  },
  {
    id: 3,
    question: "If you encounter floodwaters while driving, you should:",
    options: [
      "Drive through slowly",
      "Turn around, don't drown",
      "Drive fast to get through quickly",
      "Get out of the car and swim"
    ],
    answer: 1
  }
];

const TrainingQuizzes = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionClick = (index) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    setSelectedOption(index);
    
    if (index === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem', maxWidth: '800px' }}>
      <div style={styles.header}>
        <h1>Safety Knowledge Quiz</h1>
        <p>Test your preparedness for various disaster scenarios.</p>
      </div>

      <div className="glass-card" style={styles.quizContainer}>
        {showResult ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={styles.resultSection}
          >
            <h2>Quiz Completed!</h2>
            <div style={styles.scoreCircle}>
              <span>{score}</span> / {questions.length}
            </div>
            <p style={{ marginBottom: '2rem' }}>
              {score === questions.length ? 'Excellent! You are fully prepared.' : 'Good effort! Review the guidelines and try again.'}
            </p>
            <button className="btn btn-primary" onClick={restartQuiz}>Retake Quiz</button>
            <button className="btn btn-outline" style={{ marginLeft: '1rem' }} onClick={() => window.location.href = '/guidelines'}>Review Guidelines</button>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div style={styles.progress}>
                Question {currentQuestion + 1} of {questions.length}
              </div>
              <h2 style={styles.questionText}>{questions[currentQuestion].question}</h2>
              
              <div style={styles.optionsList}>
                {questions[currentQuestion].options.map((option, index) => {
                  let bgColor = 'var(--color-surface)';
                  let borderColor = '#eee';
                  let color = 'var(--color-text-main)';

                  if (selectedOption !== null) {
                    if (index === questions[currentQuestion].answer) {
                      bgColor = 'rgba(42, 157, 143, 0.1)';
                      borderColor = 'var(--color-success)';
                      color = 'var(--color-success)';
                    } else if (index === selectedOption) {
                      bgColor = 'rgba(230, 57, 70, 0.1)';
                      borderColor = 'var(--color-secondary)';
                      color = 'var(--color-secondary)';
                    }
                  }

                  return (
                    <button 
                      key={index}
                      style={{
                        ...styles.optionButton,
                        backgroundColor: bgColor,
                        borderColor: borderColor,
                        color: color,
                        cursor: selectedOption !== null ? 'default' : 'pointer'
                      }}
                      onClick={() => handleOptionClick(index)}
                      disabled={selectedOption !== null}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  quizContainer: {
    padding: '3rem 2rem',
    minHeight: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  progress: {
    color: 'var(--color-text-muted)',
    fontWeight: 500,
    marginBottom: '1rem',
  },
  questionText: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    color: 'var(--color-primary)',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  optionButton: {
    width: '100%',
    textAlign: 'left',
    padding: '1rem 1.5rem',
    border: '2px solid #eee',
    borderRadius: 'var(--radius-md)',
    fontSize: '1rem',
    transition: 'all var(--transition-fast)',
  },
  resultSection: {
    textAlign: 'center',
  },
  scoreCircle: {
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    border: '8px solid var(--color-success)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 700,
    margin: '2rem auto',
    color: 'var(--color-primary)',
  }
};

export default TrainingQuizzes;
