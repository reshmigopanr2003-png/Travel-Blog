import React, { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const resetPassword = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    
    if (!user || user.username !== email) {
      alert("Email not found");
      return;
    }

    
    alert("Email valid! You can now reset your password.");

  
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    
    const updatedUser = { ...user, password };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Password reset successfully!");
  };

  const styles = {
    bg: {
      height: "100vh",
      width: "100vw",
      backgroundImage: "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },
    box: {
      background: "rgba(255,255,255,0.9)",
      padding: "40px",
      borderRadius: "10px",
      width: "350px",
      textAlign: "center",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      borderRadius: "5px",
      border: "1px solid #ccc"
    },
    button: {
      width: "100%",
      padding: "10px",
      background: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold"
    }
  };

  return (
    <div style={styles.bg}>
      <div style={styles.box}>
        <h2>Reset Password</h2>

        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={resetPassword} style={styles.button}>
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;