import { Link } from "react-router-dom";
import "./Courses.css";
import Layout from "../components/Layout";

function Courses() {
   const courses = [
  {
    title: "React JS",
    duration: "6 Weeks",
    level: "Beginner",
    path: "/react-course",
  },
  {
    title: "Java Programming",
    duration: "8 Weeks",
    level: "Intermediate",
    path: "/java-course",
  },
  {
    title: "Python",
    duration: "5 Weeks",
    level: "Beginner",
    path: "/py-course",
  },
  {
    title: "Data Structures",
    duration: "7 Weeks",
    level: "Intermediate",
    path: "/dsa-course",
  },
  {
    title: "DBMS",
    duration: "4 Weeks",
    level: "Beginner",
    path: "/dbms-course",
  },
  {
    title: "Web Development",
    duration: "10 Weeks",
    level: "Advanced",
    path: "/web-course",
  },
];
    
  return (
    <Layout>
      <div className="courses-container">
        <h1>📚 Available Courses</h1>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <h3>{course.title}</h3>
              <p>Duration: {course.duration}</p>
              <p>Level: {course.level}</p>
             <Link to={course.path}>
              <button>Enroll Now</button>
             </Link> 
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Courses;