import { useState } from "react";
import Layout from "../components/Layout";

function DSACourse() {
  const [result, setResult] = useState("");

  const checkQuiz = () => {
    const q1 = document.querySelector('input[name="q1"]:checked')?.value.trim();

    const q2 = document.querySelector('input[name="q2"]:checked')?.value.trim();

    if (
      q1 === "Linear Data Structure" &&
      q2 === "Stack"
    ) {
      setResult("✅ Correct Answers");
    } else {
      setResult("❌ Wrong Answers");
    }
  };

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1>📊 Data Structures</h1>

        <h2>🎥 Video Lessons</h2>

        <h3>Lesson 1 - Introduction to Data Structures</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/RBSGKlAvoiM"
          title="DSA Lesson 1"
          allowFullScreen
        ></iframe>

        <h3>Lesson 2 - Arrays and Linked Lists</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/B31LgI4Y4DQ"
          title="DSA Lesson 2"
          allowFullScreen
        ></iframe>

        <h3>Lesson 3 - Stack and Queue</h3>
        <iframe
          width="700"
          height="350"
          src="https://www.youtube.com/embed/bum_19loj9A"
          title="DSA Lesson 3"
          allowFullScreen
        ></iframe>

        <hr />

        <h2>📝 Quiz</h2>
          
          <p>1. Array is a ________ ?</p>

        <label>
          <input
            type="radio"
            name="q1"
            value="Linear Data Structure"
          />
          Linear Data Structure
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

        <p>2. Which data structure follows LIFO?</p>

        <label>
          <input
            type="radio"
            name="q2"
            value="Stack"
          />
          Stack
        </label>

        <br />

        <label>
          <input
            type="radio"
            name="q2"
            value="Queue"
          />
          Queue
        </label>

        <br /><br />

       <button onClick={checkQuiz}>
        Submit Quiz
       </button>

       <h3>{result}</h3>

        <hr />

        <h2>📈 Progress</h2>

        <progress value="65" max="100"></progress>

        <p>65% Completed</p>
      </div>
    </Layout>
  );
}

export default DSACourse;