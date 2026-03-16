import React from "react";
import {Outlet} from "react-router-dom";
import AdminNavbar from "../Components/AdminNavbar";

function AdminDashboard(){

return(

<div>

<AdminNavbar/>

<div style={{marginTop:"80px",padding:"20px"}}>

<Outlet/>

</div>

</div>

)

}

export default AdminDashboard