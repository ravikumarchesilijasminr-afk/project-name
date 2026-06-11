import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../pages/Quiz.css";
import Layout from "../components/Layout";
// import Layout from "../components/Layout";

function Quiz() {
  const questions = [
  {
    question: "React JS is maintained by?",
    options: ["Google", "Meta", "Microsoft", "Oracle"],
    answer: "Meta",
  },
  {
    question: "Which hook is used for state management in React?",
    options: ["useEffect", "useState", "useRef", "useContext"],
    answer: "useState",
  },
  {
    question: "Java is a?",
    options: ["Database", "Programming Language", "Browser", "Framework"],
    answer: "Programming Language",
  },
  {
    question: "Which keyword is used to inherit a class in Java?",
    options: ["implements", "extends", "inherits", "super"],
    answer: "extends",
  },
  {
    question: "Python uses which symbol for comments?",
    options: ["//", "#", "--", "/* */"],
    answer: "#",
  },
  {
    question: "Which function is used to display output in Python?",
    options: ["echo()", "printf()", "print()", "display()"],
    answer: "print()",
  },
  {
    question: "Which data structure follows LIFO?",
    options: ["Queue", "Stack", "Tree", "Array"],
    answer: "Stack",
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    answer: "Queue",
  },
  {
    question: "DBMS stands for?",
    options: [
      "Database Management System",
      "Data Backup Management System",
      "Database Monitoring Service",
      "Digital Base Management System",
    ],
    answer: "Database Management System",
  },
  {
    question: "Which SQL command is used to retrieve data?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: "SELECT",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "CSS is mainly used for?",
    options: ["Database", "Styling", "Programming", "Hosting"],
    answer: "Styling",
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>",
  },
  {
    question: "Which SQL statement is used to add new data?",
    options: ["SELECT", "DELETE", "INSERT", "DROP"],
    answer: "INSERT",
  },
  {
    question: "Binary Search requires the array to be?",
    options: ["Sorted", "Unsorted", "Empty", "Random"],
    answer: "Sorted",
  },
];


  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [selected, setSelected] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizEnd, setQuizEnd] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    setShowAnswer(true);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    } else {
      setWrong(wrong + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected("");
      setShowAnswer(false);
    } else {
      setQuizEnd(true);
    }
  };

  return (
    <Layout>
    <div className="quiz-container">

      {quizEnd ? (
        <div className="result-box">
          <h1>🎉 Quiz Completed</h1>

          <h2>Total Questions: {questions.length}</h2>
          <h2>✅ Correct: {score}</h2>
          <h2>❌ Wrong: {wrong}</h2>

          <h2>
            Percentage :
            {((score / questions.length) * 100).toFixed(0)}%
          </h2>

          {score >= questions.length / 2 ? (
            <h2 style={{ color: "green" }}>
              PASS 🎊
            </h2>
          ) : (
            <h2 style={{ color: "red" }}>
              FAIL 😢
            </h2>
          )}
        </div>
      ) : (
        <div className="quiz-box">

          <div className="quiz-header">
        <h1>📝 Quiz</h1>
      </div>

          <h2>
            Question {currentQuestion + 1} / {questions.length}
          </h2>

          <h3>
            {questions[currentQuestion].question}
          </h3>

          {questions[currentQuestion].options.map(
            (option, index) => (
              <button
                key={index}
                className={
                  showAnswer
                    ? option ===
                      questions[currentQuestion].answer
                      ? "correct"
                      : option === selected
                      ? "wrong"
                      : ""
                    : ""
                }
                onClick={() => handleAnswer(option)}
                disabled={showAnswer}
              >
                {option}
              </button>
            )
          )}

          {showAnswer && (
            <>
              {selected ===
              questions[currentQuestion].answer ? (
                <p style={{ color: "green" }}>
                  ✅ Correct Answer
                </p>
              ) : (
                <p style={{ color: "red" }}>
                  ❌ Wrong Answer
                </p>
              )}

              <button
                className="next-btn"
                onClick={nextQuestion}
              >
                Next Question ➡
              </button>
            </>
          )}
        </div>
      )}
    </div>
  </Layout>
  );
}

export default Quiz;