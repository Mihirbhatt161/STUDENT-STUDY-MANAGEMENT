import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import GoogleLoginButton from "../components/GoogleLoginButton";
import "../styles/auth.css";

export default function Register() {

  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setMsg("");

    if (!form.name || !form.email || !form.password || !form.confirm)
      return setMsg("All fields are required");

    if (form.password !== form.confirm)
      return setMsg("Passwords do not match");

    try {
      await axios.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password
      });

      alert("Registration successful");
      navigate("/login");

    } catch (err) {
      if (err.response?.status === 409)
        setMsg("Email already registered");
      else
        setMsg("Registration failed");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        {msg && <p className="auth-error">{msg}</p>}

        <form onSubmit={submit}>
          <input name="name" className="auth-input" placeholder="Full Name"
            value={form.name} onChange={change} />

          <input name="email" className="auth-input" type="email"
            placeholder="Email" value={form.email} onChange={change} />

          <input name="password" className="auth-input" type="password"
            placeholder="Password" value={form.password} onChange={change} />

          <input name="confirm" className="auth-input" type="password"
            placeholder="Confirm Password" value={form.confirm} onChange={change} />

          <button className="auth-btn" type="submit">
            Create Account
          </button>
        </form>

        <div className="divider">or</div>

        <div className="google-btn-container">
  <GoogleLoginButton />
</div>

        <p className="auth-footer-text">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
