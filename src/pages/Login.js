import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import jwtDecode from "jwt-decode";
import "../styles/auth.css";
import "../styles/cards.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "/api/auth/login",
        form
      );

      const token = res.data.token;
      localStorage.setItem("token", token);

      const user = jwtDecode(token);

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin-article");
      } else {
        navigate("/");   // Home page for students
      }
    } catch (err) {
      console.error(err);
      alert("Invalid login credentials");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtext">Log in to continue your learning journey</p>

        <form onSubmit={submit}>

          <div className="input-group">
            <label>Email</label>
            <input
              className="auth-input"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={change}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              className="auth-input"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={change}
            />
          </div>

          <button className="auth-btn" type="submit">
            Login
          </button>
        </form>

        <p className="auth-footer-text">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
