import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="container">
        <div className="brand"><Link to="/" style={{color:"#fff",textDecoration:"none"}}>JobPortal</Link></div>
        <nav className="nav-links">
          <Link to="/jobs">Jobs</Link>
          <Link to="/post-job">Post Job</Link>
          {user ? (
            <>
              <span style={{marginLeft:12}}>Hi, {user.username}</span>
              <button onClick={handleLogout} style={{marginLeft:12}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
