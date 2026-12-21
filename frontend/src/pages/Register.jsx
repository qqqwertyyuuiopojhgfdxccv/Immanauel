import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { user, signUp } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({name:"",email:"",password:""});
  const [error,setError] = useState(""); const [busy,setBusy] = useState(false);
  if (user) return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  function change(e) { setForm({...form,[e.target.name]:e.target.value}); }
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true); try { await signUp(form.name,form.email,form.password); navigate("/dashboard"); } catch(err) { setError(err.message); } finally { setBusy(false); } }
  return <main className="auth-wrap"><section className="auth-card"><div className="eyebrow">GET STARTED</div><h1>Create your account</h1><p className="muted">Join CivicCare to raise and track local issues.</p>
    <form onSubmit={submit}><label>Full name<input name="name" required maxLength="70" value={form.name} onChange={change} placeholder="Your name"/></label><label>Email address<input name="email" type="email" required value={form.email} onChange={change} placeholder="you@example.com"/></label><label>Password<input name="password" type="password" minLength="8" required value={form.password} onChange={change} placeholder="At least 8 characters"/></label>
    {error && <div className="alert error">{error}</div>}<button className="btn btn-primary btn-full" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button></form>
    <p className="auth-foot">Already registered? <Link to="/login">Sign in</Link></p>
  </section></main>;
}
