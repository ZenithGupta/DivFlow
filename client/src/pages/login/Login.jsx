import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import request from "../../utils/request.utils";
import "./Login.scss";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await request.post("/auth/login", {
        username,
        password,
      });

      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="login">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h1>Sign in to DivFlow</h1>
          
          <label htmlFor="username">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="e.g. johndoe"
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">
            Login
          </button>
          {error && <span className="error-message">{error}</span>}
        </form>
        <div className="signup-link">
          <span>New to DivFlow?</span>
          <Link to="/register" className="link">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;