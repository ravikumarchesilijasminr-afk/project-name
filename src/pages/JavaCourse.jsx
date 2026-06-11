import { useState } from "react";
import Layout from "../components/Layout";

function JavaCourse() {
  const [result, setResult]= useState("");

  const checkQuiz = () => {
  const q1 = document.querySelector('input[name="q1"]:checked')?.value;
  const q2 = document.querySelector('input[name="q2"]:checked')?.value;

  if (
    q1 === "Programming Language" &&
    q2 === "OOP"
  ) {
    setResult("✅ Correct Answers");
  } else {
    setResult("❌ Wrong Answers");
  }
};
  return (
    <Layout>
      <h1>☕ Java Programming</h1>

      <h3>Lesson 1</h3>
      <iframe
        width="700"
        height="350"
        src="https://www.youtube.com/embed/eIrMbAQSU34"
        title="Java Lesson 1"
        allowFullScreen
      ></iframe>

      <h3>Lesson 2</h3>
      <iframe
        width="700"
        height="350"
        src="https://www.youtube.com/embed/grEKMHGYyns"
        title="Java Lesson 2"
        allowFullScreen
      ></iframe>

      <h3>Lesson 3</h3>
      <iframe
        width="700"
        height="350"
        src="https://www.youtube.com/embed/UmnCZ7-9yDY"
        title="Java Lesson 3"
        allowFullScreen
      ></iframe>

      <h2>📝 Quiz</h2>

      <p>1. Java is a ______ ?</p>
      <input 
       type="radio" 
       name="q1"
       value="Programmin Language"
      /> 
        Programming Language
      <br />
      <input 
        type="radio" 
        name="q1" 
        value="Database"
      /> 
      Database

      <br /><br />

      <p>2. Java follows ______ ?</p>
      <input 
        type="radio" 
        name="q2" 
        value="OOP"
        />
         OOP
      <br />
      <input 
        type="radio" 
        name="q2" 
        value="HTML"
      /> 
      HTML

      <br /><br />

     <button onClick={checkQuiz}>
        Submit Quiz
       </button>

       <h3>{result}</h3>

      <h2>📈 Progress</h2>
      <progress value="70" max="100"></progress>
      <p>70% Completed</p>
    </Layout>
  );
}

export default JavaCourse;