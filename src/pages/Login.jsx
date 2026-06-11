import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <div className="login-container">

      {/* Left Side */}
      <div className="left-panel">
        <div className="overlay">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="Student"
            className="student-image"
          />

          <h1>SkillNest</h1>

          <h3>
            Online Learning Platform
            <br /><br />
            Build Skills, Shape Futures
          </h3>

          <p>
            Every expert was once a beginner.
            Start your learning journey today.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="right-panel">
        <div className="login-card">

          <h1>SkillNest</h1>
          <h2>Welcome Back!</h2>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <p>
            <Link to="/forgotpassword">
              Forgot Password?
            </Link>
          </p>

          <p>
            Don't have an account?
            <Link to="/register"> Sign Up</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;