import React from "react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const styles = {
    bg: {
      minHeight: "100vh",
      width: "100vw",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1495567720989-cebdbdd97913')", 
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "50px 20px",
      color: "white",
    },
    header: {
      textAlign: "center",
      maxWidth: "800px",
      marginTop: "100px", 
      marginBottom: "30px",
    },
    headerH1: {
      fontSize: "2.5rem",
      marginBottom: "10px",
    },
    headerP: {
      fontSize: "1.2rem",
      lineHeight: "1.5",
      maxWidth: "700px",
      margin: "0 auto",
    },
    userCard: {
      backgroundColor: "rgba(255,255,255,0.9)", 
      color: "#333",
      padding: "30px 20px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      width: "100%",
      maxWidth: "400px",
      marginBottom: "20px",
    },
    outerCard: {
      backgroundColor: "rgba(0,0,0,0.6)", 
      padding: "40px 30px",
      borderRadius: "15px",
      textAlign: "center",
      maxWidth: "500px",
      width: "100%",
      boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
    },
    innerCard: {
      backgroundColor: "rgba(255,255,255,0.9)",
      color: "#333",
      padding: "30px",
      borderRadius: "15px",
      marginTop: "20px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    },
    innerH2: {
      fontSize: "1.8rem",
      marginBottom: "15px",
    },
    innerP: {
      fontSize: "1.1rem",
      lineHeight: "1.5",
    },
    infoP: {
      fontSize: "1.1rem",
      margin: "8px 0",
    },
  };

  return (
    <div style={styles.bg}>
      
      <div style={styles.header}>
        <h1 style={styles.headerH1}>Our Amazing Team</h1>
        <p style={styles.headerP}>
          We're not just a team—we're a family working together to create something wonderful.
        </p>
      </div>

    
      <div style={styles.userCard}>
        <h2>{user?.username || "User Name"}</h2>
        <p>Email: {user?.email || "Not available"}</p>
      </div>

      
      <div style={styles.outerCard}>
        
        <div style={styles.innerCard}>
          <h2 style={styles.innerH2}>About the Team</h2>
          <p style={styles.innerP}>
            Always focused, inspired, and ready to explore new ideas and possibilities together.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;