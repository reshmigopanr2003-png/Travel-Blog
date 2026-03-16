import React, { useEffect, useState } from "react";

function AdminViewBlog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(storedBlogs);
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
      width: "100vw",
      padding: "120px 20px",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      color: "white",
    },
    card: {
      backgroundColor: "rgba(0,0,0,0.7)",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "15px",
      maxWidth: "600px",
      width: "100%",
    },
    title: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    content: {
      fontSize: "1.1rem",
      lineHeight: "1.5",
    },
    user: {
      fontSize: "0.9rem",
      marginBottom: "10px",
      color: "#ddd",
    },
    image: {
      width: "100%",
      borderRadius: "10px",
      maxHeight: "250px",
      objectFit: "cover",
      marginTop: "10px",
    },
    header: {
      fontSize: "2rem",
      marginBottom: "40px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Admin View Blogs</h1>

      {blogs.length === 0 ? (
        <p>No blogs uploaded yet.</p>
      ) : (
        blogs.map((blog, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.user}>Uploaded by: {blog.userEmail}</p>
            <h2 style={styles.title}>{blog.title}</h2>
            <p style={styles.content}>{blog.content}</p>

            {blog.image && (
              <img src={blog.image} alt="Blog" style={styles.image} />
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default AdminViewBlog;