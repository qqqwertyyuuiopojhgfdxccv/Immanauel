import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { AuthProvider, useAuth } from "./context/AuthContext";

function Protected({ children, admin=false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Navigate to="/dashboard" replace />;
  if (!admin && user.role === "admin") return <Navigate to="/admin" replace />;
  return children;
}
function AppRoutes() {
  const { user } = useAuth();
  return <><Navbar/><Routes>
    <Route path="/" element={<Navigate to={user ? (user.role==="admin"?"/admin":"/dashboard") : "/login"} replace/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<Protected><UserDashboard/></Protected>}/>
    <Route path="/admin" element={<Protected admin><AdminDashboard/></Protected>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes><footer className="footer">© {new Date().getFullYear()} CivicCare · Making communities better, together.</footer></>;
}
export default function App(){return <AuthProvider><BrowserRouter><AppRoutes/></BrowserRouter></AuthProvider>;}
