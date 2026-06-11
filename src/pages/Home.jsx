import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const courses = [
    "React JS",
    "Java Programming",
    "Python",
    "Data Structures",
  ];

  return (
    <div className="home-container"
      style={{ display: "flex", height: "100vh"}}
    >

      <aside className="sidebar">
        <h2>🎓 SkillNest</h2>
        <ul>
          <li><Link to="/home">🏠 Home</Link></li>
          <li><Link to="/courses">📚 Courses</Link></li>
          <li><Link to="/quiz">📝 Quiz</Link></li>
          <li><Link to="/progress">📈 Progress</Link></li>
          <li><Link to="/admin">⚙️ Admin</Link></li>
        </ul>
      </aside>

      <main className="content">
        <h1>Welcome Back, Student 👋</h1>

        <div className="cards">
          <div className="card">
            <h3>12</h3>
            <p>Courses</p>
          </div>

          <div className="card">
            <h3>5</h3>
            <p>Completed</p>
          </div>

          <div className="card">
            <h3>85%</h3>
            <p>Progress</p>
          </div>
        </div>

        <h2>Popular Courses</h2>

        <div className="course-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <h3>{course}</h3>
              <Link to="/courses">
                <button>Enroll Now</button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;