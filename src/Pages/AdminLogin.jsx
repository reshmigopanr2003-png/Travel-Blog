import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const change = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const login = (e) => {
    e.preventDefault();

    if (data.username === "admin" && data.password === "admin123") {
      navigate("/admindashboard/profiles");
    } else {
      alert("Wrong Admin Login");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "40px",
          borderRadius: "10px",
          width: "320px",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        <h2>Admin Login</h2>

        <form
          onSubmit={login}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "20px"
          }}
        >
          <input
            type="text"
            name="username"
            placeholder="Admin Username"
            value={data.username}
            onChange={change}
            required
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={change}
            required
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
          />

          <button
            type="submit"
            style={{
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;