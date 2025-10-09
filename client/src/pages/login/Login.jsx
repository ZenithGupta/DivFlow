import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios"; // FIX: Replaced custom utility with standard axios

// FIX: All styles are now included directly in the component
// to resolve the ".scss" file import error.
const styles = {
  login: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "sans-serif",
    backgroundColor: "#f8f9fa",
  },
  container: {
    padding: "40px",
    borderRadius: "8px",
    backgroundColor: "white",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "400px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  h1: {
    color: "#333",
    marginBottom: "10px",
    textAlign: "center",
  },
  label: {
    color: "#555",
    fontWeight: "bold",
  },
  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "16px",
  },
  button: {
    backgroundColor: "#1dbf73",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "4px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  },
  errorMessage: {
    color: "red",
    textAlign: "center",
    marginTop: "10px",
  },
  signup: {
    marginTop: "20px",
    textAlign: "center",
    color: "#555",
  },
  link: {
    marginLeft: "5px",
    textDecoration: "underline",
    color: "#007bff",
  },
};

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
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
    <div style={styles.login}>
      <div style={styles.container}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h1 style={styles.h1}>Sign in</h1>
          <label htmlFor="username" style={styles.label}>
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="johndoe"
            style={styles.input}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="password" style={styles.label}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            style={styles.input}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
          {error && <span style={styles.errorMessage}>{error}</span>}
        </form>
        <div style={styles.signup}>
          <span>New to Fiverr?</span>
          <Link style={styles.link} to="/register">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

