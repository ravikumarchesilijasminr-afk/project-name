import Layout from "../components/Layout";
import "../styles/Admin.css";

function Admin() {
  return (
    <Layout>
    <div className="admin-container">
      <h1>⚙️ Admin Dashboard</h1>

      <div className="admin-cards">
        <div className="admin-card">
          <h2>150</h2>
          <p>Students</p>
        </div>

        <div className="admin-card">
          <h2>6</h2>
          <p>Courses</p>
        </div>

        <div className="admin-card">
          <h2>15</h2>
          <p>Quizzes</p>
        </div>
      </div>
    </div>
    </Layout>
  );
}

export default Admin;