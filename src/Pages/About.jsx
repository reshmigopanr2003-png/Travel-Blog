import React from "react";

function About() {
  const styles = {
    bg: {
      minHeight: "100vh",
      width: "100vw",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1527766833261-b09c3163a791')", 
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "50px 20px",
      color: "white",
    },
    headerBox: {
      textAlign: "center",
      maxWidth: "800px",
      marginBottom: "50px",
    },
    h1: {
      fontSize: "3rem",
      marginBottom: "10px",
    },
    h6: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontWeight: "normal",
      fontSize: "1.2rem",
    },
    globeImg: {
      width: "30px",
      height: "30px",
      marginLeft: "10px",
    },
    whoCardWrapper: {
      display: "flex",
      justifyContent: "center",
      width: "100%",
      marginBottom: "50px",
    },
    whoCard: {
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')", 
      backgroundSize: "cover",
      backgroundPosition: "center",
      borderRadius: "15px",
      maxWidth: "700px",
      width: "100%",
      position: "relative",
      boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      overflow: "hidden",
    },
    whoOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.6)",
      zIndex: 1,
    },
    whoContent: {
      position: "relative",
      zIndex: 2,
      padding: "30px",
      textAlign: "center",
      color: "white",
    },
    whoH2: {
      fontSize: "2rem",
      marginBottom: "20px",
    },
    whoP: {
      fontSize: "1.1rem",
      lineHeight: "1.6",
    },
    footer: {
      width: "100%",
      backgroundColor: "white",
      color: "#333",
      textAlign: "center",
      padding: "50px 20px",
    },
    footerH1: {
      fontSize: "2rem",
      marginBottom: "20px",
    },
    footerP: {
      fontSize: "1.1rem",
      marginBottom: "30px",
    },
    contactCards: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
    },
    card: {
      backgroundColor: "#f8f8f8",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "200px",
      textAlign: "center",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    },
    cardTitle: {
      fontWeight: "bold",
      marginBottom: "10px",
    },
    cardText: {
      fontSize: "1rem",
    },
  };

  return (
    <div style={styles.bg}>
      {/* Header Section */}
      <div style={styles.headerBox}>
        <h1 style={styles.h1}>About Our Travel Blog</h1>
        <h6 style={styles.h6}>
          Inspiring wanderlust and connecting travelers around the globe
          <img
            style={styles.globeImg}
            src="https://cdn-icons-png.flaticon.com/512/69/69524.png"
            alt="globe"
          />
        </h6>
      </div>

     
      <div style={styles.whoCardWrapper}>
        <div style={styles.whoCard}>
          <div style={styles.whoOverlay}></div>
          <div style={styles.whoContent}>
            <h2 style={styles.whoH2}>Who We Are</h2>
            <p style={styles.whoP}>
              We are a team of passionate explorers, photographers, and storytellers dedicated to sharing<br></br> the beauty of the world with you. Our mission is to inspire adventure, encourage<br></br> responsible travel, and connect cultures through real experiences. <br></br>Whether you're planning your first trip or your hundredth, our stories, tips, and guides will<br></br> help you make the most of your journey.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <h1 style={styles.footerH1}>Get in Touch</h1>
        <p style={styles.footerP}>
          Have questions, suggestions, or want to collaborate? We'd love to hear from you!
        </p>

        {/* Footer Contact Cards */}
        <div style={styles.contactCards}>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Email Us</div>
            <div style={styles.cardText}>travelblog@gmail.com</div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Call Us</div>
            <div style={styles.cardText}>+91 9876543210</div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Follow Us</div>
            <div style={styles.cardText}>Instagram | Facebook | Twitter</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;