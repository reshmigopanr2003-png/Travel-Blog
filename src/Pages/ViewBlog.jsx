import React, { useState, useEffect } from "react";

function ViewBlog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(storedBlogs);
  }, []);

  const styles = {
    bg: {
      minHeight: "100vh",
      width: "100vw",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')", 
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "120px 20px 50px 20px", 
      color: "white",
    },
    card: {
      backgroundColor: "rgba(0,0,0,0.7)",
      padding: "30px",
      borderRadius: "15px",
      marginBottom: "30px",
      maxWidth: "600px",
      width: "100%",
      boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
    },
    title: {
      fontSize: "1.8rem",
      marginBottom: "15px",
    },
    content: {
      fontSize: "1.1rem",
      lineHeight: "1.5",
      marginBottom: "15px",
    },
    image: {
      width: "100%",
      borderRadius: "10px",
      maxHeight: "300px",
      objectFit: "cover",
    },
    header: {
      marginBottom: "40px",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.bg}>
      <div style={styles.header}>
        <h1>All Blogs</h1>
      </div>

      {blogs.length === 0 ? (
        <p>No blogs added yet.</p>
      ) : (
        blogs.map((blog, index) => (
          <div key={index} style={styles.card}>
            <h2 style={styles.title}>{blog.title}</h2>
            <p style={styles.content}>{blog.content}</p>
            {blog.image && <img src={blog.image} alt="Blog" style={styles.image} />}
          </div>
        ))
      )}
    </div>
  );
}

export default ViewBlog;