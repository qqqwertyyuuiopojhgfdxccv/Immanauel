import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  function logout() { signOut(); navigate("/login"); }
  return <header className="topbar"><Link className="brand" to={user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/login"}><span className="brand-mark">C</span> CivicCare</Link>
    <nav>{user ? <><span className="nav-user">{user.name} · {user.role}</span><button className="btn btn-outline btn-small" onClick={logout}>Sign out</button></> : <><Link to="/login">Login</Link><Link className="btn btn-primary btn-small" to="/register">Create account</Link></>}</nav>
  </header>;
}
