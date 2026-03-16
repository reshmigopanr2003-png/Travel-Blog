import React from "react";
import { Outlet } from "react-router-dom";
import UserNavbar from "../Components/UserNavbar";

function UserDashboard() {
  const styles = {
    bg: {
      height: "100vh",           
      width: "100vw",            
      backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      justifyContent: "center",  
      alignItems: "center",      
      flexDirection: "column"
    },
    content: {
      padding: "20px",
      backgroundColor: "rgba(0,0,0,0.5)", 
      color: "white",
      borderRadius: "10px",
      textAlign: "center",
      minWidth: "300px"
    }
  };

  return (
    <div style={styles.bg}>
      <UserNavbar />
      <div style={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}

export default UserDashboard;