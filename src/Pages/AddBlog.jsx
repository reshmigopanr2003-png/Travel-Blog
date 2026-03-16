import React, { useState } from "react";

function AddBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const addBlog = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content!");
      return;
    }

    let imageData = "";

    if (image) {
      const reader = new FileReader();
      reader.onloadend = () => {
        imageData = reader.result;
        saveBlog(imageData);
      };
      reader.readAsDataURL(image);
    } else {
      saveBlog(imageData);
    }
  };

  const saveBlog = (imageData) => {
    const loggedInUser = localStorage.getItem("loggedInUser"); 

    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    blogs.push({
      title,
      content,
      image: imageData,
      userEmail: loggedInUser
    });

    localStorage.setItem("blogs", JSON.stringify(blogs));

    alert("Blog Added Successfully!");

    setTitle("");
    setContent("");
    setImage(null);
  };

  const styles = {
    bg: {
      minHeight: "100vh",
      width: "100vw",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      backgroundColor: "rgba(0,0,0,0.7)",
      padding: "40px",
      borderRadius: "15px",
      color: "white",
      textAlign: "center",
      maxWidth: "600px",
      width: "100%",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      borderRadius: "10px",
      border: "none",
    },
    textarea: {
      width: "100%",
      minHeight: "150px",
      padding: "10px",
      borderRadius: "10px",
      border: "none",
      marginBottom: "15px",
    },
    button: {
      padding: "12px 20px",
      borderRadius: "10px",
      border: "none",
      backgroundColor: "#007bff",
      color: "white",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h1>Add Blog</h1>

        <input
          type="text"
          placeholder="Enter blog title"
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your travel experience..."
          style={styles.textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <button style={styles.button} onClick={addBlog}>
          Add Blog
        </button>
      </div>
    </div>
  );
}

export default AddBlog;