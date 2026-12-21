import { useEffect, useState } from "react";
import { api } from "../api";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard(){
 const {user}=useAuth(); const [items,setItems]=useState([]); const [status,setStatus]=useState("All"); const [search,setSearch]=useState(""); const [error,setError]=useState(""); const [remark,setRemark]=useState({});
 async function load(){try{const q=new URLSearchParams({status,search});const d=await api(`/complaints?${q}`);setItems(d.complaints);}catch(e){setError(e.message);}}
 useEffect(()=>{load();},[status,search]);
 async function update(id,next){setError("");try{await api(`/complaints/${id}/status`,{method:"PATCH",body:JSON.stringify({status:next,adminRemark:remark[id]||""})});await load();}catch(e){setError(e.message);}}
 const totals={Pending:items.filter(x=>x.status==="Pending").length,"In Progress":items.filter(x=>x.status==="In Progress").length,Resolved:items.filter(x=>x.status==="Resolved").length};
 return <main className="page"><section className="welcome-row"><div><div className="eyebrow">ADMINISTRATION</div><h1>Operations overview</h1><p className="muted">Welcome, {user.name}. Review and manage citizen complaints.</p></div><div className="welcome-icon">⌘</div></section>
 <section className="stats-grid"><div className="stat-card"><span>Complaints shown</span><strong>{items.length}</strong></div><div className="stat-card"><span>Pending</span><strong>{totals.Pending}</strong></div><div className="stat-card"><span>In progress</span><strong>{totals["In Progress"]}</strong></div><div className="stat-card"><span>Resolved</span><strong>{totals.Resolved}</strong></div></section>
 <section className="panel"><div className="panel-heading"><div><div className="eyebrow">CASE MANAGEMENT</div><h2>All complaints</h2></div><span className="count-pill">{items.length} records</span></div>
 <div className="toolbar"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title, category or location..."/><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Rejected</option></select></div>
 {error && <div className="alert error">{error}</div>}
 {items.length===0 ? <div className="empty"><span>◎</span><b>No matching complaints</b><p>New complaints will show up here.</p></div> : <div className="admin-list">{items.map(c=><article className="admin-item" key={c._id}><div className="admin-main"><div className="complaint-top"><span className="category">{c.category}</span><StatusBadge status={c.status}/></div><h3>{c.title}</h3><p>{c.description}</p><div className="complaint-meta">Submitted by {c.user?.name} ({c.user?.email}) · {c.location} · {new Date(c.createdAt).toLocaleString()}</div></div><div className="admin-controls"><label>Admin remark<input value={remark[c._id] ?? c.adminRemark ?? ""} onChange={e=>setRemark({...remark,[c._id]:e.target.value})} placeholder="Optional update"/></label><label>Update status<select value={c.status} onChange={e=>update(c._id,e.target.value)}><option>Pending</option><option>In Progress</option><option>Resolved</option><option>Rejected</option></select></label></div></article>)}</div>}
 </section></main>;
}
