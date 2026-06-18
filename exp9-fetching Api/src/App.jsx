import React,{useState,useEffect} from "react";
import "./App.css";

function App(){

const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[message,setMessage]=useState("");

useEffect(()=>{

if(name!=="" || email!=="" || password!==""){
setMessage("Fill all details correctly");
}

},[name,email,password]);

const handleSubmit=(e)=>{

e.preventDefault();

if(name==="" || email==="" || password===""){
setMessage("All fields are required");
}
else{
setMessage("Registration Successful");
}

};

return(

<div className="container">

<h1>Registration Form</h1>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">
Register
</button>

</form>

<p>{message}</p>

</div>

);

}

export default App;