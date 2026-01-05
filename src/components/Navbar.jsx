
import { Link } from "react-router-dom";
import "./Navbar.css";


export default function Navbar() {
return (
<nav className="navbar">
<h1 className="logo">SkillCert</h1>
<div className="nav-links">
<Link to="/">Home</Link>
<Link to="/dashboard">My Tests</Link>
{/* <Link to="/certificate">Certificates</Link> */}
<Link to="/login" className="login-btn">Login</Link>


</div>
</nav>
);
}