import { useState } from "react";
import Layout from "../components/Layout";

function PythonCourse() {
    const [result, setResult]= useState("");

    const checkQuiz = () => {
  const q1 = document.querySelector('input[name="q1"]:checked')?.value;
  const q2 = document.querySelector('input[name="q2"]:checked')?.value;

  if (
    q1 === "Programming Language" &&
    q2 === "def"
  ) {
    setResult("✅ Correct Answers");
  } else {
    setResult("❌ Wrong Answers");
  }
};
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1>🐍 Python Programming</h1>

        <h2>🎥 Video Lessons</h2>

        <h3>Lesson 1 - Python Introduction</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/_uQrJ0TkZlc"
          title="Python Lesson 1"
          allowFullScreen
        ></iframe>

        <h3>Lesson 2 - Variables and Data Types</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/kqtD5dpn9C8"
          title="Python Lesson 2"
          allowFullScreen
        ></iframe>

        <h3>Lesson 3 - Functions in Python</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/NSbOtYzIQI0"
          title="Python Lesson 3"
          allowFullScreen
        ></iframe>

        <hr />

        <h2>📝 Quiz</h2>

        <p>1. Python is a ______ ?</p>

        <label>
          <input 
           type="radio"
           name="q1"
           value="Programming Language"
          /> 
          Programming Language
        </label>

        <br />

        <label>
          <input 
           type="radio"
           name="q1" 
           value="Database"
          />
          Database
        </label>

        <br /><br />

        <p>2. Which keyword is used to define a function in Python?</p>

        <label>
          <input 
           type="radio" 
           name="q2"
           value="def"
           />
          def
        </label>

        <br />

        <label>
          <input 
           type="radio" 
           name="q2" 
           value="function"
         />
          function
        </label>

        <br /><br />

       <button onClick={checkQuiz}>
        Submit Quiz
       </button>

       <h3>{result}</h3>

        <hr />

        <h2>📈 Progress</h2>

        <progress value="75" max="100"></progress>

        <p>75% Completed</p>
      </div>
    </Layout>
  );
}

export default PythonCourse;