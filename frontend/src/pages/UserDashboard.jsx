import { useEffect, useState } from "react";
import { api } from "../api";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";

const initial = { title:"", category:"Water", description:"", location:"" };
export default function UserDashboard() {
  const { user } = useAuth();
  const [form,setForm] = useState(initial); const [complaints,setComplaints] = useState([]);
  const [error,setError] = useState(""); const [message,setMessage] = useState(""); const [loading,setLoading] = useState(true);
  async function load() { try { const data=await api("/complaints/my"); setComplaints(data.complaints); } catch(e) { setError(e.message); } finally { setLoading(false); } }
  useEffect(()=>{load();},[]);
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){e.preventDefault();setError("");setMessage("");try{await api("/complaints",{method:"POST",body:JSON.stringify(form)});setForm(initial);setMessage("Your complaint has been submitted.");await load();}catch(e){setError(e.message);}}
  const count = s => complaints.filter(c=>c.status===s).length;
  return <main className="page"><section className="welcome-row"><div><div className="eyebrow">CITIZEN PORTAL</div><h1>Hello, {user.name.split(" ")[0]} 👋</h1><p className="muted">Raise a concern. Follow its progress. Help improve your community.</p></div><div className="welcome-icon">✦</div></section>
    <section className="stats-grid"><div className="stat-card"><span>Total complaints</span><strong>{complaints.length}</strong></div><div className="stat-card"><span>Pending</span><strong>{count("Pending")}</strong></div><div className="stat-card"><span>In progress</span><strong>{count("In Progress")}</strong></div><div className="stat-card"><span>Resolved</span><strong>{count("Resolved")}</strong></div></section>
    <div className="content-grid"><section className="panel"><div className="panel-heading"><div><div className="eyebrow">NEW REQUEST</div><h2>Submit a complaint</h2></div><span className="panel-symbol">＋</span></div>
      <form onSubmit={submit}><label>Complaint title<input name="title" required maxLength="120" value={form.title} onChange={change} placeholder="Briefly describe the issue"/></label><label>Category<select name="category" value={form.category} onChange={change}><option>Water</option><option>Electricity</option><option>Roads</option><option>Sanitation</option><option>Public Safety</option><option>Other</option></select></label><label>Location<input name="location" required maxLength="180" value={form.location} onChange={change} placeholder="Street, area or landmark"/></label><label>Description<textarea name="description" required maxLength="2000" rows="4" value={form.description} onChange={change} placeholder="Add details that will help us understand the issue..."/></label>
      {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}<button className="btn btn-primary">Submit complaint <span>→</span></button></form>
    </section>
    <section className="panel"><div className="panel-heading"><div><div className="eyebrow">YOUR ACTIVITY</div><h2>My complaints</h2></div><span className="count-pill">{complaints.length} total</span></div>
      {loading ? <p className="muted">Loading complaints...</p> : complaints.length===0 ? <div className="empty"><span>◎</span><b>No complaints yet</b><p>Your submitted complaints will appear here.</p></div> : <div className="complaint-list">{complaints.map(c=><article className="complaint-item" key={c._id}><div className="complaint-top"><span className="category">{c.category}</span><StatusBadge status={c.status}/></div><h3>{c.title}</h3><p>{c.description}</p><div className="complaint-meta">⌖ {c.location} <span>·</span> {new Date(c.createdAt).toLocaleDateString()}</div>{c.adminRemark && <div className="remark"><b>Admin update:</b> {c.adminRemark}</div>}</article>)}</div>}
    </section></div>
  </main>;
}
