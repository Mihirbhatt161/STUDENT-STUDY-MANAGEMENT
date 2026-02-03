import { useState } from "react";
import axios from "axios";
import "../styles/auth.css";

export default function AdminLogin() {

  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async e => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await axios.post("/api/auth/login", form);

      if (res.data.role !== "admin")
        return setMsg("Access Denied — Admins Only");

      localStorage.setItem("token", res.data.token);
      window.location.href = "/admin-article";

    } catch {
      setMsg("Invalid Credentials");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Admin Login</h2>

        {msg && <p className="auth-error">{msg}</p>}

        <form onSubmit={submit}>
          <input name="email" className="auth-input"
            placeholder="Admin Email"
            onChange={e=>setForm({...form,email:e.target.value})} />

          <input name="password" type="password" className="auth-input"
            placeholder="Password"
            onChange={e=>setForm({...form,password:e.target.value})} />

          <button className="auth-btn">Login</button>
        </form>
      </div>
    </div>
  );
}
