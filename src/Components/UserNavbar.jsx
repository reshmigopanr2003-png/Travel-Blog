import React from "react";
import { Link, useNavigate } from "react-router-dom";

function UserNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    // Remove user session
    localStorage.removeItem("user");

    // Show logout alert
    alert("Logout Successfully");

    // Redirect to login page
    navigate("/");
  };

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "black",
      color: "white",
      padding: "15px",
      zIndex: 1000,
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
    logoutButton: {
      padding: "6px 12px",
      borderRadius: "5px",
      border: "none",
      backgroundColor: "#ff4d4f",
      color: "white",
      cursor: "pointer",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.navbar}>
      <h2>TravelBlogs</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/dashboard/home">Home</Link>
        <Link style={styles.link} to="/dashboard/about">About</Link>
        <Link style={styles.link} to="/dashboard/profile">Profile</Link>
        <Link style={styles.link} to="/dashboard/addblog">AddBlog</Link>
        <Link style={styles.link} to="/dashboard/viewblog">ViewBlog</Link>

        <button style={styles.logoutButton} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserNavbar;