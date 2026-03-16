import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

const navigate = useNavigate();

const [user, setUser] = useState({ email: "", password: "" });

const change = (e) => {
setUser({ ...user, [e.target.name]: e.target.value });
};

const register = (e) => {
e.preventDefault();
localStorage.setItem("user", JSON.stringify(user));
alert("Registered Successfully");
navigate("/");
};

const styles = {
bg: {
height: "100vh",
width: "100vw",
backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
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
width: "320px",
textAlign: "center",
boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
},
input: {
width: "100%",
padding: "10px",
marginBottom: "15px",
borderRadius: "5px",
border: "1px solid #ccc",
backgroundColor: "white",
color: "black"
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

return ( <div style={styles.bg}> <div style={styles.box}> <h2>Register</h2> <form onSubmit={register}> <input
         type="email"
         name="email"
         placeholder="Email"
         onChange={change}
         style={styles.input}
         required
       /> <input
         type="password"
         name="password"
         placeholder="Password"
         onChange={change}
         style={styles.input}
         required
       /> <button type="submit" style={styles.button}>Register</button> </form> </div> </div>
);
}

export default Register;
