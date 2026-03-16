import React,{useState} from "react";
import {useNavigate,Link} from "react-router-dom";

function Login(){

const navigate = useNavigate()

const [data,setData] = useState({email:"",password:""})

const change=(e)=>{
setData({...data,[e.target.name]:e.target.value})
}

const login=(e)=>{

e.preventDefault()

const user = JSON.parse(localStorage.getItem("user"))

if(user && user.email===data.email && user.password===data.password){

navigate("/dashboard/home")

}

else{
alert("Invalid login")
}

}

const styles={

bg:{
height:"100vh",
width:"100vw",
backgroundImage:"url(https://images.unsplash.com/photo-1472214103451-9374bd1c798e)",
backgroundSize:"cover",
backgroundPosition:"center",
backgroundRepeat:"no-repeat",
display:"flex",
justifyContent:"center",
alignItems:"center"
},

box:{
background:"rgba(255,255,255,0.9)",
padding:"40px",
borderRadius:"10px",
textAlign:"center",
width:"320px",
boxShadow:"0 4px 20px rgba(0,0,0,0.3)"
},

input:{
width:"100%",
padding:"10px",
marginBottom:"15px",
borderRadius:"5px",
border:"1px solid #ccc",
backgroundColor:"white",
color:"black"
},

button:{
width:"100%",
padding:"10px",
background:"#007bff",
color:"white",
border:"none",
borderRadius:"5px",
cursor:"pointer"
}

}

return(

<div style={styles.bg}>

<div style={styles.box}>

<h2>User Login</h2>

<form onSubmit={login}>

<input 
name="email" 
placeholder="Email"
value={data.email}
onChange={change}
style={styles.input}
/>

<input 
type="password"
name="password" 
placeholder="Password"
value={data.password}
onChange={change}
style={styles.input}
/>

<button type="submit" style={styles.button}>Login</button>

</form>

<br/>

<Link to="/register">Register</Link>

<br/>

<Link to="/forgot">Forgot Password</Link>

</div>

</div>

)

}

export default Login