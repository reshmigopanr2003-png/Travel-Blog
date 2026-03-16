import React from "react";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ForgotPassword from "./Pages/ForgotPassword";

import UserDashboard from "./Pages/UserDashboard";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Profile from "./Pages/Profile";
import AddBlog from "./Pages/AddBlog";
import ViewBlog from "./Pages/ViewBlog";

import AdminLogin from "./Pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";
import Profiles from "./Pages/Profiles";
import AdminViewBlog from "./Pages/AdminViewBlog";

function App(){

return(

<Router>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/forgot" element={<ForgotPassword/>}/>

<Route path="/dashboard" element={<UserDashboard/>}>

<Route path="home" element={<Home/>}/>
<Route path="about" element={<About/>}/>
<Route path="profile" element={<Profile/>}/>
<Route path="addblog" element={<AddBlog/>}/>
<Route path="viewblog" element={<ViewBlog/>}/>

</Route>

<Route path="/adminlogin" element={<AdminLogin/>}/>

<Route path="/admindashboard" element={<AdminDashboard/>}>

<Route path="profiles" element={<Profiles/>}/>
<Route path="viewblog" element={<AdminViewBlog/>}/>

</Route>

</Routes>

</Router>

)

}

export default App;