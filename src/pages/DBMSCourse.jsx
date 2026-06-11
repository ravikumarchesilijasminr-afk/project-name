import { useState } from "react";
import Layout from "../components/Layout";

function DBMSCourse() {

  const [result, setResult] = useState("");

  const checkQuiz = () => {
  const q1 = document.querySelector('input[name="q1"]:checked')?.value.trim();
  const q2 = document.querySelector('input[name="q2"]:checked')?.value.trim();

  if (
    q1 === "Database Management System" &&
    q2 === "SQL"
  ) {
    setResult("✅ Correct Answers");
  } else {
    setResult("❌ Wrong Answers");
  }
};

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1>🗄️ Database Management System (DBMS)</h1>

        <h2>🎥 Video Lessons</h2>

        <h3>Lesson 1 - Introduction to DBMS</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/HXV3zeQKqGY"
          title="DBMS Lesson 1"
          allowFullScreen
        ></iframe>

        <h3>Lesson 2 - SQL Basics</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/7S_tz1z_5bA"
          title="DBMS Lesson 2"
          allowFullScreen
        ></iframe>

        <h3>Lesson 3 - Joins in SQL</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/9yeOJ0ZMUYw"
          title="DBMS Lesson 3"
          allowFullScreen
        ></iframe>

        <hr />

        <h2>📝 Quiz</h2>

        <p>1. What does DBMS stand for?</p>

        <label>
          <input 
           type="radio" 
           name="q1" 
           value=" Database Management System" 
          />
          Database Management System
        </label>

        <br />

        <label>
          <input 
           type="radio" 
           name="q1"
           value=" Data Business Management System" 
          />
           Data Business Management System
        </label>

        <br /><br />

        <p>2. Which language is used to interact with databases?</p>

        <label>
          <input 
           type="radio" 
           name="q2"
           value=" SQL"
          />
          SQL
        </label>

        <br />

        <label>
          <input 
          type="radio" 
          name="q2"
          value=" HTML"
          />
          HTML
        </label>

        <br /><br />

        <button onClick={checkQuiz}>
            Submit Quiz
        </button>

        <h3>{result}</h3>

        <hr />

        <h2>📈 Progress</h2>

        <progress value="70" max="100"></progress>

        <p>70% Completed</p>
      </div>
    </Layout>
  );
}

export default DBMSCourse;