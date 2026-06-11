import { useState } from "react";
import Layout from "../components/Layout";

function WebCourse() {
    const [result, setResult]= useState("");

    const checkQuiz = () => {
  const q1 = document.querySelector('input[name="q1"]:checked')?.value.trim();
  const q2 = document.querySelector('input[name="q2"]:checked')?.value.trim();

  if (
    q1 === "HTML" &&
    q2 === "CSS"
  ) {
    setResult("✅ Correct Answers");
  } else {
    setResult("❌ Wrong Answers");
  }
};
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1>🌐 Web Development</h1>

        <h2>🎥 Video Lessons</h2>

      
        <h3>Lesson 2 - CSS Fundamentals</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/1PnVor36_40"
          title="CSS Fundamentals"
          allowFullScreen
        ></iframe>

        <h3>Lesson 3 - JavaScript Basics</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/PkZNo7MFNFg"
          title="JavaScript Basics"
          allowFullScreen
        ></iframe>

        <hr />

        <h2>📝 Quiz</h2>

        <p>1. Which language is used to structure web pages?</p>

        <label>
          <input 
            type="radio"
            name="q1" 
            value="HTML"
          />
          HTML
        </label>

        <br />

        <label>
          <input 
            type="radio" 
            name="q1" 
            value="Pythin"
          />
          Python
        </label>

        <br /><br />

        <p>2. Which language is used to style web pages?</p>

        <label>
          <input 
           type="radio" 
           name="q2" 
           value="CSS"
         />
          CSS
        </label>

        <br />

        <label>
          <input 
           type="radio" 
           name="q2" 
           value="Java"
           />
          Java
        </label>

        <br /><br />

       <button onClick={checkQuiz}>
        Submit Quiz
       </button>

       <h3>{result}</h3>

        <hr />

        <h2>📈 Progress</h2>

        <progress value="80" max="100"></progress>

        <p>80% Completed</p>
      </div>
    </Layout>
  );
}

export default WebCourse;