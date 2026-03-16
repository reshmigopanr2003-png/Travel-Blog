import React, { useEffect, useState } from "react";

function Profiles() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const navbarHeight = 80; 

  const styles = {
    container: {
      position: "relative",
      width: "100vw",
      minHeight: `calc(100vh - ${navbarHeight}px)`,
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed", 
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      boxSizing: "border-box",
    },
    cardContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    card: {
      backgroundColor: "rgba(0,0,0,0.85)",
      padding: "25px 35px",
      borderRadius: "15px",
      textAlign: "center",
      margin: "10px",
      minWidth: "250px",
      maxWidth: "350px",
      boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
      color: "white",
    },
    info: {
      margin: "10px 0",
      fontSize: "1.2rem",
      fontWeight: "500",
      wordBreak: "break-word",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.cardContainer}>
        {users.length === 0 ? (
          <p style={{ color: "white", fontSize: "1.2rem" }}>
            No users have registered yet.
          </p>
        ) : (
          users.map((user, index) => (
            <div key={index} style={styles.card}>
              {user.username && (
                <p style={styles.info}>
                  <strong>Username:</strong> {user.username}
                </p>
              )}
              <p style={styles.info}>
                <strong>Password:</strong> {user.password}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profiles;