import { useState } from "react";
import Layout from "../components/Layout";

function ReactCourse() {
    const [result, setResult]= useState("");

    const checkQuiz = () => {
  const q1 = document.querySelector('input[name="q1"]:checked')?.value;
  const q2 = document.querySelector('input[name="q2"]:checked')?.value;

  if (
    q1 === "JavaScript Library" &&
    q2 === "Components"
  ) {
    setResult("✅ Correct Answers");
  } else {
    setResult("❌ Wrong Answers");
  }
};
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1>⚛️ React JS Course</h1>

        <h2>🎥 Video Lessons</h2>

        <h3>Lesson 1 - Introduction to React</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/bMknfKXIFA8"
          title="React Lesson 1"
          allowFullScreen
        ></iframe>

        <h3>Lesson 2 - Components</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/Tn6-PIqc4UM"
          title="React Lesson 2"
          allowFullScreen
        ></iframe>

        <hr />

        <h2>📝 Quiz</h2>

        <p>1. React is a ______ ?</p>

        <label>
          <input 
           type="radio" 
           name="q1"
           value="JavaScript Library" 
         />
          JavaScript Library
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

        <p>2. React uses ______ ?</p>

        <label>
          <input 
           type="radio" 
           name="q2"
           value="Components" 
        />
          Components
        </label>

        <br />

        <label>
          <input 
           type="radio"
           name="q2" 
           value="Tables"
        />
          Tables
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

export default ReactCourse;