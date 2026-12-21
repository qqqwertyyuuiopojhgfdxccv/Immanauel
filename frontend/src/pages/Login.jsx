import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, signIn } = useAuth(); const navigate = useNavigate();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  if (user) return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true); try { await signIn(email, password); navigate("/dashboard"); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <main className="auth-wrap"><section className="auth-card"><div className="eyebrow">WELCOME BACK</div><h1>Sign in to CivicCare</h1><p className="muted">Track your complaints and stay updated.</p>
    <form onSubmit={submit}><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/></label>
    {error && <div className="alert error">{error}</div>}<button className="btn btn-primary btn-full" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button></form>
    <p className="auth-foot">New to CivicCare? <Link to="/register">Create an account</Link></p>
  </section></main>;
}
