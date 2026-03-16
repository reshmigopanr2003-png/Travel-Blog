import React from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    alert("Logout successfully"); // show alert first
    navigate("/adminlogin");     // then go to login page
  };

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "darkblue",
      color: "white",
      padding: "15px 30px",
      zIndex: 1000, // ensure navbar stays above content
      boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
    },
    links: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: {
      color: "white",
      textDecoration: "none",
    },
    button: {
      padding: "5px 10px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      background: "#ff4d4d",
      color: "white",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.navbar}>
      <h2>Admin Panel</h2>
      <div style={styles.links}>
        <Link style={styles.link} to="/admindashboard/profiles">
          Profiles
        </Link>
        <Link style={styles.link} to="/admindashboard/viewblog">
          ViewBlog
        </Link>
        <button style={styles.button} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminNavbar;