// import React from "react";
// import Layout from "../components/Layout";

// function Progress() {
//   return (
//     <Layout>
//     <div className="progress-container">
//       <h1>📈 Learning Progress</h1>

//       <div className="progress-card">
//         <h3>React JS</h3>
//         <progress value="100" max="100"></progress>
//         <p>100%</p>
//       </div>

//       <div className="progress-card">
//         <h3>Java</h3>
//         <progress value="80" max="100"></progress>
//         <p>80%</p>
//       </div>

//       <div className="progress-card">
//         <h3>Python</h3>
//         <progress value="60" max="100"></progress>
//         <p>60%</p>
//       </div>
//     </div>
//     </Layout> 
//   );
// }

// export default Progress;

import React from "react";
import Layout from "../components/Layout";

function Progress() {
  const progressData = [
  {
    course: "React JS",
    videos: 10,
    completedVideos: 8,
    quizzes: 4,
    completedQuizzes: 3,
  },
  {
    course: "Java Programming",
    videos: 12,
    completedVideos: 7,
    quizzes: 4,
    completedQuizzes: 2,
  },
  {
    course: "Python",
    videos: 8,
    completedVideos: 5,
    quizzes: 4,
    completedQuizzes: 1,
  },
  {
    course: "Data Structures",
    videos: 15,
    completedVideos: 10,
    quizzes: 4,
    completedQuizzes: 3,
  },
  {
    course: "DBMS",
    videos: 9,
    completedVideos: 6,
    quizzes: 4,
    completedQuizzes: 2,
  },
  {
    course: "Web Development",
    videos: 14,
    completedVideos: 11,
    quizzes: 4,
    completedQuizzes: 4,
  },
];

  return (
    <Layout>
      <div className="progress-container">
        <h1>📈 Course Progress</h1>

        {progressData.map((item, index) => (
          <div key={index} className="progress-card">
            <h2>{item.course}</h2>

            <p>
              🎥 Videos: {item.completedVideos}/{item.videos}
            </p>

            <p>
              📝 Quizzes: {item.completedQuizzes}/{item.quizzes}
            </p>

            <progress
              value={
                ((item.completedVideos + item.completedQuizzes) /
                  (item.videos + item.quizzes)) *
                100
              }
              max="100"
            ></progress>

            <p>
              {Math.round(
                ((item.completedVideos + item.completedQuizzes) /
                  (item.videos + item.quizzes)) *
                  100
              )}
              % Completed
            </p>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Progress;