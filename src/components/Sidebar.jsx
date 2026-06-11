import "./../styles/Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🎓 SkillNest</h2>

      <Link to="/home">🏠 Home</Link>
      <Link to="/courses">📚 Courses</Link>
      <Link to="/quiz">📝 Quiz</Link>
      <Link to="/progress">📈 Progress</Link>
      <Link to="/admin">⚙️ Admin</Link>
    </div>
  );
}

export default Sidebar;